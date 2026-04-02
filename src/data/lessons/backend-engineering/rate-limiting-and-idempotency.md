---
id: "rate-limiting-and-idempotency"
moduleId: "backend-engineering"
title: "Rate Limiting and Idempotency"
description: "Protect APIs from abuse and prevent duplicate financial actions."
order: 7
referenceUrl: "https://docs.nestjs.com/security/rate-limiting"
referenceLabel: "Nest docs: Rate limiting"
---

## Banking Scenario

A transfer endpoint must resist brute-force traffic and also avoid creating duplicate transfers when clients retry a request.

## Content

Rate limiting and idempotency solve different problems, but they often appear together on financial APIs.

- rate limiting protects availability
- idempotency protects correctness when clients retry

### Why Fintech Engineers Need Both

Customers, mobile apps, partner systems, and internal workers all retry requests. Some retries are harmless. Some can create duplicate financial effects if the API is not designed carefully.

At the same time, exposed APIs need protection against abusive traffic, brute-force behavior, and accidental traffic spikes.

### What These Terms Actually Mean

Rate limiting means controlling how many requests a client can make in a time window. The goal is not just blocking bad actors. It is also protecting your service from bursts that would make it unstable for everyone else.

Idempotency means that repeating the same logical request should not create repeated business effects. In financial APIs, that usually matters most for `POST` endpoints such as transfers, payouts, or card charges.

### End-to-End Example: Frontend to Transfer API

Imagine a frontend submits a transfer:

```ts
const idempotencyKey = crypto.randomUUID()

await fetch("/api/transfers", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Idempotency-Key": idempotencyKey,
  },
  body: JSON.stringify({
    sourceAccountId: "ACC-100",
    destinationAccountId: "ACC-200",
    amountMinor: 5000,
    currency: "GHS",
  }),
})
```

Two protections should now exist on the server side:

1. rate limiting, so one client cannot hammer the endpoint indefinitely
2. idempotency handling, so a retry does not create a second transfer

### How Nest Handles Rate Limiting

Nest has an official rate-limiting approach through `@nestjs/throttler`.

Install it:

```bash
npm i --save @nestjs/throttler
```

Then configure it:

```ts
import { Module } from "@nestjs/common"
import { APP_GUARD } from "@nestjs/core"
import { ThrottlerGuard, ThrottlerModule, seconds } from "@nestjs/throttler"

@Module({
  imports: [
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: seconds(60),
          limit: 10,
        },
      ],
    }),
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
```

That gives the application a general request limit. For more sensitive endpoints, Nest also supports route-level overrides with `@Throttle()`.

```ts
import { Body, Controller, Post } from "@nestjs/common"
import { Throttle } from "@nestjs/throttler"

@Controller("transfers")
export class TransfersController {
  @Post()
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  createTransfer(@Body() body: CreateTransferDto) {
    return body
  }
}
```

The Nest docs also note an important operational detail: the built-in storage is in-memory, and distributed deployments often use a Redis-backed storage provider so all app instances share the same throttling state.

### Idempotency in Practice

If a client sends `POST /transfers` with an idempotency key, the server should treat retries with that same key as the same logical request rather than a brand-new transfer.

Typical questions include:

- how long do we store the key?
- what request fields must match?
- do we replay the original response or return a conflict?
- what happens if the first request is still in progress?

### How Idempotent Transactions Are Typically Handled

Nest does not have a dedicated first-party idempotency module in the official docs the way it has `@nestjs/throttler` for rate limiting. In practice, teams usually implement idempotency in application code using a middleware, interceptor, guard, or service plus durable storage.

A typical financial API flow looks like this:

1. read the `Idempotency-Key` from the request
2. combine it with context such as the authenticated user, endpoint, or payload hash
3. check a durable store for an existing record
4. if a completed record exists, return the stored result or equivalent response
5. if no record exists, create an in-progress record
6. execute the business transaction
7. store the final outcome against that idempotency key

### Example Idempotency Record

```ts
type IdempotencyRecord = {
  key: string
  userId: string
  endpoint: string
  requestHash: string
  status: "in_progress" | "completed" | "failed"
  responseCode?: number
  responseBody?: unknown
}
```

### Typical Transfer Flow

For a transfer endpoint, the handling often looks like:

```ts
async function createTransfer(request: {
  key: string
  userId: string
  sourceAccountId: string
  destinationAccountId: string
  amountMinor: number
}) {
  const existing = await idempotencyStore.find(request.key, request.userId)

  if (existing?.status === "completed") {
    return existing.responseBody
  }

  if (!existing) {
    await idempotencyStore.createInProgress(request.key, request.userId)
  }

  const result = await transferService.postTransfer(request)

  await idempotencyStore.markCompleted(
    request.key,
    request.userId,
    201,
    result,
  )

  return result
}
```

The important backend idea is not this exact code shape. It is the workflow:

- claim the key
- perform the business operation once
- store the outcome
- return the same logical result for retries

### Where the Idempotency State Usually Lives

For financial APIs, idempotency state is usually stored in something durable such as:

- a database table with a uniqueness constraint
- Redis, if the durability and lifecycle choices fit the business need
- sometimes a combination of fast cache plus durable persistence

For money movement, a database-backed record is usually easier to reason about than an in-memory approach.

### Practical Design Questions

- should the idempotency key be unique per user or globally?
- how long should keys live?
- should you persist the whole response body or just a transfer ID?
- what happens if the retry payload does not match the original payload?
- what response should the API give while the original request is still processing?

### Rate Limiting in Practice

Rate limiting is not just "block people after N requests." Teams often vary limits by:

- endpoint sensitivity
- authenticated user vs anonymous caller
- partner API contract
- burst behavior vs sustained usage

```ts
const request = {
  idempotencyKey: "transfer-req-100",
  endpoint: "/transfers",
}
```

### Further Reading

- [Nest docs: Rate limiting](https://docs.nestjs.com/security/rate-limiting)
- [MDN: Idempotent](https://developer.mozilla.org/en-US/docs/Glossary/Idempotent)
- [IETF draft: The Idempotency-Key HTTP Header Field](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/)
- [Stripe docs: Idempotent requests](https://docs.stripe.com/api/idempotent_requests)

## Why It Matters

These are core production concerns for financial APIs. They affect correctness, abuse prevention, operational stability, and client trust.

## Questions

Q: A mobile client times out after submitting a transfer and retries with the same idempotency key. What should the API be trying to prevent?
A) A duplicate financial effect from the retry
B) SQL joins from working
C) DTO classes from compiling
D) Route handlers from returning JSON
Correct: A

Q: What is Nest's official first-party path for HTTP rate limiting?
A) `@nestjs/throttler`
B) `@nestjs/config`
C) `@nestjs/swagger`
D) `@nestjs/bullmq`
Correct: A

Q: In a financial API, where should idempotency state usually live if correctness matters?
A) In durable storage such as a database-backed idempotency record
B) Only in a local component state variable
C) Only in browser session storage
D) Only in console logs
Correct: A

## Challenge

Print the two protections a transfer endpoint should apply.

## Starter Code
```ts
const protections = ["rate limiting", "idempotency"]

// TODO: print each protection
```

## Expected Output
```text
rate limiting
idempotency
```

## Hint

Use a loop.

## Solution
```ts
const protections = ["rate limiting", "idempotency"]

for (const protection of protections) {
  console.log(protection)
}
```

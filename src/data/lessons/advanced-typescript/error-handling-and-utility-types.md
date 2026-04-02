---
id: "error-handling-and-utility-types"
moduleId: "advanced-typescript"
title: "Error Handling and Utility Types"
description: "Make backend contracts safer by handling failures clearly and shaping data deliberately."
order: 5
referenceUrl: "https://www.typescriptlang.org/docs/handbook/utility-types.html"
referenceLabel: "TypeScript docs: Utility types"
---

## Banking Scenario

Your update-account flow should accept only a subset of account fields, and failures should return readable messages instead of vague crashes.

## Content

Backend TypeScript code needs two kinds of discipline: explicit failure handling and careful data shaping. Utility types like `Partial<T>` help represent update payloads, while structured errors make failure behavior easier to understand and test.

### Why Error Handling Matters in Backend Code

In fintech and banking systems, failures are normal. A transfer might fail because the account is frozen, an external service times out, or a request carries invalid data. Advanced TypeScript should help us model those cases instead of hiding them in vague `throw "something went wrong"` logic.

### Catching Errors Safely

In modern TypeScript, the value inside `catch` should be treated carefully because it may not be an `Error` instance. A safer pattern is:

```ts
function parseTransferAmount(raw: string) {
  const amount = Number(raw)

  if (Number.isNaN(amount)) {
    throw new Error("Amount must be numeric")
  }

  return amount
}

try {
  const amount = parseTransferAmount("abc")
  console.log(amount)
} catch (error: unknown) {
  if (error instanceof Error) {
    console.log(error.message)
  } else {
    console.log("Unknown failure")
  }
}
```

This is worth teaching because backend code often receives bad input from outside the system.

### Prefer Structured Error Results for Expected Failures

Not every failure needs to be thrown as an exception. For expected business failures, a result type can be easier to reason about:

```ts
type TransferResult =
  | { ok: true; transferId: string }
  | { ok: false; reason: "INSUFFICIENT_FUNDS" | "ACCOUNT_FROZEN" }

function approveTransfer(balance: number, amount: number): TransferResult {
  if (amount > balance) {
    return { ok: false, reason: "INSUFFICIENT_FUNDS" }
  }

  return { ok: true, transferId: "TRX-1001" }
}
```

This makes the calling code more explicit because it must handle both the success path and the business-failure path.

### Utility Types That Matter in Backend Systems

`Partial<T>` is only one of the common tools. The more useful set for backend work usually includes:

- `Partial<T>` for patch/update payloads
- `Pick<T, K>` for selecting a safe subset of fields
- `Omit<T, K>` for hiding sensitive or internal fields
- `Record<K, V>` for keyed maps and lookup tables
- `Readonly<T>` for data that should not be mutated after creation

### Partial for Update DTOs or Patch Payloads

```ts
type Account = {
  id: string
  holder: string
  balanceMinor: number
  currency: string
}

type AccountUpdate = Partial<Account>

const update: AccountUpdate = {
  holder: "Afia Mensah",
}
```

This is useful when an update endpoint does not require every field.

### Pick and Omit for Safer Response Shapes

Backend systems often have richer internal objects than what should be returned to clients.

```ts
type UserRecord = {
  id: string
  email: string
  passwordHash: string
  role: "customer" | "admin"
}

type PublicUser = Omit<UserRecord, "passwordHash">
type LoginIdentity = Pick<UserRecord, "email" | "passwordHash">
```

`Omit` helps remove dangerous fields from response shapes. `Pick` helps define smaller contracts for a specific operation.

### Record for Currency or Fee Tables

```ts
type Currency = "GHS" | "USD" | "EUR"

const baseTransferFees: Record<Currency, number> = {
  GHS: 150,
  USD: 300,
  EUR: 280,
}
```

`Record` is a clean way to represent lookup data where the keys themselves matter.

### Readonly for Stable Snapshots

```ts
type LedgerEntry = Readonly<{
  entryId: string
  amountMinor: number
  direction: "debit" | "credit"
}>
```

When data should be treated as a snapshot instead of something to mutate freely, `Readonly<T>` helps express that intention.

### Combining Utility Types

These types become more powerful when combined:

```ts
type AccountSummary = Pick<Account, "id" | "holder" | "currency">
type FrozenAccountSummary = Readonly<AccountSummary>
```

This is a good example of shaping exactly the contract you want instead of passing large objects everywhere.

## Why It Matters

Safer update shapes, safer response contracts, and clearer failure paths reduce accidental data loss and simplify debugging. This is one of the places where TypeScript starts feeling truly useful in backend engineering.

## Questions

Q: What does `Partial<T>` do?
A) Makes every property optional
B) Makes every property private
C) Removes all properties
D) Starts NestFactory
Correct: A

Q: Which utility type is most useful when removing a sensitive field like `passwordHash` from a response shape?
A) Omit<T, K>
B) Partial<T>
C) ReturnType<T>
D) Promise<T>
Correct: A

Q: Why might a backend team return a structured result object instead of always throwing an error?
A) To make expected business failures explicit
B) To disable TypeScript checking
C) To remove all branches from the code
D) To avoid return values completely
Correct: A

## Challenge

Create a partial account update and print the updated holder. Then define a safe public user shape that excludes the password hash.

## Starter Code
```ts
type Account = {
  holder: string
  balance: number
}

type AccountUpdate = Partial<Account>

type UserRecord = {
  id: string
  email: string
  passwordHash: string
}

type PublicUser = Omit<UserRecord, "passwordHash">

const update: AccountUpdate = {
  holder: "Afia",
}

const user: PublicUser = {
  id: "USR-1",
  email: "afia@example.com",
}

// TODO: print the holder update
// TODO: print the user email
```

## Expected Output
```text
Afia
afia@example.com
```

## Hint

Read `update.holder` and `user.email`.

## Solution
```ts
type Account = {
  holder: string
  balance: number
}

type AccountUpdate = Partial<Account>

type UserRecord = {
  id: string
  email: string
  passwordHash: string
}

type PublicUser = Omit<UserRecord, "passwordHash">

const update: AccountUpdate = {
  holder: "Afia",
}

const user: PublicUser = {
  id: "USR-1",
  email: "afia@example.com",
}

console.log(update.holder)
console.log(user.email)
```

---
id: "event-driven-architecture"
moduleId: "backend-engineering"
title: "Event-Driven Architecture"
description: "Use domain events to let other parts of the system react without tight coupling."
order: 6
---

## Banking Scenario

When an account is opened, multiple follow-up actions may need to happen: onboarding, compliance review, notifications, and analytics updates.

## Content

Event-driven architecture lets one part of the platform publish facts about what happened so other parts can react without direct, synchronous coupling.

That is powerful in fintech systems, but it only works well when teams are disciplined about contracts, delivery behavior, and idempotency.

### Event Example

```ts
const transferCompletedEvent = {
  type: "transfer.completed",
  transferId: "TRX-100",
  amount: 250,
  currency: "USD",
}
```

An event should describe something that happened, not hide a direct command behind event-shaped language.

### Good Uses in Fintech Systems

- `account.opened`
- `transfer.posted`
- `kyc.verification_completed`
- `payout.failed`

These events let compliance, notifications, analytics, and support tooling react without forcing one service to call every other service directly.

### Important Design Questions

- is this event a fact or a command in disguise?
- what fields must consumers be able to trust?
- can the same event be delivered more than once?
- what happens if a consumer is down for a while?

## Why It Matters

Events can make systems more flexible, but only if teams are deliberate about their contracts and delivery behavior.

## Questions

Q: What is the main value of a domain event like `transfer.posted`?
A) Other parts of the platform can react without tight synchronous coupling
B) It replaces the need for persistence
C) It makes retries impossible
D) It removes the need for contracts
Correct: A

## Challenge

Print three example domain events.

## Starter Code
```ts
const events = ["account.opened", "transfer.completed", "user.verified"]

// TODO: print each event
```

## Expected Output
```text
account.opened
transfer.completed
user.verified
```

## Hint

Use a loop.

## Solution
```ts
const events = ["account.opened", "transfer.completed", "user.verified"]

for (const event of events) {
  console.log(event)
}
```

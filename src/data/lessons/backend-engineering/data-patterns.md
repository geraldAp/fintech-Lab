---
id: "data-patterns"
moduleId: "backend-engineering"
title: "Data Patterns"
description: "Recognize how relational models, aggregates, and data ownership shape backend systems."
order: 2
referenceUrl: "https://www.postgresql.org/docs/current/tutorial-sql.html"
referenceLabel: "PostgreSQL docs: SQL tutorial"
---

## Banking Scenario

Accounts, customers, transfers, and payout instructions all relate to each other. The backend must model those relationships intentionally.

## Content

Data patterns are about how financial information is owned, related, and allowed to change over time. In fintech systems, that affects correctness just as much as it affects schema design.

### Core Domain Relationships

A simple backend often starts with entities like:

```ts
type User = {
  id: string
  email: string
}

type Account = {
  id: string
  userId: string
  currency: string
  status: "active" | "frozen"
}

type Transfer = {
  id: string
  sourceAccountId: string
  destinationAccountId: string
  amountMinor: number
}
```

That already gives you key ownership rules:

- a user owns accounts
- a transfer references accounts
- money movement should be modeled explicitly, not inferred loosely

### Patterns Fintech Engineers Should Watch For

- normalization vs duplication
- reference data vs mutable business data
- immutable records for events and transactions
- clear foreign-key relationships
- audit columns such as `created_at`, `updated_at`, and sometimes `created_by`

### Immutable Transaction History Matters

One common mistake is treating transaction history like an editable profile record. In most financial systems, completed transaction records should behave much more like append-only facts than mutable documents.

It is usually safer to:

- append new transaction or ledger rows
- record reversal entries explicitly
- avoid silently rewriting financial history

### Snapshot vs Reference Tradeoffs

Sometimes the database should reference another record directly. Other times it should snapshot data for audit reasons.

For example:

- an account may reference a user by `user_id`
- a transfer receipt may snapshot the display name used at the time of transfer

That distinction matters when names, addresses, fees, or product settings can change later.

## Why It Matters

Data patterns influence correctness, auditability, and long-term maintainability. Good backend engineers learn to ask not just "what tables do we need?" but "what facts are stable, what can change, and what must remain traceable?"

## Questions

Q: In a financial system, why should completed transfer history usually be treated carefully instead of edited freely?
A) Because financial history should remain traceable and auditable
B) Because SQL cannot update rows
C) Because TypeScript blocks updates
D) Because controllers cannot read transfers
Correct: A

Q: Which relationship is the clearest example of ownership in a simple fintech domain?
A) An account belongs to a user
B) A button belongs to CSS
C) A DTO belongs to Redis
D) A route belongs to JSON
Correct: A

## Challenge

Print the main data entities in a simple fintech domain.

## Starter Code
```ts
const entities = ["User", "Account", "Transfer"]

// TODO: print each entity
```

## Expected Output
```text
User
Account
Transfer
```

## Hint

Use a loop.

## Solution
```ts
const entities = ["User", "Account", "Transfer"]

for (const entity of entities) {
  console.log(entity)
}
```

---
id: "concurrency-and-async-work"
moduleId: "backend-engineering"
title: "Concurrency and Async Work"
description: "Think carefully about overlapping requests and asynchronous workloads in backend systems."
order: 3
referenceUrl: "https://www.postgresql.org/docs/current/tutorial-transactions.html"
referenceLabel: "PostgreSQL docs: Transactions"
---

## Banking Scenario

Two balance updates arrive close together for the same account. The service also runs async jobs for notifications and reporting.

## Content

Fintech backends are full of overlapping work: two requests hitting the same account, a webhook arriving during a retry, a queue consumer processing follow-up events, or a scheduled reconciliation job running while live traffic continues.

### Concurrency Is About Correctness, Not Just Speed

The main question is not "can the system do things at once?" It is "what happens when two things happen at once to the same financial state?"

Typical risks include:

- lost updates
- duplicate processing
- reading stale state
- doing steps in the wrong order

### A Simple Race Condition Shape

```ts
async function applyFee(balance: number) {
  return balance - 500
}
```

That function is harmless by itself. The real danger comes when two workers both read the same starting balance and both write back based on stale assumptions.

### Questions Fintech Engineers Should Ask

- can two requests touch the same account or transfer at the same time?
- should this step happen synchronously or asynchronously?
- do we need a transaction boundary here?
- do we need row locking or an optimistic concurrency strategy?
- what happens if the first step succeeds and the second step fails?

### Common Control Approaches

Depending on the workflow, teams may use:

- database transactions
- row locking for high-contention updates
- optimistic concurrency checks
- idempotency keys
- queue-based serialization for specific workloads

### Async Work Is Not Free Work

Moving work into a queue helps responsiveness, but it does not remove correctness concerns. Consumers still need retry rules, idempotency handling, and visibility into failures.

## Why It Matters

Concurrency mistakes in financial systems can lead to duplicate transfers, wrong balances, or hard-to-reproduce bugs. Engineers who think clearly about overlapping work are much less likely to ship subtle correctness failures.

## Questions

Q: Two requests update the same account balance at nearly the same time. What is the real engineering concern?
A) They may overlap in a way that breaks correctness
B) The frontend color theme will change
C) NestJS stops compiling
D) SQL joins stop working
Correct: A

Q: Which of these is a normal tool for controlling high-risk concurrent updates?
A) Transactions or locking
B) CSS gradients
C) Markdown frontmatter
D) Local image previews
Correct: A

## Challenge

Print three async work types.

## Starter Code
```ts
const work = ["HTTP request", "queue job", "scheduled report"]

// TODO: print each item
```

## Expected Output
```text
HTTP request
queue job
scheduled report
```

## Hint

Loop over the array.

## Solution
```ts
const work = ["HTTP request", "queue job", "scheduled report"]

for (const item of work) {
  console.log(item)
}
```

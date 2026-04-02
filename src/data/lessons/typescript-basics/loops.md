---
id: "loops"
moduleId: "typescript-basics"
title: "Loops"
description: "Process repeated backend work such as batches of transactions."
order: 4
referenceUrl: "https://www.typescriptlang.org/docs/handbook/intro.html"
referenceLabel: "TypeScript docs: Handbook intro"
---

## Banking Scenario

A settlement job must process a list of daily transactions one by one. This is the kind of repeated backend work loops handle well.

## Content

Loops help you repeat logic for collections or counters. In backend code, you commonly loop through transactions, notifications, reports, or incoming records from a queue.

```ts
for (const transaction of transactions) {
  console.log(transaction)
}
```

## Why It Matters

Batch processing is a normal part of backend systems. Loop fluency helps you express repeated work clearly.

## Questions

Q: Which loop is especially readable for iterating over array items?
A) `for...of`
B) `switch`
C) `type`
D) `extends`
Correct: A

## Challenge

Print three transaction IDs.

## Starter Code
```ts
const transactionIds = ["TX-1", "TX-2", "TX-3"]

// TODO: print each transaction ID
```

## Expected Output
```text
TX-1
TX-2
TX-3
```

## Hint

Use `for...of`.

## Solution
```ts
const transactionIds = ["TX-1", "TX-2", "TX-3"]

for (const transactionId of transactionIds) {
  console.log(transactionId)
}
```

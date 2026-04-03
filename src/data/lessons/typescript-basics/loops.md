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

The useful skill here is not repeating output for its own sake. It is walking through a batch predictably and applying the same rule to each item, whether that means validation, enrichment, aggregation, or persistence.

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

Compute the total amount in a settlement batch.

## Starter Code
```ts
const settlementBatch = [1200, 800, 500]

// TODO: print "total=2500"
```

## Expected Output
```text
total=2500
```

## Hint

Use a running total and update it inside a `for...of` loop.

## Solution
```ts
const settlementBatch = [1200, 800, 500]
let total = 0

for (const amount of settlementBatch) {
  total += amount
}

console.log(`total=${total}`)
```

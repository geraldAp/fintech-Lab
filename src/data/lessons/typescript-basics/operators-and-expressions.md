---
id: "operators-and-expressions"
moduleId: "typescript-basics"
title: "Operators and Expressions"
description: "Combine values to compute fees, available funds, and simple backend decisions."
order: 2
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
referenceLabel: "TypeScript docs: Everyday types"
---

## Banking Scenario

You need to compute a transfer fee and then subtract it from the available funds preview shown to a customer before the transfer is approved.

## Content

Operators let you combine values into useful expressions. In backend work, that usually means arithmetic for amounts and fees, comparisons for thresholds, and boolean expressions for checks.

```ts
const availableFunds = 1200
const fee = 25
const remaining = availableFunds - fee
const canProceed = remaining >= 0
```

In payments and fintech code, tiny expression mistakes create real downstream problems. A missing fee, a wrong comparison, or a badly grouped condition can change approval behavior and customer-visible amounts.

Good expressions need to be both correct and readable.

## Why It Matters

Backend code often looks simple until a tiny expression is wrong. Good operators and readable expressions are a core part of correctness.

## Questions

Q: Which operator checks whether one value is greater than or equal to another?
A) `+=`
B) `>=`
C) `??`
D) `&&=`
Correct: B

## Challenge

Compute whether a transfer preview should be approved.

## Starter Code
```ts
const balanceMinor = 100000
const transferMinor = 24000
const feeMinor = 1000

// TODO: print "remaining=75000 approved=true"
```

## Expected Output
```text
remaining=75000 approved=true
```

## Hint

Subtract the transfer and fee from the available funds, then compare the result with zero.

## Solution
```ts
const balanceMinor = 100000
const transferMinor = 24000
const feeMinor = 1000

const remaining = balanceMinor - transferMinor - feeMinor
const approved = remaining >= 0

console.log(`remaining=${remaining} approved=${approved}`)
```

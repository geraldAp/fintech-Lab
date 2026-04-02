---
id: "operators-and-expressions"
moduleId: "typescript-basics"
title: "Operators and Expressions"
description: "Combine values to compute fees, balances, and simple backend decisions."
order: 2
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
referenceLabel: "TypeScript docs: Everyday types"
---

## Banking Scenario

You need to compute a transfer fee and then subtract it from the balance preview shown to a customer before the transfer is approved.

## Content

Operators let you combine values into useful expressions. In backend work, that usually means arithmetic for balances and fees, comparisons for thresholds, and boolean expressions for checks.

```ts
const balance = 1200
const fee = 25
const remaining = balance - fee
const canProceed = remaining >= 0
```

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

Compute the final balance after a transfer and fee.

## Starter Code
```ts
const balance = 1000
const transfer = 240
const fee = 10

// TODO: print final=<value>
```

## Expected Output
```text
final=750
```

## Hint

Subtract both the transfer and fee from the balance.

## Solution
```ts
const balance = 1000
const transfer = 240
const fee = 10
const finalBalance = balance - transfer - fee

console.log(`final=${finalBalance}`)
```

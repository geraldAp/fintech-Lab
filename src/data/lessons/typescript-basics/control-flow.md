---
id: "control-flow"
moduleId: "typescript-basics"
title: "Control Flow"
description: "Use if-else logic to decide whether backend actions should proceed."
order: 3
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
referenceLabel: "TypeScript docs: Narrowing and control flow"
---

## Banking Scenario

A payout should only be queued when the merchant is active and the requested amount is within the available funds.

## Content

Control flow statements determine which code runs. In backend services, this is where approval checks, fraud flags, and business rules start to take shape.

```ts
if (availableBalance >= payoutAmount) {
  console.log("queued")
} else {
  console.log("rejected")
}
```

Real backend decisions rarely depend on one check only. A payout may fail because the merchant is inactive, because available funds are too low, or because a limit rule was triggered. Control flow is how you make those branches explicit instead of burying them in unclear code.

## Why It Matters

Good control flow makes business rules explicit. Hidden branching is one of the fastest ways to create confusing backend behavior.

## Questions

Q: What does an `if` statement do?
A) Declares a package manager
B) Chooses code based on a condition
C) Replaces arrays
D) Starts the HTTP server
Correct: B

## Challenge

Return the right payout decision for the merchant state.

## Starter Code
```ts
const availableBalance = 500
const payoutAmount = 320
const merchantActive = true

// TODO: print "queued"
// Rules:
// - if the merchant is inactive, print "merchant-inactive"
// - else if funds are enough, print "queued"
// - otherwise print "rejected"
```

## Expected Output
```text
queued
```

## Hint

Check merchant status before checking the available funds.

## Solution
```ts
const availableBalance = 500
const payoutAmount = 320
const merchantActive = true

if (!merchantActive) {
  console.log("merchant-inactive")
} else if (availableBalance >= payoutAmount) {
  console.log("queued")
} else {
  console.log("rejected")
}
```

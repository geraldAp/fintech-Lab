---
id: "unions-and-narrowing"
moduleId: "advanced-typescript"
title: "Unions and Narrowing"
description: "Model multiple backend states safely and narrow to the case you are actually handling."
order: 2
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
referenceLabel: "TypeScript docs: Narrowing"
---

## Banking Scenario

A transfer result can be either approved or rejected. The backend should treat those two outcomes differently without losing type safety.

## Content

Union types let a value be one of several shapes. Narrowing is how TypeScript helps you safely figure out which one you are dealing with at a given point in the code.

```ts
type TransferResult =
  | { status: "approved"; reference: string }
  | { status: "rejected"; reason: string }
```

## Why It Matters

Real backend flows have multiple valid states. Union types help you represent those states explicitly instead of relying on guesswork.

## Questions

Q: What does narrowing do?
A) Removes the compiler
B) Helps TypeScript determine which union case is in use
C) Replaces arrays with maps
D) Starts Nest automatically
Correct: B

## Challenge

Print the message for an approved transfer result.

## Starter Code
```ts
type TransferResult =
  | { status: "approved"; reference: string }
  | { status: "rejected"; reason: string }

const result: TransferResult = {
  status: "approved",
  reference: "TRX-91",
}

// TODO: print the reference for the approved case
```

## Expected Output
```text
TRX-91
```

## Hint

Check `result.status`.

## Solution
```ts
type TransferResult =
  | { status: "approved"; reference: string }
  | { status: "rejected"; reason: string }

const result: TransferResult = {
  status: "approved",
  reference: "TRX-91",
}

if (result.status === "approved") {
  console.log(result.reference)
}
```

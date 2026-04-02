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

A withdrawal should only go through when the account is active and the requested amount is within the available balance.

## Content

Control flow statements determine which code runs. In backend services, this is where approval checks, fraud flags, and business rules start to take shape.

```ts
if (balance >= amount) {
  console.log("approved")
} else {
  console.log("denied")
}
```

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

Print whether a withdrawal is approved.

## Starter Code
```ts
const balance = 500
const amount = 320

// TODO: print approved or denied
```

## Expected Output
```text
approved
```

## Hint

Compare `balance` and `amount`.

## Solution
```ts
const balance = 500
const amount = 320

if (balance >= amount) {
  console.log("approved")
} else {
  console.log("denied")
}
```

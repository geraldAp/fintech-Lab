---
id: "generics"
moduleId: "advanced-typescript"
title: "Generics"
description: "Write reusable backend utilities that stay type-safe across different data shapes."
order: 1
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/generics.html"
referenceLabel: "TypeScript docs: Generics"
---

## Banking Scenario

You need helper functions that can work with accounts, transfers, and audit events without throwing away the type information for each one.

## Content

Generics let you write reusable code while preserving type information. They are common in backend helpers, repositories, wrappers, and response utilities.

```ts
function firstItem<T>(items: T[]): T | undefined {
  return items[0]
}
```

## Why It Matters

Without generics, reusable backend helpers often degrade into loose `any`-based code.

## Questions

Q: What do generics help you preserve?
A) Type information across reusable code
B) Only runtime memory addresses
C) CSS layout behavior
D) HTTP ports only
Correct: A

## Challenge

Write a generic helper call and print the first account ID.

## Starter Code
```ts
function firstItem<T>(items: T[]): T | undefined {
  return items[0]
}

const accountIds = ["A-1", "A-2"]

// TODO: print the first item
```

## Expected Output
```text
A-1
```

## Hint

Call `firstItem(accountIds)`.

## Solution
```ts
function firstItem<T>(items: T[]): T | undefined {
  return items[0]
}

const accountIds = ["A-1", "A-2"]

console.log(firstItem(accountIds))
```

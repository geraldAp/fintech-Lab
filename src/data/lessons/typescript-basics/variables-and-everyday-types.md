---
id: "variables-and-everyday-types"
moduleId: "typescript-basics"
title: "Variables and Everyday Types"
description: "Model backend values with strings, numbers, booleans, arrays, and objects."
order: 1
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
referenceLabel: "TypeScript docs: Everyday types"
---

## Banking Scenario

An account record includes an ID, holder name, current balance, and whether the account is frozen. These are simple values, but backend work starts by getting these basics right.

## Content

TypeScript's everyday types describe the values you pass around constantly in backend code: `string`, `number`, `boolean`, arrays, and object shapes. These types form the base for DTOs, service inputs, and database-facing models.

```ts
const accountId: string = "ACC-1001"
const balance: number = 8500
const frozen: boolean = false
```

## Why It Matters

If the basic value types are unclear, everything built on top of them becomes harder to trust.

## Questions

Q: Which type is best for an account holder name?
A) boolean
B) string
C) never
D) symbol only
Correct: B

## Challenge

Print three core account fields.

## Starter Code
```ts
const accountId = "ACC-77"
const balance = 920
const frozen = false

// TODO: print each value on its own line
```

## Expected Output
```text
ACC-77
920
false
```

## Hint

Use three `console.log` calls.

## Solution
```ts
const accountId = "ACC-77"
const balance = 920
const frozen = false

console.log(accountId)
console.log(balance)
console.log(frozen)
```

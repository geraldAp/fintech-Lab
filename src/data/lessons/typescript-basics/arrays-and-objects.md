---
id: "arrays-and-objects"
moduleId: "typescript-basics"
title: "Arrays and Objects"
description: "Store backend records in collections and structured shapes."
order: 5
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/objects.html"
referenceLabel: "TypeScript docs: Object types"
---

## Banking Scenario

An endpoint returns a list of accounts, and each account has a holder, balance, and status. Arrays and objects are how that data is usually expressed before it becomes JSON over the wire.

## Content

Objects group related fields. Arrays group multiple values of the same kind. Together, they form the backbone of almost every backend response.

```ts
const account = { holder: "Esi", balance: 3400 }
const accounts = [account]
```

## Why It Matters

Most backend APIs are just well-structured arrays and objects with good names and safe types.

## Questions

Q: What is the best structure for a list of account records?
A) boolean
B) array
C) bigint only
D) unknown without checks
Correct: B

## Challenge

Print the holder names from two account objects.

## Starter Code
```ts
const accounts = [
  { holder: "Abena", balance: 500 },
  { holder: "Yaw", balance: 900 },
]

// TODO: print each holder
```

## Expected Output
```text
Abena
Yaw
```

## Hint

Loop through the array and read `holder`.

## Solution
```ts
const accounts = [
  { holder: "Abena", balance: 500 },
  { holder: "Yaw", balance: 900 },
]

for (const account of accounts) {
  console.log(account.holder)
}
```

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

An endpoint returns a list of payment attempts, and each payment has a reference, amount, and status. Arrays and objects are how that data is usually expressed before it becomes JSON over the wire.

## Content

Objects group related fields. Arrays group multiple values of the same kind. Together, they form the backbone of almost every backend response.

```ts
const payment = { reference: "PAY-1", amountMinor: 3400, status: "settled" }
const payments = [payment]
```

If you work on APIs long enough, you spend most of your time reading and reshaping arrays of objects. Requests arrive as structured payloads, services return structured results, and responses leave as structured JSON.

## Why It Matters

Most backend APIs are arrays and objects with names, fields, and shapes that need to stay consistent.

## Questions

Q: What is the best structure for a list of payment records?
A) boolean
B) array
C) bigint only
D) unknown without checks
Correct: B

## Challenge

Print the references of successful payments from a list of payment objects.

## Starter Code
```ts
const payments = [
  { reference: "PAY-100", amountMinor: 5000, status: "settled" },
  { reference: "PAY-101", amountMinor: 9000, status: "failed" },
  { reference: "PAY-102", amountMinor: 1200, status: "settled" },
]

// TODO: print only the references of settled payments
```

## Expected Output
```text
PAY-100
PAY-102
```

## Hint

Loop through the array and check the `status` field before printing.

## Solution
```ts
const payments = [
  { reference: "PAY-100", amountMinor: 5000, status: "settled" },
  { reference: "PAY-101", amountMinor: 9000, status: "failed" },
  { reference: "PAY-102", amountMinor: 1200, status: "settled" },
]

for (const payment of payments) {
  if (payment.status === "settled") {
    console.log(payment.reference)
  }
}
```

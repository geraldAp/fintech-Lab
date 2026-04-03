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

A payment record includes a reference, amount, settlement status, and whether it has been refunded. These are simple values, but backend work starts by getting these basics right.

## Content

TypeScript's everyday types describe the values you pass around constantly in backend code: `string`, `number`, `boolean`, arrays, and object shapes. These types form the base for DTOs, service inputs, and database-facing models.

```ts
const paymentReference: string = "PAY-1001"
const amountMinor: number = 8500
const refunded: boolean = false
```

The important habit here is not memorizing type names. It is choosing types that match the meaning of the value. A payment reference is not a number you add. An amount is not a string you concatenate. A refund flag is not free-form text.

When basic values are typed clearly, later layers such as validation, service logic, and persistence become easier to reason about.

## Why It Matters

If the basic value types are unclear, everything built on top of them becomes harder to trust.

## Questions

Q: Which type is best for a payment reference like `PAY-1001`?
A) boolean
B) string
C) never
D) symbol only
Correct: B

## Challenge

Build a typed payment snapshot line for logging.

## Starter Code
```ts
type PaymentSnapshot = {
  reference: string
  amountMinor: number
  refunded: boolean
}

const payment: PaymentSnapshot = {
  reference: "PAY-77",
  amountMinor: 9200,
  refunded: false,
}

// TODO: print "PAY-77 | 92.00 | SETTLED"
```

## Expected Output
```text
PAY-77 | 92.00 | SETTLED
```

## Hint

Convert minor units to major units and map the boolean to a status label.

## Solution
```ts
type PaymentSnapshot = {
  reference: string
  amountMinor: number
  refunded: boolean
}

const payment: PaymentSnapshot = {
  reference: "PAY-77",
  amountMinor: 9200,
  refunded: false,
}

const amountMajor = (payment.amountMinor / 100).toFixed(2)
const status = payment.refunded ? "REFUNDED" : "SETTLED"

console.log(`${payment.reference} | ${amountMajor} | ${status}`)
```

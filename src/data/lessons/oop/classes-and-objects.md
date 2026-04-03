---
id: "classes-and-objects"
moduleId: "oop"
title: "Classes and Objects"
description: "Represent backend domain concepts such as payouts, merchants, and customers as reusable objects."
order: 1
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/classes.html"
referenceLabel: "TypeScript docs: Classes"
---

## Banking Scenario

Your backend needs a reusable way to represent a payout request. Every payout should carry its own reference, merchant name, and amount.

## Content

Classes let you define a blueprint for objects. Objects are the concrete instances created from that blueprint. In backend code, classes can model domain concepts or provide behavior-rich services.

```ts
class PayoutRequest {
  reference: string
  merchant: string
  amountMinor: number

  constructor(reference: string, merchant: string, amountMinor: number) {
    this.reference = reference
    this.merchant = merchant
    this.amountMinor = amountMinor
  }
}
```

This version is longer than the TypeScript shorthand, but it shows the mechanics clearly:

1. the class declares its fields
2. the constructor receives values
3. the constructor assigns those values to `this`

Then the instance can be created once and passed around as one object:

```ts
const payout = new PayoutRequest("PO-1", "Acme Store", 125000)

console.log(payout.reference)
console.log(payout.amountMinor)
```

That pattern is useful when you want one object to carry related data together and make that data available through normal property access.

The value of classes here is not ceremony. It is grouping related data and behavior in a way that reflects the domain. When a payout carries its own reference, merchant, amount, and operations, the code reads more like the system it represents.

## Why It Matters

Well-modeled classes make backend logic easier to read and extend, especially when the domain has many related concepts.

## Questions

Q: What is an object?
A) An instance created from a class
B) A database migration
C) A package manager
D) A route decorator
Correct: A

## Challenge

Create a payout object and print a summary line for it.

## Starter Code
```ts
class PayoutRequest {
  reference: string
  merchant: string
  amountMinor: number

  constructor(reference: string, merchant: string, amountMinor: number) {
    this.reference = reference
    this.merchant = merchant
    this.amountMinor = amountMinor
  }

  summary() {
    return `${this.reference} | ${this.merchant} | ${(this.amountMinor / 100).toFixed(2)}`
  }
}

const payout = new PayoutRequest("PO-1", "Acme Store", 125000)

// TODO: print the summary
```

## Expected Output
```text
PO-1 | Acme Store | 1250.00
```

## Hint

Call the instance method you already have.

## Solution
```ts
class PayoutRequest {
  reference: string
  merchant: string
  amountMinor: number

  constructor(reference: string, merchant: string, amountMinor: number) {
    this.reference = reference
    this.merchant = merchant
    this.amountMinor = amountMinor
  }

  summary() {
    return `${this.reference} | ${this.merchant} | ${(this.amountMinor / 100).toFixed(2)}`
  }
}

const payout = new PayoutRequest("PO-1", "Acme Store", 125000)

console.log(payout.summary())
```

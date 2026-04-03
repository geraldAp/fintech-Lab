---
id: "inheritance"
moduleId: "oop"
title: "Inheritance"
description: "Share common state and behavior across related backend models."
order: 3
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/classes.html"
referenceLabel: "TypeScript docs: Classes"
---

## Banking Scenario

Card and bank-transfer payouts share core payout data, but each also has rail-specific rules. You want to avoid duplicating the shared fields in every class.

## Content

Inheritance lets one class build on another. A subclass can reuse common behavior and add specialized behavior of its own.

```ts
class PayoutMethod {
  reference: string

  constructor(reference: string) {
    this.reference = reference
  }
}

class CardPayout extends PayoutMethod {
  provider: string

  constructor(reference: string, provider: string) {
    super(reference)
    this.provider = provider
  }
}
```

The practical use case is a genuine shared base concept. If several payout methods all carry the same identity and shared behavior, inheritance can reduce duplication. If the relationship is weak or the variants differ mostly by composed behavior, composition is usually cleaner.

## Why It Matters

Inheritance can reduce repetition when there is a true shared base concept, though it should be used deliberately rather than everywhere.

## Questions

Q: What keyword is used to derive one class from another?
A) `extends`
B) `return`
C) `infer`
D) `await`
Correct: A

## Challenge

Create a payout method and print a description that uses inherited and subclass data.

## Starter Code
```ts
class PayoutMethod {
  reference: string
  merchant: string

  constructor(reference: string, merchant: string) {
    this.reference = reference
    this.merchant = merchant
  }
}

class CardPayout extends PayoutMethod {
  provider: string

  constructor(reference: string, merchant: string, provider: string) {
    super(reference, merchant)
    this.provider = provider
  }
}

const payout = new CardPayout("PO-10", "Kofi Stores", "visa-direct")

// TODO: print "PO-10 | Kofi Stores | visa-direct"
```

## Expected Output
```text
PO-10 | Kofi Stores | visa-direct
```

## Hint

The subclass instance can use both inherited fields and its own field.

## Solution
```ts
class PayoutMethod {
  reference: string
  merchant: string

  constructor(reference: string, merchant: string) {
    this.reference = reference
    this.merchant = merchant
  }
}

class CardPayout extends PayoutMethod {
  provider: string

  constructor(reference: string, merchant: string, provider: string) {
    super(reference, merchant)
    this.provider = provider
  }
}

const payout = new CardPayout("PO-10", "Kofi Stores", "visa-direct")

console.log(`${payout.reference} | ${payout.merchant} | ${payout.provider}`)
```

---
id: "your-first-program"
moduleId: "typescript-platform"
title: "Your First Program"
description: "Write and run a tiny backend-style TypeScript script."
order: 3
referenceUrl: "https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html"
referenceLabel: "TypeScript docs: First program"
---

## Banking Scenario

Your first task is not a full API. It is a tiny script that formats a payment summary correctly. This is how most backend onboarding starts: small, controlled programs that prove the environment and syntax are working.

## Content

A first TypeScript program should do one simple thing well. In backend work, that often means reading a value, transforming it, and printing an output you can verify.

Starting small matters because it separates syntax issues from architectural ones. Before building controllers or services, you want confidence that the language itself feels natural.

The most useful first program is usually not a toy math exercise. It is a tiny script that looks like the kind of transformation backend code performs all the time: reading typed values, formatting them, and producing output you can inspect.

```ts
const customer = "Ama"
const amountMinor = 1250

console.log(`${customer}: ${amountMinor}`)
```

That kind of script is useful because it gives you a short feedback loop. You can confirm:

1. the file is being compiled correctly
2. the runtime is working
3. you understand basic values, strings, and output
4. you can express a tiny business-shaped transformation cleanly

## Why It Matters

Small programs build fluency fast. They also create a safe place to practice values, strings, and output before application structure gets more complex.

## Questions

Q: Why is a small first program useful?
A) It proves the environment and syntax are working
B) It replaces testing
C) It avoids the compiler
D) It removes runtime output
Correct: A

## Challenge

Print a simple payment summary line from a typed object.

## Starter Code
```ts
type PaymentSummary = {
  customer: string
  amountMinor: number
  currency: string
}

const payment: PaymentSummary = {
  customer: "Kojo",
  amountMinor: 4800,
  currency: "GHS",
}

// TODO: print "Kojo paid GHS 48.00"
```

## Expected Output
```text
Kojo paid GHS 48.00
```

## Hint

Convert the minor units to major units before printing.

## Solution
```ts
type PaymentSummary = {
  customer: string
  amountMinor: number
  currency: string
}

const payment: PaymentSummary = {
  customer: "Kojo",
  amountMinor: 4800,
  currency: "GHS",
}

const amountMajor = (payment.amountMinor / 100).toFixed(2)

console.log(`${payment.customer} paid ${payment.currency} ${amountMajor}`)
```

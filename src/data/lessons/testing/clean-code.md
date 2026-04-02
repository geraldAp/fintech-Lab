---
id: "clean-code"
moduleId: "testing"
title: "Clean Code"
description: "Keep backend logic readable enough that tests and production behavior both stay easy to reason about."
order: 3
referenceUrl: "https://jestjs.io/docs/setup-teardown"
referenceLabel: "Jest docs: Setup and teardown"
---

## Banking Scenario

One file now validates input, computes transfer fees, logs events, and formats responses. The team can still ship, but every change feels risky because the responsibilities are mixed together.

## Content

Clean backend code separates concerns, uses names that reveal intent, and avoids giant functions doing unrelated work. The better the structure, the easier it becomes to test and review.

### Signs a Function Is Doing Too Much

In backend code, a function often needs refactoring when it:

- validates input
- computes business rules
- writes to storage
- formats the response
- logs side effects

all in one place.

### A Cleaner Split

```ts
function calculateTransferFee(amount: number) {
  return amount > 1000 ? 15 : 5
}

function buildTransferSummary(amount: number) {
  const fee = calculateTransferFee(amount)
  return {
    amount,
    fee,
    totalDebit: amount + fee,
  }
}
```

### Why Small Units Help

When functions are smaller and responsibilities are clearer, tests get simpler:

```ts
describe("buildTransferSummary", () => {
  it("includes the fee in the total debit", () => {
    expect(buildTransferSummary(1200)).toEqual({
      amount: 1200,
      fee: 15,
      totalDebit: 1215,
    })
  })
})
```

```ts
function calculateTransferFee(amount: number) {
  return amount > 1000 ? 15 : 5
}
```

## Why It Matters

Readable code lowers review friction and makes future changes less dangerous. In backend systems, that usually means fewer bugs hiding in oversized functions.

## Questions

Q: Which choice usually improves code readability most?
A) Better names and smaller responsibilities
B) More hidden side effects
C) Longer functions by default
D) Less clear return values
Correct: A

## Challenge

Print a fee using a small focused function.

## Starter Code
```ts
function calculateTransferFee(amount: number) {
  return amount > 1000 ? 15 : 5
}

// TODO: print the fee for 1200
```

## Expected Output
```text
15
```

## Hint

Call the function and log the return value.

## Solution
```ts
function calculateTransferFee(amount: number) {
  return amount > 1000 ? 15 : 5
}

console.log(calculateTransferFee(1200))
```

---
id: "testing-basics"
moduleId: "testing"
title: "Testing Basics"
description: "Verify backend behavior with small, focused expectations before architecture gets bigger."
order: 1
referenceUrl: "https://jestjs.io/docs/getting-started"
referenceLabel: "Jest docs: Getting started"
---

## Banking Scenario

A balance calculator should never silently return the wrong number. Before building larger APIs, the team wants to get comfortable checking simple backend behavior automatically.

## Content

Testing starts with a small question: did the code do what we expected? For backend systems, this often means checking return values, edge cases, and state changes in small units before full integration flows.

### What Unit Testing Means

Unit tests focus on one small piece of logic at a time. In fintech and banking backends, that often means testing fee calculation, transfer validation, or account-state rules without involving the database or HTTP stack.

### Jest as the Default Starting Point

In the TypeScript and Nest ecosystem, Jest is the most common starting point for unit tests. A typical Jest test follows a simple rhythm:

1. arrange the inputs
2. act by calling the function
3. assert the result

```ts
function calculateTransferFee(amount: number) {
  return amount >= 1000 ? 15 : 5
}

describe("calculateTransferFee", () => {
  it("charges the higher fee for large transfers", () => {
    expect(calculateTransferFee(1200)).toBe(15)
  })

  it("charges the lower fee for small transfers", () => {
    expect(calculateTransferFee(400)).toBe(5)
  })
})
```

### Simple Fee Test Scenarios

The first useful tests are usually the most boring ones:

- a normal case
- a boundary case
- an invalid or rejected case

```ts
function canWithdraw(balance: number, amount: number) {
  return amount > 0 && balance >= amount
}

describe("canWithdraw", () => {
  it("allows a valid withdrawal", () => {
    expect(canWithdraw(500, 120)).toBe(true)
  })

  it("rejects negative amounts", () => {
    expect(canWithdraw(500, -20)).toBe(false)
  })

  it("rejects amounts above the balance", () => {
    expect(canWithdraw(500, 700)).toBe(false)
  })
})
```

### Major Units and Minor Units

Fintech systems also test money conversion helpers early because amounts often move between display format and storage format. A simple example is converting dollars, pounds, or cedis in major units to minor units such as cents, pence, or pesewas.

```ts
function toMinorUnits(amount: number) {
  return amount * 100
}

function toMajorUnits(amount: number) {
  return amount / 100
}

describe("money unit conversion", () => {
  it("converts major units to minor units", () => {
    expect(toMinorUnits(25)).toBe(2500)
  })

  it("converts minor units back to major units", () => {
    expect(toMajorUnits(2500)).toBe(25)
  })
})
```

```ts
const actual = 1200
const expected = 1200
const pass = actual === expected
```

## Why It Matters

Simple tests build trust. They catch regressions early and make refactoring less stressful. For financial logic, even small tests can prevent expensive mistakes.

## Questions

Q: What is the heart of a test?
A) A check that compares actual behavior with expected behavior
B) A Docker image
C) A CSS file
D) A database migration
Correct: A

## Challenge

Print whether two balance checks pass or fail.

## Starter Code
```ts
const checks = [
  { actual: 100, expected: 100 },
  { actual: 80, expected: 90 },
]

// TODO: print pass or fail for each check
```

## Expected Output
```text
pass
fail
```

## Hint

Compare `actual` and `expected`.

## Solution
```ts
const checks = [
  { actual: 100, expected: 100 },
  { actual: 80, expected: 90 },
]

for (const check of checks) {
  console.log(check.actual === check.expected ? "pass" : "fail")
}
```

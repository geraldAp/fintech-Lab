---
id: "polymorphism"
moduleId: "oop"
title: "Polymorphism"
description: "Treat related backend objects through a common contract while preserving specialized behavior."
order: 4
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/classes.html"
referenceLabel: "TypeScript docs: Classes"
---

## Banking Scenario

Your fee engine should work with different payout rails without a giant chain of rail-type conditionals scattered across the codebase.

## Content

Polymorphism means different objects can be used through the same calling code while still doing their own specialized work. In TypeScript, this often shows up when several classes expose the same method and another part of the system depends on that common shape instead of concrete class names.

```ts
class PayoutMethod {
  feeMinor() {
    return 0
  }
}

class CardPayout extends PayoutMethod {
  feeMinor() {
    return 5
  }
}

class BankTransferPayout extends PayoutMethod {
  feeMinor() {
    return 25
  }
}
```

The important part is the consumer code. If a fee calculator only needs something that responds to `feeMinor()`, it can work with `CardPayout`, `BankTransferPayout`, or a new payout type added later without being rewritten.

```ts
function quoteFee(payout: PayoutMethod) {
  return payout.feeMinor()
}
```

That is the practical payoff: one piece of code can stay stable while specialized classes supply the rail-specific behavior.

## Why It Matters

Polymorphism keeps branching localized and makes systems easier to extend when new payout methods appear.

## Questions

Q: What is the benefit of polymorphism?
A) Every type must use identical data
B) Different objects can be used through a shared shape
C) Loops are no longer needed
D) TypeScript stops compiling to JavaScript
Correct: B

## Challenge

Use one function to quote fees for different payout methods.

## Starter Code
```ts
class PayoutMethod {
  feeMinor() {
    return 0
  }
}

class CardPayout extends PayoutMethod {
  feeMinor() {
    return 5
  }
}

class BankTransferPayout extends PayoutMethod {
  feeMinor() {
    return 25
  }
}

function quoteFee(payout: PayoutMethod) {
  return payout.feeMinor()
}

const payouts = [new CardPayout(), new BankTransferPayout()]

// TODO: print:
// fee=5
// fee=25
```

## Expected Output
```text
fee=5
fee=25
```

## Hint

Loop over the array and pass each payout into the same `quoteFee(...)` function.

## Solution
```ts
class PayoutMethod {
  feeMinor() {
    return 0
  }
}

class CardPayout extends PayoutMethod {
  feeMinor() {
    return 5
  }
}

class BankTransferPayout extends PayoutMethod {
  feeMinor() {
    return 25
  }
}

function quoteFee(payout: PayoutMethod) {
  return payout.feeMinor()
}

const payouts = [new CardPayout(), new BankTransferPayout()]

for (const payout of payouts) {
  console.log(`fee=${quoteFee(payout)}`)
}
```

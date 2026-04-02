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

Your fee engine should work with different account types without a giant chain of account-type conditionals scattered across the codebase.

## Content

Polymorphism means different objects can be used through a shared contract while still doing their own specialized work. In TypeScript, this often shows up through shared methods on related classes or interfaces.

```ts
class SavingsAccount {
  monthlyFee() {
    return 5
  }
}

class BusinessAccount {
  monthlyFee() {
    return 25
  }
}
```

## Why It Matters

Polymorphism keeps branching localized and makes systems easier to extend when new account types appear.

## Questions

Q: What is the benefit of polymorphism?
A) Every type must use identical data
B) Different objects can be used through a shared shape
C) Loops are no longer needed
D) TypeScript stops compiling to JavaScript
Correct: B

## Challenge

Print monthly fees for two account objects that both expose the same method.

## Starter Code
```ts
class SavingsAccount {
  monthlyFee() {
    return 5
  }
}

class BusinessAccount {
  monthlyFee() {
    return 25
  }
}

const accounts = [new SavingsAccount(), new BusinessAccount()]

// TODO: print each monthly fee
```

## Expected Output
```text
5
25
```

## Hint

Loop over the array and call `monthlyFee()`.

## Solution
```ts
class SavingsAccount {
  monthlyFee() {
    return 5
  }
}

class BusinessAccount {
  monthlyFee() {
    return 25
  }
}

const accounts = [new SavingsAccount(), new BusinessAccount()]

for (const account of accounts) {
  console.log(account.monthlyFee())
}
```

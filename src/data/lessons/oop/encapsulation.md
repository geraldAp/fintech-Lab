---
id: "encapsulation"
moduleId: "oop"
title: "Encapsulation"
description: "Protect internal state so backend objects change in controlled ways."
order: 2
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/classes.html"
referenceLabel: "TypeScript docs: Classes"
---

## Banking Scenario

You do not want random parts of the codebase changing an account balance directly. Deposits and withdrawals should go through clear methods with rules.

## Content

Encapsulation means hiding internal state and exposing controlled behavior. TypeScript classes support visibility modifiers such as `private` and `public` to make that intent visible.

```ts
class Wallet {
  private balance = 0

  deposit(amount: number) {
    this.balance += amount
  }
}
```

## Why It Matters

When internal state is protected, business rules stay in one place instead of leaking across the codebase.

## Questions

Q: What is the main goal of encapsulation?
A) Make all state globally writable
B) Hide internal state behind controlled behavior
C) Remove methods from classes
D) Replace TypeScript with JSON
Correct: B

## Challenge

Use class methods to update and print a private balance.

## Starter Code
```ts
class Wallet {
  private balance = 0

  deposit(amount: number) {
    this.balance += amount
  }

  getBalance() {
    return this.balance
  }
}

const wallet = new Wallet()
wallet.deposit(300)

// TODO: print the balance
```

## Expected Output
```text
300
```

## Hint

Call `getBalance()`.

## Solution
```ts
class Wallet {
  private balance = 0

  deposit(amount: number) {
    this.balance += amount
  }

  getBalance() {
    return this.balance
  }
}

const wallet = new Wallet()
wallet.deposit(300)

console.log(wallet.getBalance())
```

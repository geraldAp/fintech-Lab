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

You do not want random parts of the codebase changing a wallet balance directly. Credits and debits should go through clear methods with rules.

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

For backend systems, this matters because business rules should live where the state changes. If any part of the codebase can mutate a wallet balance freely, auditability and correctness start to erode quickly.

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

Use class methods to enforce a debit rule and print the resulting balance.

## Starter Code
```ts
class Wallet {
  private balance = 500

  deposit(amount: number) {
    this.balance += amount
  }

  debit(amount: number) {
    if (amount <= this.balance) {
      this.balance -= amount
    }
  }

  getBalance() {
    return this.balance
  }
}

const wallet = new Wallet()
wallet.debit(200)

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
  private balance = 500

  deposit(amount: number) {
    this.balance += amount
  }

  debit(amount: number) {
    if (amount <= this.balance) {
      this.balance -= amount
    }
  }

  getBalance() {
    return this.balance
  }
}

const wallet = new Wallet()
wallet.debit(200)

console.log(wallet.getBalance())
```

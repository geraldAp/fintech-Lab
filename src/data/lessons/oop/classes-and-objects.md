---
id: "classes-and-objects"
moduleId: "oop"
title: "Classes and Objects"
description: "Represent backend domain concepts such as accounts and customers as reusable objects."
order: 1
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/classes.html"
referenceLabel: "TypeScript docs: Classes"
---

## Banking Scenario

Your backend needs a reusable way to represent a bank account. Every account should carry its own number, holder name, and current balance.

## Content

Classes let you define a blueprint for objects. Objects are the concrete instances created from that blueprint. In backend code, classes can model domain concepts or provide behavior-rich services.

```ts
class BankAccount {
  constructor(
    public id: string,
    public holder: string,
    public balance: number,
  ) {}
}
```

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

Create one account object and print its holder.

## Starter Code
```ts
class BankAccount {
  constructor(
    public id: string,
    public holder: string,
  ) {}
}

const account = new BankAccount("A-1", "Naa")

// TODO: print the holder
```

## Expected Output
```text
Naa
```

## Hint

Read `account.holder`.

## Solution
```ts
class BankAccount {
  constructor(
    public id: string,
    public holder: string,
  ) {}
}

const account = new BankAccount("A-1", "Naa")

console.log(account.holder)
```

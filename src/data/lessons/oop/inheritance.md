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

Savings and business accounts share core account behavior, but each also has special rules. You want to avoid duplicating the shared fields in every class.

## Content

Inheritance lets one class build on another. A subclass can reuse common behavior and add specialized behavior of its own.

```ts
class Account {
  constructor(public holder: string) {}
}

class SavingsAccount extends Account {
  constructor(holder: string, public rate: number) {
    super(holder)
  }
}
```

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

Create a savings account and print the inherited holder value.

## Starter Code
```ts
class Account {
  constructor(public holder: string) {}
}

class SavingsAccount extends Account {}

const savings = new SavingsAccount("Kofi")

// TODO: print the holder
```

## Expected Output
```text
Kofi
```

## Hint

The subclass instance has access to `holder`.

## Solution
```ts
class Account {
  constructor(public holder: string) {}
}

class SavingsAccount extends Account {}

const savings = new SavingsAccount("Kofi")

console.log(savings.holder)
```

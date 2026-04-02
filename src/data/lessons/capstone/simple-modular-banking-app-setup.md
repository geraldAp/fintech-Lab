---
id: "simple-modular-fintech-api-setup"
moduleId: "capstone"
title: "Simple Modular Fintech API Setup"
description: "Set up a basic modular project structure for a fintech and banking backend."
order: 1
referenceUrl: "https://docs.nestjs.com/modules"
referenceLabel: "Nest docs: Modules"
---

## Banking Scenario

Instead of a huge capstone, the goal here is a clean starter project for a fintech and banking API. The structure should be simple enough to understand quickly and modular enough to grow later.

## Content

This capstone focuses on setup, not depth. A sensible starting point is a root application module plus feature modules such as accounts, users, and transfers. Each module can own its controllers and providers, which keeps the codebase organized from the beginning.

## Why It Matters

Good initial structure reduces confusion later. A simple modular foundation makes it easier to grow the service responsibly.

## Questions

Q: What is the goal of this capstone?
A) Create a simple modular backend setup
B) Build the full double-entry ledger engine
C) Replace all previous modules
D) Avoid framework structure
Correct: A

## Challenge

Print a simple module layout for the starter project.

## Starter Code
```ts
const modules = ["AppModule", "UsersModule", "AccountsModule", "TransfersModule"]

// TODO: print each module
```

## Expected Output
```text
AppModule
UsersModule
AccountsModule
TransfersModule
```

## Hint

Use a loop.

## Solution
```ts
const modules = ["AppModule", "UsersModule", "AccountsModule", "TransfersModule"]

for (const moduleName of modules) {
  console.log(moduleName)
}
```

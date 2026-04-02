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

Your first task is not a full API. It is a tiny script that formats a customer balance report correctly. This is how most backend onboarding starts: small, controlled programs that prove the environment and syntax are working.

## Content

A first TypeScript program should do one simple thing well. In backend work, that often means reading a value, transforming it, and printing an output you can verify.

Starting small matters because it separates syntax issues from architectural ones. Before building controllers or services, you want confidence that the language itself feels natural.

```ts
const customer = "Ama"
const balance = 1250

console.log(`${customer}: ${balance}`)
```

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

Print a simple statement line for a customer name and balance.

## Starter Code
```ts
const customer = "Kojo"
const balance = 4800

// TODO: print "Kojo balance=4800"
```

## Expected Output
```text
Kojo balance=4800
```

## Hint

Use a template literal.

## Solution
```ts
const customer = "Kojo"
const balance = 4800

console.log(`${customer} balance=${balance}`)
```

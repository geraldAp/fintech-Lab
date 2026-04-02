---
id: "how-typescript-works"
moduleId: "typescript-platform"
title: "How TypeScript Works"
description: "Understand what TypeScript adds to JavaScript and what happens before your code runs."
order: 1
referenceUrl: "https://www.typescriptlang.org/docs/handbook/intro.html"
referenceLabel: "TypeScript docs: Handbook intro"
---

## Banking Scenario

Your team is building a backend for account balances, transfers, and transaction reporting. Small type mistakes like treating a string account ID as a number can ripple into real bugs. TypeScript helps the team catch many of those mistakes before code ships.

## Content

TypeScript is a superset of JavaScript that adds static type checking. You write `.ts` files, the TypeScript compiler checks them, and the emitted output is JavaScript that runs on Node.js.

That means TypeScript does not replace JavaScript at runtime. Instead, it improves the development loop. In backend work, that translates into safer DTOs, clearer contracts between services, and fewer surprises when values move through your application.

```ts
type AccountId = string

function formatAccount(id: AccountId) {
  return `acct:${id}`
}
```

## Why It Matters

Backend systems move lots of data across boundaries. TypeScript gives you a way to describe that data up front, which reduces bugs caused by wrong assumptions.

## Questions

Q: What does TypeScript run as in production?
A) JVM bytecode
B) Native binaries only
C) JavaScript
D) YAML
Correct: C

## Challenge

Print the three stages of the TypeScript workflow.

## Starter Code
```ts
const stages = ["write .ts", "typecheck", "run JavaScript"]

// TODO: print each stage
```

## Expected Output
```text
write .ts
typecheck
run JavaScript
```

## Hint

Use a `for...of` loop.

## Solution
```ts
const stages = ["write .ts", "typecheck", "run JavaScript"]

for (const stage of stages) {
  console.log(stage)
}
```

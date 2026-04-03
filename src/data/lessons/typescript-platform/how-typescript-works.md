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

Your team is building a backend for payments, transfers, and transaction reporting. Small type mistakes like treating a payment reference as a number can ripple into real bugs. TypeScript helps the team catch many of those mistakes before code ships.

## Content

TypeScript is a superset of JavaScript that adds static type checking. You write `.ts` files, the TypeScript compiler checks them, and the emitted output is JavaScript that runs on Node.js.

That means TypeScript does not replace JavaScript at runtime. Instead, it improves the development loop. In backend work, that translates into safer DTOs, clearer contracts between services, and fewer surprises when values move through your application.

The official handbook describes TypeScript as a static typechecker for JavaScript programs. That is the key mental model to keep. It runs before your code runs, and it helps catch type errors before they show up in production behavior.

```ts
type PaymentReference = string

function formatPaymentReference(id: PaymentReference) {
  return `pay:${id}`
}
```

If a backend function expects a string payment reference and another part of the system passes a number, TypeScript can flag that mismatch before a request ever reaches production. That does not remove the need for runtime validation, but it reduces an entire class of developer mistakes early.

The useful workflow to remember is:

1. write TypeScript that describes your values clearly
2. let the compiler typecheck the code
3. run the resulting JavaScript on Node.js

## Why It Matters

Backend systems move lots of data across boundaries. TypeScript gives you a way to describe that data up front, which reduces bugs caused by wrong assumptions.

## Questions

Q: What does TypeScript run as in production?
A) JVM bytecode
B) Native binaries only
C) JavaScript
D) YAML
Correct: C

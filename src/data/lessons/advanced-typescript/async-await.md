---
id: "async-await"
moduleId: "advanced-typescript"
title: "Async/Await"
description: "Handle asynchronous backend work like database calls and external services."
order: 3
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/functions.html"
referenceLabel: "TypeScript docs: Functions"
---

## Banking Scenario

Your service must fetch account details and then create an audit record. Both operations are asynchronous, and the code should still read clearly.

## Content

`async` and `await` help structure asynchronous JavaScript and TypeScript code so it reads more like sequential logic. In backend systems, this is everywhere: database calls, HTTP integrations, queues, and file work.

```ts
async function loadBalance() {
  return 1200
}
```

## Why It Matters

Backend applications spend a lot of time waiting on I/O. Async code is part of everyday service development.

## Questions

Q: What does `await` do?
A) Pauses inside an async function until a promise resolves
B) Replaces TypeScript with SQL
C) Disables logging
D) Creates a class automatically
Correct: A

## Challenge

Await a balance function and print the result.

## Starter Code
```ts
async function loadBalance() {
  return 1200
}

async function main() {
  // TODO: await the balance and print it
}

main()
```

## Expected Output
```text
1200
```

## Hint

Store the awaited value in a variable first.

## Solution
```ts
async function loadBalance() {
  return 1200
}

async function main() {
  const balance = await loadBalance()
  console.log(balance)
}

main()
```

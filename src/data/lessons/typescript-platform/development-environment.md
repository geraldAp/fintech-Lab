---
id: "development-environment"
moduleId: "typescript-platform"
title: "Development Environment"
description: "Set up a backend-friendly TypeScript workspace with Node, a package manager, and the compiler."
order: 2
referenceUrl: "https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html"
referenceLabel: "TypeScript docs: In 5 minutes"
---

## Banking Scenario

You have joined the backend team on a digital bank. Before touching business logic, you need a local environment that can install packages, run scripts, and compile TypeScript consistently with the rest of the team.

## Content

A typical TypeScript backend environment includes Node.js, a package manager, and the TypeScript compiler. Most projects also define scripts in `package.json` so the team runs the same commands for development, typechecking, testing, and builds.

Consistency matters more than novelty here. The safer setup is the one every engineer on the team can reproduce without guessing.

```ts
const tools = ["Node.js", "package manager", "TypeScript compiler", "editor"]
```

## Why It Matters

Environment drift causes wasted time. If one developer compiles differently from everyone else, bugs and build failures become much harder to reason about.

## Questions

Q: What is the most important outcome of a shared local setup?
A) Everyone uses a different command set
B) Reproducible development and build behavior
C) No one needs TypeScript
D) The server no longer needs Node.js
Correct: B

## Challenge

Print the local setup checklist with step numbers.

## Starter Code
```ts
const checklist = [
  "install Node.js",
  "install project dependencies",
  "run the typechecker",
]

// TODO: print 1. step format
```

## Expected Output
```text
1. install Node.js
2. install project dependencies
3. run the typechecker
```

## Hint

Use `entries()`.

## Solution
```ts
const checklist = [
  "install Node.js",
  "install project dependencies",
  "run the typechecker",
]

for (const [index, step] of checklist.entries()) {
  console.log(`${index + 1}. ${step}`)
}
```

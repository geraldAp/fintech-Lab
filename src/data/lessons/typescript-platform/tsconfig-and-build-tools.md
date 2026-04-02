---
id: "tsconfig-and-build-tools"
moduleId: "typescript-platform"
title: "TSConfig and Build Tools"
description: "Control compilation rules so the backend codebase stays strict and predictable."
order: 4
referenceUrl: "https://www.typescriptlang.org/tsconfig/"
referenceLabel: "TypeScript docs: TSConfig reference"
---

## Banking Scenario

Your backend team wants strict typechecking on every pull request. If one developer allows loose checks while another uses strict settings, bugs slip through review and only appear in integration.

## Content

`tsconfig.json` is the project contract for the TypeScript compiler. It tells TypeScript which files belong to the project and how strict the compiler should be.

On backend teams, options like `strict` matter because they force clearer assumptions about nullable values, function parameters, and return shapes. Build tools then use that configuration to keep local and CI behavior aligned.

```ts
const compilerOptions = {
  strict: true,
  noEmit: true,
}
```

## Why It Matters

Strict compiler settings turn uncertain code into explicit decisions. That lowers the chance of runtime mistakes in data-heavy backend flows.

## Questions

Q: What is the role of `tsconfig.json`?
A) It stores database records
B) It defines TypeScript project settings
C) It replaces package.json
D) It runs the HTTP server
Correct: B

## Challenge

Print two important TypeScript compiler options and their values.

## Starter Code
```ts
const options = {
  strict: true,
  noEmit: true,
}

// TODO: print key=value
```

## Expected Output
```text
strict=true
noEmit=true
```

## Hint

Use `Object.entries`.

## Solution
```ts
const options = {
  strict: true,
  noEmit: true,
}

for (const [key, value] of Object.entries(options)) {
  console.log(`${key}=${value}`)
}
```

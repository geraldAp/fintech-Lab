---
id: "modules-and-imports"
moduleId: "advanced-typescript"
title: "Modules and Imports"
description: "Split backend code into focused files with explicit dependencies."
order: 4
referenceUrl: "https://www.typescriptlang.org/docs/handbook/2/modules.html"
referenceLabel: "TypeScript docs: Modules"
---

## Banking Scenario

Your codebase now has separate files for accounts, transfers, validation, and reporting. The team needs predictable imports so responsibilities stay separated.

## Content

Modules let you organize code into files with explicit exports and imports. That makes dependencies visible and keeps backend projects easier to navigate as they grow.

```ts
export const bankName = "TypeScript Bank"
```

## Why It Matters

Large backend systems need clean boundaries. Modules help teams understand where behavior lives and what each part of the system depends on.

## Questions

Q: What is the purpose of an `import`?
A) Pull in values exported from another module
B) Start the HTTP server
C) Replace a class constructor
D) Remove typechecking
Correct: A

## Challenge

Simulate a tiny export/import flow by printing exported service names from an array.

## Starter Code
```ts
const exportsList = ["AccountsService", "TransfersService"]

// TODO: print each export name
```

## Expected Output
```text
AccountsService
TransfersService
```

## Hint

Use a loop.

## Solution
```ts
const exportsList = ["AccountsService", "TransfersService"]

for (const item of exportsList) {
  console.log(item)
}
```

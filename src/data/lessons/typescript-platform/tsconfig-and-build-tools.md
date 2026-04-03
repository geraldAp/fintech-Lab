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

Two settings that come up early on backend teams are:

- `strict`: turns on a stricter family of type checks so loose assumptions are surfaced earlier
- `noEmit`: tells TypeScript not to write JavaScript output files, which is useful when you want CI or a local check to typecheck only

That second setting is especially common in workflows where another tool handles builds, while TypeScript is still responsible for type safety and editor feedback.

```ts
const compilerOptions = {
  strict: true,
  noEmit: true,
}
```

The most realistic early task here is not printing config values. It is learning to read a project's `tsconfig.json` and understand what the team is enforcing. When a pull request fails because of a strict compiler rule, engineers need to know whether the issue comes from the code or from the project configuration.

In practice, useful questions include:

1. is this project checking types strictly?
2. is TypeScript emitting JavaScript here, or only checking types?
3. are local commands and CI using the same configuration?

## Why It Matters

Strict compiler settings turn uncertain code into explicit decisions. That lowers the chance of runtime mistakes in data-heavy backend flows.

## Questions

Q: What is the role of `tsconfig.json`?
A) It stores database records
B) It defines TypeScript project settings
C) It replaces package.json
D) It runs the HTTP server
Correct: B

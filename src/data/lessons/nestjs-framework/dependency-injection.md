---
id: "dependency-injection"
moduleId: "nestjs-framework"
title: "Dependency Injection"
description: "Understand how Nest resolves classes through providers instead of manual construction."
order: 1
referenceUrl: "https://docs.nestjs.com/providers"
referenceLabel: "Nest docs: Providers"
---

## Banking Scenario

A fintech payments service needs an `AccountsService`, an `AuditService`, and a `TransfersService`. If every class manually creates its dependencies, the codebase becomes tightly coupled and hard to test.

## Content

Dependency injection is one of Nest's core ideas. Instead of constructing dependencies directly inside a class, you declare what the class needs and let the framework resolve it through providers.

This keeps fintech and banking backend code more modular. It also makes testing easier because the same dependency slot can receive a mock instead of the real implementation.

### The Tight Coupling Problem

If a service manually creates its own collaborators, it becomes harder to swap implementations, harder to test, and harder to evolve:

```ts
class AccountsRepository {
  findById(id: string) {
    return { id, holder: "Ama" }
  }
}

class TransfersService {
  private readonly accountsRepository = new AccountsRepository()

  getAccount(id: string) {
    return this.accountsRepository.findById(id)
  }
}
```

The service now controls its own dependency. That is exactly what dependency injection is trying to avoid.

### How Nest Frames It

In Nest, you usually mark reusable classes with `@Injectable()` and let the framework resolve them for constructor parameters:

```ts
import { Injectable } from "@nestjs/common"

@Injectable()
class AccountsService {
  findById(id: string) {
    return { id, holder: "Ama" }
  }
}

@Injectable()
class TransfersService {
  constructor(private readonly accountsService: AccountsService) {}

  lookupAccount(id: string) {
    return this.accountsService.findById(id)
  }
}
```

### Why Constructor Injection Is So Useful

Constructor injection makes dependencies visible at the class boundary. When you read the constructor, you immediately know what the service needs in order to work.

```ts
class TransfersService {
  constructor(private readonly accountsService: AccountsService) {}
}
```

Official reference: [Nest providers](https://docs.nestjs.com/providers).

## Why It Matters

Dependency injection gives large backend systems room to evolve. It reduces coupling, improves testability, and helps teams keep business rules in focused services.

## Questions

Q: What is the main benefit of dependency injection?
A) It makes dependencies explicit and easier to swap
B) It removes the need for classes
C) It bypasses TypeScript
D) It starts the server automatically
Correct: A

## Challenge

Print the dependencies a transfer service needs.

## Starter Code
```ts
const dependencies = ["AccountsService", "AuditService", "LedgerService"]

// TODO: print each dependency
```

## Expected Output
```text
AccountsService
AuditService
LedgerService
```

## Hint

Use a loop.

## Solution
```ts
const dependencies = ["AccountsService", "AuditService", "LedgerService"]

for (const dependency of dependencies) {
  console.log(dependency)
}
```

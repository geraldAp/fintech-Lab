---
id: "interfaces-and-abstract-contracts"
moduleId: "oop"
title: "Interfaces and Abstract Contracts"
description: "Define common backend behavior without forcing every implementation to look identical internally."
order: 5
referenceUrl: "https://www.typescriptlang.org/docs/handbook/interfaces.html"
referenceLabel: "TypeScript docs: Interfaces"
---

## Banking Scenario

The backend has multiple notification channels: email, SMS, and audit logging. Each one should expose the same send behavior even though the implementation details are different.

## Content

Interfaces define the shape a value must satisfy. They are useful when you want multiple implementations to share a common contract.

```ts
interface Notifier {
  send(message: string): string
}
```

## Why It Matters

Interfaces make it easier to swap implementations in tests and production without rewriting the calling code.

## Questions

Q: What does an interface primarily describe?
A) A database transaction
B) The shape of a value or contract
C) A package registry
D) A Docker layer
Correct: B

## Challenge

Implement a notifier and print its result.

## Starter Code
```ts
interface Notifier {
  send(message: string): string
}

class AuditNotifier implements Notifier {
  send(message: string) {
    return `audit:${message}`
  }
}

const notifier = new AuditNotifier()

// TODO: print send("transfer-approved")
```

## Expected Output
```text
audit:transfer-approved
```

## Hint

Call the method and log the returned string.

## Solution
```ts
interface Notifier {
  send(message: string): string
}

class AuditNotifier implements Notifier {
  send(message: string) {
    return `audit:${message}`
  }
}

const notifier = new AuditNotifier()

console.log(notifier.send("transfer-approved"))
```

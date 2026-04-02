---
id: "mocking-dependencies"
moduleId: "testing"
title: "Mocking Dependencies"
description: "Isolate backend logic by replacing slow or external collaborators with controlled doubles."
order: 2
referenceUrl: "https://jestjs.io/docs/mock-function-api"
referenceLabel: "Jest docs: Mock functions"
---

## Banking Scenario

Your transfer service depends on a notification client and an audit logger. When you test transfer approval logic, you do not want to send real emails or hit external services.

## Content

Mocking means replacing a real dependency with a controlled stand-in. The value is isolation: you can focus on your business rule without waiting on or depending on external systems.

### Why Mocking Matters

If a transfer service depends on a notifier, an audit logger, and a repository, a unit test should not need real infrastructure for all of them. The test should focus on the rule we care about.

### Jest Mock Example

```ts
type Notifier = {
  send(message: string): void
}

class FeeService {
  constructor(private readonly notifier: Notifier) {}

  applyMonthlyFee(balance: number) {
    const nextBalance = balance - 5
    this.notifier.send("monthly-fee-applied")
    return nextBalance
  }
}

describe("FeeService", () => {
  it("sends a notification when the fee is applied", () => {
    const notifier = { send: jest.fn() }
    const service = new FeeService(notifier)

    const result = service.applyMonthlyFee(100)

    expect(result).toBe(95)
    expect(notifier.send).toHaveBeenCalledWith("monthly-fee-applied")
  })
})
```

### What to Mock Carefully

Good candidates for mocks include:

- email or SMS clients
- repositories
- audit sinks
- third-party APIs

Bad candidates for heavy mocking are the tiny pure functions that are already easy to test directly.

```ts
const notifier = {
  send: (message: string) => `mock:${message}`,
}
```

## Why It Matters

Good mocking keeps tests fast and focused. It also makes failure cases easier to exercise, which is especially useful in backend systems that integrate with external services.

## Questions

Q: Why do teams mock dependencies in tests?
A) To isolate the unit under test
B) To remove all interfaces
C) To disable TypeScript
D) To avoid return values
Correct: A

## Challenge

Call a mock notifier and print its result.

## Starter Code
```ts
const notifier = {
  send: (message: string) => `mock:${message}`,
}

// TODO: print notifier.send("approved")
```

## Expected Output
```text
mock:approved
```

## Hint

Call the function directly.

## Solution
```ts
const notifier = {
  send: (message: string) => `mock:${message}`,
}

console.log(notifier.send("approved"))
```

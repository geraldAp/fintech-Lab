---
id: "testing-nest-applications"
moduleId: "nestjs-apps"
title: "Testing Nest Applications"
description: "Apply the testing mindset to actual framework modules, controllers, and providers."
order: 6
referenceUrl: "https://docs.nestjs.com/fundamentals/testing"
referenceLabel: "Nest docs: Testing"
---

## Banking Scenario

Your fintech API now has enough moving parts that language-level tests are no longer enough. The team needs confidence in controllers, providers, and framework wiring.

## Content

Nest testing uses the same dependency-injection model as the application itself. That makes it easier to create testing modules, swap in mocks, and exercise controllers and services together when needed.

### Provider Test Example

```ts
describe("AccountsService", () => {
  it("returns an account summary", async () => {
    const accountsRepository = {
      findById: jest.fn().mockResolvedValue({
        id: "ACC-1",
        holder: "Ama",
      }),
    }

    const service = new AccountsService(accountsRepository as never)

    await expect(service.getAccount("ACC-1")).resolves.toEqual({
      id: "ACC-1",
      holder: "Ama",
    })
  })
})
```

### Framework-Aware Testing Mindset

- unit test providers for business rules
- test controllers for API behavior
- use mocks for infrastructure-heavy collaborators

## Why It Matters

Framework-aware tests help catch wiring issues that plain TypeScript unit tests cannot see.

## Questions

Q: What makes Nest tests especially useful?
A) They can reuse the application's DI structure
B) They remove the need for mocks
C) They replace the compiler
D) They avoid all configuration
Correct: A

## Challenge

Print the result of two test cases.

## Starter Code
```ts
const testCases = [
  { name: "accounts controller", passed: true },
  { name: "transfers service", passed: false },
]

// TODO: print "<name>: pass/fail"
```

## Expected Output
```text
accounts controller: pass
transfers service: fail
```

## Hint

Turn the boolean into text first.

## Solution
```ts
const testCases = [
  { name: "accounts controller", passed: true },
  { name: "transfers service", passed: false },
]

for (const testCase of testCases) {
  console.log(`${testCase.name}: ${testCase.passed ? "pass" : "fail"}`)
}
```

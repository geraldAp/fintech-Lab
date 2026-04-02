---
id: "validation-and-error-handling"
moduleId: "nestjs-apps"
title: "Validation and Error Handling"
description: "Reject malformed requests early and shape consistent failure responses."
order: 3
referenceUrl: "https://docs.nestjs.com/techniques/validation"
referenceLabel: "Nest docs: Validation"
---

## Banking Scenario

Clients sometimes send negative transfer amounts, missing account IDs, or unknown fields. The API should reject bad input clearly before it reaches business logic.

## Content

Nest validation usually centers on DTOs and `ValidationPipe`. For failures beyond simple validation, exception filters and structured error handling keep responses more predictable for API consumers.

### DTO Validation Example

```ts
class CreateTransferDto {
  amount!: number
  fromAccountId!: string
  toAccountId!: string
}

app.useGlobalPipes(new ValidationPipe({
  whitelist: true,
  transform: true,
}))
```

### Error Handling Shape

A healthy API should respond consistently when something goes wrong. Teams often centralize that behavior so every controller does not invent its own error response format.

```ts
throw new BadRequestException("Transfer amount must be positive")
```

## Why It Matters

Validation and consistent error handling are part of correctness. They reduce client confusion and protect deeper layers of the service.

## Questions

Q: What should happen to malformed request data?
A) It should be rejected before it reaches core business logic
B) It should always be saved first
C) It should bypass DTOs
D) It should skip the framework entirely
Correct: A

## Challenge

Print only valid positive amounts.

## Starter Code
```ts
const amounts = [300, -5, 80]

// TODO: print only valid amounts
```

## Expected Output
```text
300
80
```

## Hint

Skip values less than or equal to zero.

## Solution
```ts
const amounts = [300, -5, 80]

for (const amount of amounts) {
  if (amount > 0) {
    console.log(amount)
  }
}
```

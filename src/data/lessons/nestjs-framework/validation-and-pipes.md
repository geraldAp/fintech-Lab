---
id: "validation-and-pipes"
moduleId: "nestjs-framework"
title: "Validation and Pipes"
description: "Reject bad input early before it contaminates backend business logic."
order: 4
referenceUrl: "https://docs.nestjs.com/techniques/validation"
referenceLabel: "Nest docs: Validation"
---

## Banking Scenario

Transfer requests arrive from several clients. Some send missing fields, some send the wrong types, and some include extra properties the service should ignore.

## Content

Nest pipes, especially `ValidationPipe`, help validate and transform incoming request data before it reaches your handlers. This keeps controller code cleaner and makes failure behavior more consistent.

### A Typical ValidationPipe Setup

```ts
import { ValidationPipe } from "@nestjs/common"
import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  )

  await app.listen(3000)
}
```

This setup does three helpful things:

- `whitelist: true` strips properties that are not part of the DTO
- `forbidNonWhitelisted: true` rejects requests with unexpected fields
- `transform: true` allows payloads to be converted into DTO instances

### DTO Validation Example

```ts
import { IsInt, IsPositive, IsString, Length } from "class-validator"

export class CreateTransferDto {
  @IsString()
  @Length(10, 34)
  sourceAccountId!: string

  @IsString()
  @Length(10, 34)
  destinationAccountId!: string

  @IsInt()
  @IsPositive()
  amountMinor!: number
}
```

With a DTO like this, Nest can reject malformed transfer requests before the service tries to post ledger entries or send downstream events.

## Why It Matters

Validation is one of the first layers of protection in a financial backend. It prevents malformed requests from reaching deeper business logic.

## Questions

Q: What does `ValidationPipe` primarily help with?
A) Validating and transforming request data
B) Starting Docker containers
C) Replacing controllers
D) Removing TypeScript types
Correct: A

## Challenge

Print only the valid positive transfer amounts.

## Starter Code
```ts
const amounts = [120, -10, 450]

// TODO: print only positive amounts
```

## Expected Output
```text
120
450
```

## Hint

Skip values that are less than or equal to zero.

## Solution
```ts
const amounts = [120, -10, 450]

for (const amount of amounts) {
  if (amount > 0) {
    console.log(amount)
  }
}
```

---
id: "layered-architecture-and-dtos"
moduleId: "nestjs-framework"
title: "Layered Architecture and DTOs"
description: "Separate controllers, services, and data contracts so the app stays readable as it grows."
order: 5
referenceUrl: "https://docs.nestjs.com/techniques/validation"
referenceLabel: "Nest docs: Validation"
---

## Banking Scenario

An account-creation endpoint must validate inbound data, call a service, and return a safe response shape without exposing internal implementation details.

## Content

A layered structure keeps concerns separated. Controllers translate HTTP input and output, services own business rules, repositories or clients handle persistence or integration, and DTOs define the request and response contracts.

This is especially valuable in fintech and banking systems where APIs must remain stable even while internal models evolve.

### A Clean Layer Split

```ts
import { Body, Controller, Post } from "@nestjs/common"
import { IsIn, IsString, Length } from "class-validator"

export class CreateAccountDto {
  @IsString()
  @Length(2, 80)
  holderName!: string

  @IsString()
  @IsIn(["GHS", "USD", "EUR"])
  currency!: string
}

@Controller("accounts")
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Post()
  create(@Body() dto: CreateAccountDto) {
    return this.accountsService.create(dto)
  }
}

export class AccountsService {
  create(dto: CreateAccountDto) {
    return {
      id: "ACC-101",
      holderName: dto.holderName,
      currency: dto.currency,
      status: "pending-review",
    }
  }
}
```

### DTOs in Real Nest Applications

In Nest, DTOs are often classes instead of plain TypeScript types because the framework can attach decorators for validation and transformation. That is where packages like `class-validator` become useful.

A common setup is:

1. define a DTO class for the request body
2. add decorators like `@IsString()`, `@IsEmail()`, `@IsNumber()`, or `@Length()`
3. turn on `ValidationPipe`
4. let the controller receive only validated input

This means your controller can stay thin while bad requests fail before they reach the service layer.

### Create DTOs and Update DTOs

Another very common Nest pattern is to create a strict DTO for creation and then derive an update DTO from it:

```ts
import { PartialType } from "@nestjs/mapped-types"

export class CreateCustomerDto {
  @IsString()
  fullName!: string

  @IsString()
  email!: string
}

export class UpdateCustomerDto extends PartialType(CreateCustomerDto) {}
```

`PartialType()` makes each property optional for update flows, which is usually what a `PATCH` endpoint wants.

### DTOs Are Not Your Database Entities

It is worth teaching this explicitly: a DTO is the contract at the API boundary, not the same thing as your persistence model. A database entity may contain internal fields like audit timestamps, status flags, or risk metadata that should not be accepted directly from the client.

Keeping DTOs separate helps with:

- safer validation
- cleaner API contracts
- easier documentation
- less accidental exposure of internal fields

## Why It Matters

Layered architecture reduces churn and makes it easier for teams to change one part of the system without rewriting everything else.

## Questions

Q: In a typical Nest app, why are DTOs often defined as classes instead of plain types?
A) Because decorators can attach validation and transformation metadata
B) Storing logs forever
C) Replacing controllers
D) Starting NestFactory
Correct: A

## Challenge

Print a DTO field list for a create-account request.

## Starter Code
```ts
const dtoFields = ["holderName", "accountType", "currency"]

// TODO: print each field
```

## Expected Output
```text
holderName
accountType
currency
```

## Hint

Loop over the array.

## Solution
```ts
const dtoFields = ["holderName", "accountType", "currency"]

for (const field of dtoFields) {
  console.log(field)
}
```

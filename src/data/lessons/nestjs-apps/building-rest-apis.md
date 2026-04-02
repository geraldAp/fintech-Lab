---
id: "building-rest-apis"
moduleId: "nestjs-apps"
title: "Building REST APIs"
description: "Use controllers and route decorators to expose practical backend endpoints."
order: 2
referenceUrl: "https://docs.nestjs.com/controllers"
referenceLabel: "Nest docs: Controllers"
---

## Banking Scenario

A mobile app needs endpoints for listing accounts, opening new ones, and checking transfer history. The API must be predictable for frontend and partner teams.

## Content

Nest exposes REST APIs through controller classes and route decorators such as `@Get()` and `@Post()`. That keeps endpoints explicit and close to the handlers responsible for them.

### Example Account API

```ts
@Controller("accounts")
class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Get()
  list() {
    return this.accountsService.listAccounts()
  }

  @Post()
  create(@Body() dto: CreateAccountDto) {
    return this.accountsService.create(dto)
  }
}
```

### What to Keep Out of Controllers

Controllers should not become giant files full of core business rules. Their job is to:

- receive the request
- delegate to the right service
- return the result

## Why It Matters

Most fintech product work eventually becomes an API surface. Good routing structure makes those contracts easier to reason about and document.

## Questions

Q: What decorator would you commonly use for an HTTP POST endpoint?
A) `@Post()`
B) `@Pipe()`
C) `@Module()`
D) `@Injectable()`
Correct: A

## Challenge

Print a small route table for `/accounts`.

## Starter Code
```ts
const routes = ["GET /accounts", "POST /accounts", "GET /accounts/:id"]

// TODO: print each route
```

## Expected Output
```text
GET /accounts
POST /accounts
GET /accounts/:id
```

## Hint

Loop over the array.

## Solution
```ts
const routes = ["GET /accounts", "POST /accounts", "GET /accounts/:id"]

for (const route of routes) {
  console.log(route)
}
```

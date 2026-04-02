---
id: "controllers-and-routing"
moduleId: "nestjs-framework"
title: "Controllers and Routing"
description: "Map HTTP requests to backend handlers without mixing transport details into every service."
order: 3
referenceUrl: "https://docs.nestjs.com/controllers"
referenceLabel: "Nest docs: Controllers"
---

## Banking Scenario

Clients need endpoints for creating accounts, reading balances, and viewing transfer history. Those routes should be clear and predictable.

## Content

Nest controllers define how incoming HTTP requests map to methods. They sit at the edge of the application, keeping route concerns close to the request while leaving business logic in providers.

### Controller Example

```ts
@Controller("accounts")
class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Get()
  list() {
    return this.accountsService.listAccounts()
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.accountsService.findById(id)
  }
}
```

### Routing Concepts to Notice

- the controller prefix groups related endpoints
- method decorators map HTTP verbs
- route parameters can be extracted and passed into services

## Why It Matters

Controllers help keep the app boundary clean. That makes APIs easier to document, test, and secure.

## Questions

Q: What is the main job of a Nest controller?
A) Handle incoming requests
B) Replace the compiler
C) Store all data permanently
D) Remove providers
Correct: A

## Challenge

Print three HTTP routes for an accounts controller.

## Starter Code
```ts
const prefix = "/accounts"
const routes = ["GET", "POST", "GET /:id"]

// TODO: print complete route lines
```

## Expected Output
```text
GET /accounts
POST /accounts
GET /accounts/:id
```

## Hint

Treat the plain verbs as the controller root path.

## Solution
```ts
const prefix = "/accounts"
const routes = ["GET", "POST", "GET /:id"]

for (const route of routes) {
  if (route.includes(" ")) {
    const [method, suffix] = route.split(" ")
    console.log(`${method} ${prefix}${suffix}`)
  } else {
    console.log(`${route} ${prefix}`)
  }
}
```

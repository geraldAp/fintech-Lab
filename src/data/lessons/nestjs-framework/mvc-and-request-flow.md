---
id: "nest-mvc-and-request-flow"
moduleId: "nestjs-framework"
title: "MVC Pattern and Request Flow"
description: "Understand the controller-service-model style Nest uses and how a request moves through the framework."
order: 4
referenceUrl: "https://docs.nestjs.com/controllers"
referenceLabel: "Nest docs: Controllers"
---

## Banking Scenario

Your fintech API receives a request to fetch an account balance. The team needs to know which layer handles the HTTP request, where business rules belong, and how the response gets back to the client.

## Content

Nest uses a controller-driven web architecture that feels very close to MVC-style server frameworks. Controllers receive HTTP requests, providers and services hold business logic, and data objects or entities represent the underlying application state.

A request typically enters the framework, passes through middleware and guards, reaches a controller, delegates to a provider, and then returns a response. That separation keeps transport concerns from swallowing the whole application.

### Thinking About MVC in Nest

Nest is not a classic server-rendered MVC framework in the old sense, but the pattern is still useful:

- controllers handle incoming requests
- services/providers hold business logic
- DTOs and entities represent data moving through the app

### Request Flow Example

```ts
@Controller("accounts")
class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Get(":id")
  getAccount(@Param("id") id: string) {
    return this.accountsService.findById(id)
  }
}
```

In a typical request:

1. the request enters the app
2. middleware may attach request metadata
3. guards decide access
4. pipes validate or transform input
5. the controller method runs
6. the service executes business logic
7. the response is returned

## Why It Matters

If a team does not understand the request flow, logic ends up scattered across controllers, middleware, and helper functions in inconsistent ways.

## Questions

Q: In a Nest application, where should HTTP request handling usually start?
A) Controller
B) README
C) Database only
D) Package manager
Correct: A

## Challenge

Print the request flow for a balance lookup.

## Starter Code
```ts
const flow = ["middleware", "guard", "controller", "service", "response"]

// TODO: print each step
```

## Expected Output
```text
middleware
guard
controller
service
response
```

## Hint

Use `for...of`.

## Solution
```ts
const flow = ["middleware", "guard", "controller", "service", "response"]

for (const step of flow) {
  console.log(step)
}
```

---
id: "nest-project-anatomy"
moduleId: "nestjs-framework"
title: "Nest Project Anatomy"
description: "Map the default Nest starter files to clear framework responsibilities."
order: 3
referenceUrl: "https://docs.nestjs.com/first-steps"
referenceLabel: "Nest docs: First steps"
---

## Banking Scenario

Before the team builds accounts, transfers, and payout flows, everyone needs a shared understanding of the default Nest starter structure.

## Content

The default Nest starter begins with `main.ts`, `app.module.ts`, `app.controller.ts`, and `app.service.ts`. Those files establish the bootstrap entry point, the root module, request handling, and reusable logic.

That default shape gives fintech and banking teams a predictable place to put new features as the service grows into modules like accounts, customers, and risk checks.

### A Typical Starter Layout

```ts
src/
  main.ts
  app.module.ts
  app.controller.ts
  app.service.ts
```

### What Each File Usually Does

```ts
// main.ts
async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  await app.listen(3000)
}
```

```ts
// app.module.ts
@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

As the project grows, that root shape usually expands into feature folders like `accounts`, `users`, and `transfers`.

## Why It Matters

Project anatomy is the baseline mental model the rest of the framework builds on. Clear structure makes onboarding and code review much easier.

## Questions

Q: Which file bootstraps the Nest application?
A) `main.ts`
B) `app.service.ts`
C) `app.controller.ts`
D) `README.md`
Correct: A

## Challenge

Print the role of each starter file.

## Starter Code
```ts
const files = {
  "main.ts": "bootstraps the app",
  "app.module.ts": "wires the root module",
  "app.controller.ts": "handles requests",
}

// TODO: print file -> role
```

## Expected Output
```text
main.ts -> bootstraps the app
app.module.ts -> wires the root module
app.controller.ts -> handles requests
```

## Hint

Loop over the object entries.

## Solution
```ts
const files = {
  "main.ts": "bootstraps the app",
  "app.module.ts": "wires the root module",
  "app.controller.ts": "handles requests",
}

for (const [file, role] of Object.entries(files)) {
  console.log(`${file} -> ${role}`)
}
```

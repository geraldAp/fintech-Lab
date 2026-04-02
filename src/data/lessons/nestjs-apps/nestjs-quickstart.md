---
id: "nestjs-quickstart"
moduleId: "nestjs-apps"
title: "NestJS Quickstart on Express"
description: "Start the application using Nest's default Express platform."
order: 1
referenceUrl: "https://docs.nestjs.com/first-steps"
referenceLabel: "Nest docs: First steps"
---

## Banking Scenario

The team is ready to move from language exercises into an actual fintech backend application. The first step is bootstrapping a Nest app using the default Express adapter.

## Content

Nest uses Express by default. A standard quickstart application creates the app with `NestFactory.create(AppModule)` and then starts listening on a port. That gives the team a concrete framework shell for future features.

### Minimal Bootstrap

```ts
import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.setGlobalPrefix("api")
  await app.listen(3000)
}

bootstrap()
```

### What This Gives You

- an application container
- an HTTP server using Express
- a root module as the composition point
- a clear bootstrap file for cross-cutting setup

## Why It Matters

This is where backend TypeScript turns into a framework-backed service. Keeping the platform explicit avoids confusion later.

## Questions

Q: Which HTTP adapter does Nest use by default?
A) Express
B) Fastify only
C) Koa
D) Rails
Correct: A

## Challenge

Print the selected quickstart stack.

## Starter Code
```ts
const quickstart = ["TypeScript", "NestJS", "Express"]

// TODO: print each item
```

## Expected Output
```text
TypeScript
NestJS
Express
```

## Hint

Use a loop.

## Solution
```ts
const quickstart = ["TypeScript", "NestJS", "Express"]

for (const item of quickstart) {
  console.log(item)
}
```

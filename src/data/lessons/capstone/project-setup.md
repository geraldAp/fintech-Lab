---
id: "project-setup"
moduleId: "capstone"
title: "Project Setup"
description: "Initialize a NestJS fintech and banking project with the right dependencies and structure."
order: 1
referenceUrl: "https://docs.nestjs.com/first-steps"
referenceLabel: "Nest docs: First steps"
---

## Banking Scenario

Every real-world fintech and digital payments application starts long before the first line of business logic. The architecture team behind Fintech & Digital Payments Lab has been tasked with bootstrapping a brand-new API from scratch. They need to pick the right framework, select dependencies that cover HTTP serving, configuration, validation, and testing, and lay out a project structure that will scale as the team grows.

Getting the foundation right means fewer headaches later. A misconfigured project or a missing dependency can cost hours of debugging. In this lesson you will initialize a NestJS project the way a professional backend team would, applying everything you have learned about TypeScript, NestJS, and backend structure.

## Content

### Generating the Project with the Nest CLI

Nest projects are commonly scaffolded with the Nest CLI. For this capstone, we are building on Nest with the default Express platform, not Fastify.

```bash
npm i -g @nestjs/cli
nest new fintech-bank-api
```

### Choosing the Right Starter Dependencies

After the initial scaffold, a sensible starter dependency set for this project looks like:

```ts
// package.json (selected dependencies)
{
  "dependencies": {
    "@nestjs/common": "...",
    "@nestjs/config": "...",
    "@nestjs/core": "...",
    "@nestjs/platform-express": "...",
    "class-transformer": "...",
    "class-validator": "...",
    "reflect-metadata": "...",
    "rxjs": "..."
  },
  "devDependencies": {
    "@nestjs/cli": "...",
    "@nestjs/testing": "...",
    "@types/jest": "...",
    "@types/node": "...",
    "jest": "...",
    "supertest": "...",
    "ts-jest": "...",
    "typescript": "..."
  }
}
```

These choices cover the framework core, the Express adapter, DTO validation, TypeScript compilation, and the Jest-based testing stack used throughout the course.

### Project Structure for a Fintech and Banking App

A well-organized module layout keeps concerns separated. This starter capstone should stay simple, but it should still model the application the way a real team would grow it.

```text
src/
  main.ts
  app.module.ts
  common/
    filters/
    guards/
    interceptors/
  config/
    env.validation.ts
  modules/
    health/
      health.controller.ts
      health.module.ts
    users/
      dto/
      users.controller.ts
      users.module.ts
      users.service.ts
    accounts/
      dto/
      accounts.controller.ts
      accounts.module.ts
      accounts.service.ts
    transfers/
      dto/
      transfers.controller.ts
      transfers.module.ts
      transfers.service.ts
```

This keeps feature code grouped by domain while still leaving room for shared framework concerns in `common/` and configuration concerns in `config/`.

### Bootstrapping the Application

The `main.ts` file should make the runtime expectations clear right away:

```ts
import { ValidationPipe } from "@nestjs/common"
import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.setGlobalPrefix("api")
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  )

  await app.listen(3000)
}

bootstrap()
```

This gives the capstone a professional baseline: route prefixing, DTO validation, and the default Express-backed Nest runtime.

### Structuring the Root Module

The root module wires feature modules together:

```ts
import { Module } from "@nestjs/common"
import { ConfigModule } from "@nestjs/config"
import { AccountsModule } from "./modules/accounts/accounts.module"
import { HealthModule } from "./modules/health/health.module"
import { TransfersModule } from "./modules/transfers/transfers.module"
import { UsersModule } from "./modules/users/users.module"

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    HealthModule,
    UsersModule,
    AccountsModule,
    TransfersModule,
  ],
})
export class AppModule {}
```

For an initial capstone, this is enough. The point is not to build every feature. The point is to establish a modular shell that can grow cleanly.

### Environment Configuration

Instead of hardcoding ports, secrets, or database URLs, the project should read from environment variables. A simple example is:

```ts
export default () => ({
  port: Number(process.env.PORT ?? 3000),
  databaseUrl: process.env.DATABASE_URL ?? "",
  jwtSecret: process.env.JWT_SECRET ?? "",
})
```

Later, the team can validate these values with `class-validator` or a schema-based config check. For now, the important habit is to keep secrets and environment-specific settings out of source code.

### A First Health Endpoint

Even a starter project should prove the app boots and responds:

```ts
import { Controller, Get } from "@nestjs/common"

@Controller("health")
export class HealthController {
  @Get()
  getHealth() {
    return {
      status: "ok",
      service: "fintech-bank-api",
    }
  }
}
```

### Dependency and Structure Mindset

For this first capstone, the important question is not "did we finish the banking product?" It is "did we create a project shell that is ready for controllers, services, DTOs, validation, auth, and data access later?"

That means:

- choose the Express Nest platform intentionally
- keep modules separated by domain
- add validation early
- prepare for Jest and integration tests
- leave room for accounts, users, and transfers to evolve independently

## Why It Matters

A properly scaffolded project is the foundation everything else builds on. In professional fintech and banking software, misconfigured dependencies or sloppy structure lead to security gaps, hard-to-trace bugs, and painful onboarding. Getting setup right means the next capstone steps can focus on backend behavior instead of fighting the framework.

## Questions

Q: Which Nest package keeps the project on the default Express runtime?
A) @nestjs/testing
B) @nestjs/platform-express
C) class-validator
D) rxjs
Correct: B

Q: Why is `ConfigModule.forRoot()` useful in an initial backend project?
A) It makes every request synchronous
B) It replaces DTO validation
C) It helps load environment-based configuration centrally
D) It removes the need for modules
Correct: C

Q: What is the main goal of this initial capstone?
A) Establish a modular NestJS starter project
B) Implement the full ledger engine
C) Replace TypeScript with plain JavaScript
D) Avoid domain separation
Correct: A

## Challenge

Print the starter module layout for the new backend project.

## Starter Code
```ts
const modules = ["AppModule", "HealthModule", "UsersModule", "AccountsModule", "TransfersModule"]

// TODO: print each module
```

## Expected Output
```text
AppModule
HealthModule
UsersModule
AccountsModule
TransfersModule
```

## Hint

Loop over the array.

## Solution
```ts
const modules = ["AppModule", "HealthModule", "UsersModule", "AccountsModule", "TransfersModule"]

for (const moduleName of modules) {
  console.log(moduleName)
}
```

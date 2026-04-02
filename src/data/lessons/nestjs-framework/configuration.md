---
id: "nest-configuration"
moduleId: "nestjs-framework"
title: "Configuration"
description: "Keep runtime settings out of business logic and expose them through clear framework boundaries."
order: 2
referenceUrl: "https://docs.nestjs.com/techniques/configuration"
referenceLabel: "Nest docs: Configuration"
---

## Banking Scenario

Your fintech backend uses different database URLs, JWT secrets, and API domains in local, staging, and production environments. Hardcoding those values would create deployment risk immediately.

## Content

Nest's configuration techniques center on loading environment-backed values and exposing them through framework-aware services such as `ConfigService`. The goal is to keep business logic from reaching into raw environment variables all over the codebase.

That separation is especially important in banking and fintech services, where secrets, ports, and external endpoints vary across environments and are part of operational safety.

### Why Raw `process.env` Scatters Quickly

Small apps often start by reading environment variables directly:

```ts
const port = process.env.PORT ?? "3000"
const jwtSecret = process.env.JWT_SECRET ?? "dev-secret"
```

That works at first, but once multiple services and modules need configuration, direct environment access becomes hard to audit.

### Nest Configuration Shape

Nest commonly uses `ConfigModule` and `ConfigService` so configuration can be loaded once and consumed through dependency injection:

```ts
import { Injectable } from "@nestjs/common"
import { ConfigService } from "@nestjs/config"

@Injectable()
class AuthService {
  constructor(private readonly configService: ConfigService) {}

  getJwtSecret() {
    return this.configService.get<string>("JWT_SECRET")
  }
}
```

### What Usually Belongs in Configuration

- ports
- database URLs
- JWT secrets
- external API endpoints
- feature flags

Official reference: [Nest configuration](https://docs.nestjs.com/techniques/configuration).

## Why It Matters

Configuration mistakes often look like application bugs. Centralizing runtime values makes systems easier to reason about and deploy safely.

## Questions

Q: Why should configuration be centralized?
A) To keep runtime settings separate from business logic
B) To remove environment variables
C) To disable dependency injection
D) To avoid modules
Correct: A

## Challenge

Print a simple runtime configuration summary.

## Starter Code
```ts
const config = {
  port: "3000",
  environment: "development",
  database: "postgres://localhost/fintech_bank",
}

// TODO: print key=value
```

## Expected Output
```text
port=3000
environment=development
database=postgres://localhost/fintech_bank
```

## Hint

Use `Object.entries`.

## Solution
```ts
const config = {
  port: "3000",
  environment: "development",
  database: "postgres://localhost/fintech_bank",
}

for (const [key, value] of Object.entries(config)) {
  console.log(`${key}=${value}`)
}
```

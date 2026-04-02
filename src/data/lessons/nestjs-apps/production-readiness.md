---
id: "production-readiness"
moduleId: "nestjs-apps"
title: "Production Readiness"
description: "Think beyond local development so the service is deployable, observable, and safer to operate."
order: 8
referenceUrl: "https://docs.nestjs.com/deployment"
referenceLabel: "Nest docs: Deployment"
---

## Banking Scenario

The service now works locally, but a real fintech backend needs stronger operational thinking before it should be deployed.

## Content

Production readiness is about more than code correctness. It includes environment handling, health checks, logs, predictable startup behavior, and enough structure that the team can run the service confidently outside a laptop.

### A Simple Readiness Checklist

- environment variables are defined
- startup logs are readable
- health checks exist
- critical routes are protected
- validation is enabled
- operational logs are available

```ts
async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.setGlobalPrefix("api")
  await app.listen(process.env.PORT ?? 3000)
}
```

Production readiness is not one feature. It is the result of several operational decisions all lining up correctly.

## Why It Matters

Shipping financial systems safely requires operational discipline as well as framework knowledge.

## Questions

Q: Which concern belongs to production readiness?
A) Health checks and deploy-time behavior
B) Changing TypeScript into Ruby
C) Removing logs
D) Ignoring environment differences
Correct: A

## Challenge

Print a readiness checklist.

## Starter Code
```ts
const checklist = ["health checks", "logs", "environment config"]

// TODO: print each item
```

## Expected Output
```text
health checks
logs
environment config
```

## Hint

Use a loop.

## Solution
```ts
const checklist = ["health checks", "logs", "environment config"]

for (const item of checklist) {
  console.log(item)
}
```

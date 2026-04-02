---
id: "nestjs-quickstart"
moduleId: "nestjs-framework"
title: "NestJS Quickstart on Express"
description: "Apply the TypeScript foundation to NestJS using the default Express adapter."
order: 1
referenceUrl: "https://docs.nestjs.com/first-steps"
referenceLabel: "Nest docs: First steps"
---

## Banking Scenario

Now that the team is comfortable with TypeScript itself, it is time to choose the backend framework. For this course, the framework is NestJS, and the platform requirement is Nest on Express, not Fastify.

## Content

Nest gives structure to TypeScript backend code. The quickstart flow centers on `NestFactory.create(AppModule)` and then starting the server. The official docs state that Nest uses Express by default, which matches this project's requirement.

```ts
async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  await app.listen(3000)
}
```

## Why It Matters

This is the point where raw TypeScript becomes an application framework. Because the TypeScript basics are already in place, the framework ideas are easier to absorb.

## Questions

Q: Which HTTP platform are we using with Nest in this course?
A) Fastify
B) Express
C) Koa
D) Hapi
Correct: B

## Challenge

Print the selected backend stack for this course.

## Starter Code
```ts
const stack = {
  language: "TypeScript",
  framework: "NestJS",
  platform: "Express",
}

// TODO: print key=value
```

## Expected Output
```text
language=TypeScript
framework=NestJS
platform=Express
```

## Hint

Loop over the object entries.

## Solution
```ts
const stack = {
  language: "TypeScript",
  framework: "NestJS",
  platform: "Express",
}

for (const [key, value] of Object.entries(stack)) {
  console.log(`${key}=${value}`)
}
```

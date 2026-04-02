---
id: "auth-and-request-pipeline"
moduleId: "nestjs-framework"
title: "Authentication and the Request Pipeline"
description: "Use guards and pipeline tools to protect backend routes consistently."
order: 5
referenceUrl: "https://docs.nestjs.com/security/authentication"
referenceLabel: "Nest docs: Authentication"
---

## Banking Scenario

An authenticated customer should reach their account endpoints, but an unauthenticated request should be rejected before it touches transfer logic.

## Content

Nest's request pipeline includes middleware, guards, interceptors, pipes, and exception filters. For security, guards are especially important because they decide whether a request can proceed.

This is where the course's TypeScript and testing foundation pays off. The pipeline tools are easier to reason about when the underlying language concepts are already familiar.

## Why It Matters

Security checks belong in shared framework layers, not copy-pasted through every route handler.

## Questions

Q: Which Nest component decides whether a request may continue to a route?
A) Guard
B) Enum
C) Array
D) Generic
Correct: A

## Challenge

Print whether each request is allowed.

## Starter Code
```ts
const requests = [
  { id: "R-1", authenticated: true },
  { id: "R-2", authenticated: false },
]

// TODO: print "<id> allowed" or "<id> blocked"
```

## Expected Output
```text
R-1 allowed
R-2 blocked
```

## Hint

Use the boolean `authenticated` flag.

## Solution
```ts
const requests = [
  { id: "R-1", authenticated: true },
  { id: "R-2", authenticated: false },
]

for (const request of requests) {
  console.log(`${request.id} ${request.authenticated ? "allowed" : "blocked"}`)
}
```

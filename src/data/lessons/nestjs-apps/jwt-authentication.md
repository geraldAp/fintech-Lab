---
id: "jwt-authentication"
moduleId: "nestjs-apps"
title: "JWT Authentication"
description: "Protect fintech APIs with token-based authentication and shared authorization checks."
order: 4
referenceUrl: "https://docs.nestjs.com/security/authentication"
referenceLabel: "Nest docs: Authentication"
---

## Banking Scenario

Your fintech app has mobile clients, dashboards, and partner integrations. They need token-based authentication because they do not all share a single server-side session.

## Content

Nest authentication commonly combines Passport strategies, guards, and JWT-based flows. After login, the server issues a token, and later requests present that token so protected routes can decide whether to allow access.

### A Common High-Level Flow

1. client submits credentials
2. auth service validates them
3. server signs a JWT
4. client sends the token on later requests
5. a guard protects restricted routes

```ts
@UseGuards(AuthGuard("jwt"))
@Get("me")
getProfile(@Req() req: { user: { sub: string } }) {
  return req.user
}
```

### Important Idea

JWT authentication is about carrying authenticated identity between requests. Authorization still needs to decide what that identity is allowed to do.

## Why It Matters

Authentication is foundational in financial software. It protects sensitive routes and makes authorization decisions possible.

## Questions

Q: Why do APIs often use JWTs?
A) To carry authenticated identity between requests
B) To replace TypeScript
C) To remove guards
D) To disable encryption
Correct: A

## Challenge

Print whether two requests are authenticated.

## Starter Code
```ts
const requests = [
  { id: "req-1", token: "present" },
  { id: "req-2", token: "" },
]

// TODO: print authenticated or blocked
```

## Expected Output
```text
req-1 authenticated
req-2 blocked
```

## Hint

Treat any non-empty token as valid for this exercise.

## Solution
```ts
const requests = [
  { id: "req-1", token: "present" },
  { id: "req-2", token: "" },
]

for (const request of requests) {
  const status = request.token ? "authenticated" : "blocked"
  console.log(`${request.id} ${status}`)
}
```

---
id: "nest-modules-and-providers"
moduleId: "nestjs-framework"
title: "Nest Modules and Providers"
description: "Use Nest structure to group banking features and inject backend business logic cleanly."
order: 2
referenceUrl: "https://docs.nestjs.com/providers"
referenceLabel: "Nest docs: Providers"
---

## Banking Scenario

Your banking API now has accounts, transfers, and reporting. You want each feature grouped clearly, with business rules living in injectable services instead of route handlers.

## Content

Nest modules group feature pieces together. Providers hold reusable logic and participate in dependency injection. This turns the TypeScript design patterns from earlier modules into framework-level structure.

### Modules as Feature Boundaries

```ts
@Module({
  controllers: [AccountsController],
  providers: [AccountsService],
})
export class AccountsModule {}
```

A module gives a team a clean place to own one slice of the application.

### Providers as Reusable Logic

```ts
@Injectable()
class AccountsService {
  listAccounts() {
    return [{ id: "ACC-1" }, { id: "ACC-2" }]
  }
}
```

Modules organize the app. Providers do the work inside those boundaries.

## Why It Matters

The framework becomes most valuable when it helps large codebases stay organized. Modules and providers are a big part of that.

## Questions

Q: Where should reusable business logic usually live in Nest?
A) Providers
B) CSS files
C) Route strings only
D) Markdown files
Correct: A

## Challenge

Print a feature summary for two Nest modules.

## Starter Code
```ts
const modules = [
  { name: "AccountsModule", provider: "AccountsService" },
  { name: "TransfersModule", provider: "TransfersService" },
]

// TODO: print "Module -> Provider"
```

## Expected Output
```text
AccountsModule -> AccountsService
TransfersModule -> TransfersService
```

## Hint

Use a loop and a template literal.

## Solution
```ts
const modules = [
  { name: "AccountsModule", provider: "AccountsService" },
  { name: "TransfersModule", provider: "TransfersService" },
]

for (const item of modules) {
  console.log(`${item.name} -> ${item.provider}`)
}
```

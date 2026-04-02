---
id: "logging-and-observability"
moduleId: "nestjs-apps"
title: "Logging and Observability"
description: "Make backend behavior visible enough to support debugging, monitoring, and incident response."
order: 7
referenceUrl: "https://docs.nestjs.com/techniques/logger"
referenceLabel: "Nest docs: Logger"
---

## Banking Scenario

When a payout batch fails, the team needs enough visibility to understand what happened without manually replaying every request.

## Content

Logging and observability help a service explain itself while it runs. Nest includes a logger abstraction, and teams commonly combine logs, metrics, traces, and alerts to understand production behavior.

### Basic Logger Usage

```ts
import { Injectable, Logger } from "@nestjs/common"

@Injectable()
class TransfersService {
  private readonly logger = new Logger(TransfersService.name)

  createTransfer(id: string) {
    this.logger.log(`Creating transfer ${id}`)
    return { id, status: "pending" }
  }
}
```

### What Logs Should Help You Answer

- what request happened?
- what important decision was made?
- what failed?
- what identifiers can connect this event to the rest of the flow?

## Why It Matters

Financial systems cannot rely on guesswork during incidents. Visibility is part of operational safety.

## Questions

Q: What is the goal of observability?
A) Understanding system behavior from the outside using emitted signals
B) Removing all logs
C) Replacing DTOs
D) Avoiding production monitoring
Correct: A

## Challenge

Print three observability signals.

## Starter Code
```ts
const signals = ["logs", "metrics", "traces"]

// TODO: print each signal
```

## Expected Output
```text
logs
metrics
traces
```

## Hint

Loop over the array.

## Solution
```ts
const signals = ["logs", "metrics", "traces"]

for (const signal of signals) {
  console.log(signal)
}
```

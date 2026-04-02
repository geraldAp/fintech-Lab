---
id: "resilience-and-observability"
moduleId: "backend-engineering"
title: "Resilience and Observability"
description: "Design backend services to fail more gracefully and remain diagnosable under stress."
order: 8
referenceUrl: "https://docs.nestjs.com/techniques/logger"
referenceLabel: "Nest docs: Logger"
---

## Banking Scenario

An upstream provider becomes slow during peak activity. Your service needs to remain diagnosable and avoid cascading failures across the fintech platform.

## Content

Resilience is about how a service behaves when dependencies are slow, unavailable, or partially failing. Observability is about how clearly engineers can see that behavior when things go wrong.

### Resilience Concerns That Matter in Fintech

- timeouts on downstream calls
- retries with care
- backoff instead of immediate retry storms
- circuit breaking or isolation for unstable providers
- graceful degradation where the business allows it

```ts
async function callProvider() {
  try {
    return await Promise.resolve("ok")
  } catch {
    return "fallback"
  }
}
```

The code above is only a toy sketch, but it points at the real design question: what should happen when a dependency stops behaving normally?

### What Observability Actually Means

Observability is not just "we have logs somewhere." It usually means engineers can answer questions like:

- why did this transfer fail?
- which downstream provider was slow?
- how many retries are happening right now?
- are failed payouts increasing?
- did one customer request fan out into multiple services?

The common signals are:

- logs explain specific events
- metrics show rates, counts, latency, and failure trends
- traces connect work across services
- business metrics show domain health, not just technical health

For fintech teams, business observability matters as well. Infrastructure health can look fine while important product signals such as transfer success rate are moving in the wrong direction.

### Where Logs Usually Go

In a Nest or Node backend, the most common starting point is writing structured logs to standard output. In containerized environments, that usually means:

- the app writes logs to stdout or stderr
- the runtime or platform collects them
- another system stores, indexes, and searches them

Nest's logger docs explicitly support structured JSON logging, which is useful because central log systems work much better with machine-readable logs than free-form text.

If a team is self-hosting or has different ops needs, logs may also be forwarded to:

- a centralized log collector
- a file sink in controlled environments
- a cloud logging platform

The practical lesson is: application code should emit structured logs, while infrastructure decides how those logs are collected and stored.

### Logging in Nest

Nest has a built-in logger and supports JSON output:

```ts
import { ConsoleLogger } from "@nestjs/common"
import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new ConsoleLogger({
      json: true,
      prefix: "TypeScriptBankLab",
    }),
  })

  await app.listen(3000)
}
```

At the service level, the built-in `Logger` class is usually enough to start with, but the logs should still be structured around clear event data:

```ts
import { Injectable, Logger } from "@nestjs/common"

@Injectable()
class TransfersService {
  private readonly logger = new Logger(TransfersService.name)

  async postTransfer(input: {
    requestId: string
    transferId: string
    userId: string
    amountMinor: number
    currency: string
  }) {
    this.logger.log({
      event: "transfer.post_started",
      requestId: input.requestId,
      transferId: input.transferId,
      userId: input.userId,
      amountMinor: input.amountMinor,
      currency: input.currency,
    })
  }
}
```

With JSON logging enabled at the app level, the logger output also carries the log level, timestamp, process information, and logger context. That is where fields such as date, severity, and service context usually come from in a Nest application.

### What Production-Oriented Logs Usually Look Like

A useful production log line often combines:

- platform-managed fields such as timestamp and log level
- logger context such as `TransfersService`
- application event fields such as `event`, `requestId`, `transferId`, and `userId`

A structured JSON log might look conceptually like:

```json
{
  "level": "log",
  "timestamp": 1713521000000,
  "context": "TransfersService",
  "message": {
    "event": "transfer.post_started",
    "requestId": "req_123",
    "transferId": "TRX-1001",
    "userId": "USR-9",
    "amountMinor": 5000,
    "currency": "GHS"
  }
}
```

The important idea is that production logging should be event-based and structured, not just string interpolation.

### Best Practice Logging Shape

Good logs make incident response faster. For backend work, useful logs usually include:

- timestamp
- severity level
- service or module name
- request ID or correlation ID
- user ID or actor ID when appropriate
- business object IDs such as `transferId` or `accountId`
- a short, readable message

That is much more helpful than vague lines like "something failed."

### Mask Sensitive Data Before It Hits Logs

This matters a lot in fintech. OWASP's logging guidance is clear that logs should not become a second unsafe copy of your most sensitive data.

As a rule, do not log:

- passwords
- raw access tokens
- card PANs
- CVVs
- full bank account details
- private keys or secrets
- unbounded request bodies by default

Prefer logging identifiers, partial values, or safe summaries:

```ts
function maskAccountNumber(value: string) {
  return `${value.slice(0, 2)}****${value.slice(-2)}`
}

const logPayload = {
  transferId: "TRX-1001",
  sourceAccount: maskAccountNumber("1234567890"),
  destinationAccount: maskAccountNumber("9988776655"),
}
```

The habit to build is simple: if a log line leaked, would it expose money movement details or credentials that should never leave the core system?

### Metrics and Monitoring

Logs are not enough by themselves. Monitoring usually depends on metrics that can be counted, graphed, and alerted on.

Typical backend metrics include:

- request count
- error count
- request latency
- downstream provider latency
- queue depth
- retry count

Fintech-specific metrics often matter just as much:

- transfer success rate
- payout failure rate
- reconciliation lag
- webhook retry volume
- idempotency replay count

Monitoring is the layer that turns those signals into operational visibility:

- dashboards show current behavior
- alerts notify engineers when thresholds or patterns are crossed
- trend analysis helps teams catch degradation before incidents grow

### Traces and Correlation

When one request flows through multiple services, traces help engineers understand the full path. OpenTelemetry is the common open standard here.

Even before full distributed tracing, teams should carry correlation identifiers through logs and async work:

- request ID
- trace ID
- job ID
- transfer ID

That makes it easier to connect one customer action to the downstream events it triggered.

### Resilience and Observability Work Together

A resilient service without observability is hard to trust because nobody can tell whether retries, fallbacks, and timeouts are helping or hiding bigger problems.

An observable service without resilience is easy to watch fail.

Good backend engineering needs both:

- timeouts and retries with clear boundaries
- useful logs at the right level
- metrics for traffic, latency, and failure
- alerts for business-critical degradation
- masking rules so logging stays safe

### Further Reading

- [Nest docs: Logger](https://docs.nestjs.com/techniques/logger)
- [OpenTelemetry docs: Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/)
- [Prometheus docs: Overview](https://prometheus.io/docs/introduction/overview/)
- [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

## Why It Matters

Financial systems must survive imperfect conditions and remain diagnosable while doing so. Operational visibility and graceful failure handling are part of real backend engineering, not optional extras.

## Questions

Q: An upstream banking provider becomes slow during peak traffic. What should the service design already account for?
A) Timeouts, retries, and visible failure behavior
B) Replacing all logs with comments
C) Disabling metrics
D) Moving everything into the frontend
Correct: A

Q: Which logging habit is safest for a fintech backend?
A) Log useful identifiers and mask sensitive values
B) Log full tokens and full account numbers for debugging
C) Log every raw request body by default
D) Avoid structured logs completely
Correct: A

Q: What turns logs and metrics into something engineers can act on during incidents?
A) Monitoring with dashboards and alerts
B) CSS variables
C) Route decorators alone
D) Database migrations
Correct: A

## Challenge

Print four observability signals a fintech backend team should care about.

## Starter Code
```ts
const concepts = ["logs", "metrics", "traces", "business alerts"]

// TODO: print each concept
```

## Expected Output
```text
logs
metrics
traces
business alerts
```

## Hint

Use a loop.

## Solution
```ts
const concepts = ["logs", "metrics", "traces", "business alerts"]

for (const concept of concepts) {
  console.log(concept)
}
```

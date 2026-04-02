---
id: "message-queues-and-pubsub"
moduleId: "backend-engineering"
title: "Message Queues and Pub/Sub"
description: "Separate immediate request work from background processing and event fan-out."
order: 5
referenceUrl: "https://docs.nestjs.com/techniques/queues"
referenceLabel: "Nest docs: Queues with BullMQ"
---

## Banking Scenario

After a transfer completes, the system may need to send notifications, update analytics, and trigger reporting without making the customer wait for all of that work synchronously.

## Content

Queues and pub/sub solve a very practical backend problem: not every task belongs in the customer-facing request path.

### A Good Fintech Split

When a transfer succeeds:

- the core state change should happen in the request path
- customer notification can happen asynchronously
- analytics and reporting updates can happen downstream
- slower partner integrations may need retries outside the request lifecycle

```ts
const followUpTasks = ["send notification", "update analytics", "archive audit event"]
```

For a fintech backend, that usually means the request path should do the minimum amount of work needed to preserve correctness, then hand slower follow-up work to another mechanism.

### Queue vs Pub/Sub

- a queue is usually about handing work to a worker
- pub/sub is usually about broadcasting an event to interested consumers

Both matter, but they solve slightly different problems.

### TypeScript and Nest Tools You Will Actually See

If you are working in the TypeScript/Nest ecosystem, one of the most practical queue options is BullMQ. The official BullMQ docs describe the core classes as:

- `Queue` for adding jobs
- `Worker` for processing jobs
- `QueueEvents` for listening to queue-wide lifecycle events
- `FlowProducer` for parent/child job flows

Nest also has official BullMQ integration through `@nestjs/bullmq`.

### When BullMQ Is a Good Fit

BullMQ is a strong fit when you need:

- background jobs in a Node.js or Nest application
- retries and backoff
- delayed jobs
- job progress and lifecycle events
- Redis-backed queues that are easy to operate from application code

Examples in a fintech stack include:

- sending transfer receipts
- retrying non-critical webhook delivery
- generating settlement reports
- syncing analytics after the main request succeeds

### BullMQ Setup in Nest

According to the Nest docs, a BullMQ setup starts by installing the integration package and BullMQ itself:

```bash
npm install --save @nestjs/bullmq bullmq
```

BullMQ uses Redis to persist job data, so Redis needs to be available.

Then configure BullMQ at the application level:

```ts
import { Module } from "@nestjs/common"
import { BullModule } from "@nestjs/bullmq"

@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: "localhost",
        port: 6379,
      },
    }),
    BullModule.registerQueue({
      name: "notifications",
    }),
  ],
})
export class AppModule {}
```

### Add a Job from a Nest Service

```ts
import { Injectable } from "@nestjs/common"
import { InjectQueue } from "@nestjs/bullmq"
import { Queue } from "bullmq"

@Injectable()
class ReceiptsService {
  constructor(
    @InjectQueue("notifications")
    private readonly notificationsQueue: Queue,
  ) {}

  async enqueueTransferReceipt(transferId: string, email: string) {
    await this.notificationsQueue.add(
      "send-transfer-receipt",
      { transferId, email },
      {
        attempts: 3,
        backoff: {
          type: "exponential",
          delay: 1000,
        },
      },
    )
  }
}
```

The retry and backoff shape above follows BullMQ's documented retry model.

### Process Jobs in a Consumer

```ts
import { Processor, WorkerHost } from "@nestjs/bullmq"
import { Job } from "bullmq"

@Processor("notifications")
class NotificationsConsumer extends WorkerHost {
  async process(
    job: Job<{ transferId: string; email: string }, void, string>,
  ): Promise<void> {
    if (job.name === "send-transfer-receipt") {
      await sendReceipt(job.data.transferId, job.data.email)
    }
  }
}
```

This is the practical pattern: controllers stay thin, services enqueue work, and workers process it outside the request lifecycle.

### Broker Guidance: BullMQ vs RabbitMQ vs Kafka

It helps to separate three common categories:

- BullMQ: a Redis-backed job queue library that works well for background jobs inside a TypeScript/Nest application
- RabbitMQ: a message broker where publishers send messages to exchanges, and the broker routes them to queues for consumers
- Kafka: an event streaming platform built around durable topics, partitions, and consumer groups

That leads to a useful rule of thumb:

- use a job queue when your application needs background work and retries
- use a broker when multiple services need routed messages and broker-managed delivery semantics
- use event streaming when you need durable event pipelines, consumer groups, and replay-friendly stream processing

### Advice for Beginners and More Advanced Engineers

If you are starting out, do not overcomplicate the architecture too early. A queue is often enough for:

- notifications
- report generation
- webhook retries
- post-processing after a request succeeds

As systems grow, you start asking tougher questions:

- do we need ordering guarantees?
- do we need at-least-once delivery with idempotent consumers?
- do multiple independent services need to subscribe?
- do we need durable replayable streams?

That is usually when the conversation expands from "add a background job" to "choose the right messaging architecture."

### Practical Concerns Engineers Need to Know

- retries
- dead-letter queues
- ordering guarantees
- idempotent consumers
- visibility into stuck or poisoned messages

The important thing to avoid is assuming that once work is off the request thread, it has become safe automatically.

### Official References Worth Reading

- [Nest docs: Queues](https://docs.nestjs.com/techniques/queues)
- [BullMQ docs: Introduction](https://docs.bullmq.io/guide/introduction)
- [BullMQ docs: Workers](https://docs.bullmq.io/guide/workers)
- [BullMQ docs: Retrying failing jobs](https://docs.bullmq.io/guide/retrying-failing-jobs)
- [RabbitMQ docs: AMQP model explained](https://www.rabbitmq.com/tutorials/amqp-concepts)
- [Kafka docs: Introduction](https://kafka.apache.org/intro/)

## Why It Matters

These patterns improve responsiveness and separation of concerns, but they also introduce delivery, retry, ordering, and observability questions. Good backend engineers understand both the benefits and the failure modes.

## Questions

Q: After a transfer is posted, which task is the best candidate to move off the synchronous request path?
A) Sending a notification receipt
B) Writing the core transfer record itself
C) Validating the transfer input schema
D) Checking whether the source account exists
Correct: A

Q: In a Nest + TypeScript backend, which tool is a strong fit for Redis-backed background jobs with retries and delayed work?
A) BullMQ
B) CSS Modules
C) Prisma Migrate
D) OpenAPI decorators
Correct: A

Q: If several independent services need to receive routed messages from a broker, which category should you start thinking about?
A) A broker such as RabbitMQ
B) Frontend hydration
C) Local component state
D) SQL seed data only
Correct: A

## Challenge

Print three good candidates for background job processing.

## Starter Code
```ts
const tasks = ["send receipt", "retry webhook", "generate settlement report"]

// TODO: print each task
```

## Expected Output
```text
send receipt
retry webhook
generate settlement report
```

## Hint

Loop over the array.

## Solution
```ts
const tasks = ["send receipt", "retry webhook", "generate settlement report"]

for (const task of tasks) {
  console.log(task)
}
```

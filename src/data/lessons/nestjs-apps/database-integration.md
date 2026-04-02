---
id: "database-integration"
moduleId: "nestjs-apps"
title: "Database Integration"
description: "Connect framework services to persistence without letting database concerns take over every layer."
order: 5
referenceUrl: "https://docs.nestjs.com/techniques/sql"
referenceLabel: "Nest docs: Database techniques"
---

## Banking Scenario

Accounts, transfers, and users all need persistence. The team wants clean service boundaries so database operations do not overwhelm controller code.

## Content

Nest is database agnostic. At the lowest level, database integration is just your application talking to a database through a Node.js driver. That part is no different in principle from Express or Fastify. From there, teams can stay close to raw SQL, add a query builder, or move up to an ORM.

That is why this topic makes more sense in this order:

1. direct database driver access
2. query builders or ORMs
3. the specific tool this course chooses

### What Database Integration Actually Means

Database integration means opening a real connection, sending queries, getting data back, and deciding where that logic belongs in your application.

Most teams end up working at one of three levels:

- direct drivers, such as `pg` for PostgreSQL
- query builders, such as Knex or Drizzle
- ORMs, such as Prisma or TypeORM

These are different abstraction levels over the same job: reading and writing application data safely.

### Direct Database Integration with a Driver

If you were wiring PostgreSQL directly, the usual starting point would be the `pg` driver. The `node-postgres` docs focus on two basic tools:

- `Client` for direct connect-query-disconnect flows
- `Pool` for managing reusable connections in an application

In Nest, the main idea is simple: keep that database code in a provider or service instead of letting controllers fill up with connection logic and SQL.

One reasonable direct approach in Nest is:

```ts
import { Injectable } from "@nestjs/common"
import { Pool } from "pg"

@Injectable()
class DatabaseService {
  private readonly pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  async query<T>(text: string, values: unknown[] = []) {
    const result = await this.pool.query<T>(text, values)
    return result.rows
  }
}
```

Then a feature service can use it:

```ts
@Injectable()
class UsersService {
  constructor(private readonly database: DatabaseService) {}

  async findUserByEmail(email: string) {
    const rows = await this.database.query(
      "select id, email, name from users where email = $1",
      [email],
    )

    return rows[0] ?? null
  }
}
```

This is the raw path. It stays close to the database, which is useful when you want to understand the actual queries being executed.

### Why Teams Often Move Beyond Raw SQL

Raw SQL and direct drivers are powerful, but they also ask more from your application code:

- you shape rows into application objects yourself
- you maintain more query strings manually
- relationships and input/output types need more care
- larger codebases can become repetitive

That is usually the point where teams reach for a query builder or an ORM.

### Why Choose Prisma Here

For this lab, Prisma is the ORM we will teach after the raw overview. It fits the TypeScript direction of the course well, gives strong generated types, and has an official Nest recipe behind it. That does not make it the only valid option. Drizzle and TypeORM are both real choices you will see in Nest projects.

Prisma works well in a TypeScript-first backend course because:

- the schema is explicit and readable
- the generated client is strongly typed
- relations are modeled clearly
- the official Nest docs include a Prisma recipe: [Nest Prisma recipe](https://docs.nestjs.com/recipes/prisma)

So the framing here is: learn what direct integration looks like, then learn Prisma as the main higher-level tool for this course.

### Prisma Setup in a Nest Project

If we choose Prisma for the course, we should show the setup path as well as the query examples.

The official flow is roughly:

1. install Prisma CLI and Prisma Client
2. initialize Prisma
3. configure the datasource
4. define models in `schema.prisma`
5. generate the client
6. run a migration
7. expose Prisma through a Nest service

For a PostgreSQL-based project, the official docs point you to these packages:

```bash
npm install prisma --save-dev
npm install @prisma/client
```

The current Nest Prisma recipe also shows using the PostgreSQL driver adapter:

```bash
npm install @prisma/adapter-pg
```

Then initialize Prisma:

```bash
npx prisma init
```

That creates the Prisma setup files for the project, including a `prisma` directory and environment/config files.

### Configure the Schema and Connection

The Prisma schema needs a datasource and a client generator. A PostgreSQL-flavored setup looks like this:

```prisma
generator client {
  provider     = "prisma-client"
  output       = "../src/generated/prisma"
  moduleFormat = "cjs"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Then the environment points at the actual database:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/fintech_bank"
```

### Generate the Prisma Client

Once the schema is in place, generate the client:

```bash
npx prisma generate
```

If you change the schema later, generate again so the client stays in sync.

### Create the First Migration

After defining the models, create the first migration:

```bash
npx prisma migrate dev --name init
```

That creates the database tables and a migration history for the project.

### A Simple Prisma Schema: Users and Posts

The official Prisma docs use a very approachable `User` and `Post` relationship, which is a good starter model for teaching database basics:

```prisma
model User {
  id    Int    @id @default(autoincrement())
  email String @unique
  name  String?
  posts Post[]
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String?
  published Boolean  @default(false)
  author    User?    @relation(fields: [authorId], references: [id])
  authorId  Int?
}
```

This schema introduces a straightforward one-to-many relationship:

- one user can have many posts
- one post belongs to one user through `authorId`

Later on, the same idea maps naturally to domain models like one customer with many accounts or one account with many transactions.

### Expose Prisma Through Nest

In Nest, Prisma should still live behind a provider. The Nest recipe shows creating a dedicated `PrismaService` and injecting it where needed:

```ts
import { Injectable } from "@nestjs/common"
import { PrismaClient } from "./generated/prisma/client"

@Injectable()
class PrismaService extends PrismaClient {
  constructor() {
    super()
  }
}
```

If you follow the current official recipe closely, you will also wire in the database-specific adapter for your chosen database. The important architectural point for the course is that Prisma gets wrapped once in a Nest provider and then injected into feature services.

### Nest Service with Prisma

Once the schema is in place, a Nest service can depend on `PrismaService` and keep persistence logic in one place:

```ts
@Injectable()
class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findUserWithPosts(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
      include: { posts: true },
    })
  }

  async createUser(email: string, name?: string) {
    return this.prisma.user.create({
      data: { email, name },
    })
  }
}
```

### Creating a Post for a User

Prisma also makes relations easy to express from application code:

```ts
@Injectable()
class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  async createPostForUser(userId: number, title: string, content?: string) {
    return this.prisma.post.create({
      data: {
        title,
        content,
        author: {
          connect: { id: userId },
        },
      },
    })
  }
}
```

It is a small example, but it gives the right mental model before the course moves into larger domain structures.

### Service to Persistence Boundary

```ts
@Injectable()
class AccountsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    return this.prisma.account.findUnique({
      where: { id },
    })
  }
}

@Injectable()
class AccountsService {
  constructor(private readonly accountsRepository: AccountsRepository) {}

  async getAccount(id: string) {
    return this.accountsRepository.findById(id)
  }
}
```

Even with Prisma in the picture, the architectural rule stays the same: controllers should stay thin, and business logic should not get tangled up with persistence plumbing.

### A Useful Mental Model

The clean mental model is:

- database integration is the whole problem space
- raw drivers are the lower-level path
- ORMs are a higher-level path
- Prisma is the ORM this course chooses

That is more accurate than using "database integration" as shorthand for "ORM usage."

Official references worth following here:

- [Nest docs: Database techniques](https://docs.nestjs.com/techniques/sql)
- [Nest docs: Prisma recipe](https://docs.nestjs.com/recipes/prisma)
- [Prisma docs: Prisma Client introduction](https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/introduction)
- [Prisma docs: Getting started with Prisma Migrate](https://www.prisma.io/docs/orm/prisma-migrate/getting-started)

## Why It Matters

Fintech and banking systems depend on durable, consistent data. Learners should understand the lower-level path first, then see why a higher-level tool can help once the codebase grows. Prisma fits this course well because it matches the TypeScript-first direction and keeps the data model readable.

## Questions

Q: You are building the first version of a Nest service and want to understand the SQL being executed before adding extra abstractions. Which path makes the most sense to start with?
A) A direct database driver such as `pg`
B) Tailwind config
C) Swagger decorators
D) Route guards
Correct: A

Q: A controller now contains connection setup, SQL strings, and response formatting in one file. What is the best next improvement?
A) Move the database work into a dedicated provider or service
B) Add more SQL directly to the controller
C) Remove TypeScript types
D) Put the query in a CSS file
Correct: A

Q: Your team wants stronger generated types and a clearer schema after first understanding the raw integration path. Which tool fits the course direction best?
A) Prisma
B) Inline SQL strings in every controller
C) Markdown tables
D) Browser localStorage
Correct: A

Q: In the Prisma schema, `posts Post[]` appears on `User`. What should you read that as?
A) One user can be related to many posts
B) Every user must be stored as an array
C) The `posts` field is a validator rule
D) Prisma is creating a cache entry
Correct: A

## Challenge

Print a simple database-integration progression checklist.

## Starter Code
```ts
const databaseTasks = ["connect with driver", "understand raw queries", "adopt Prisma when helpful"]

// TODO: print each task
```

## Expected Output
```text
connect with driver
understand raw queries
adopt Prisma when helpful
```

## Hint

Use a loop.

## Solution
```ts
const databaseTasks = ["connect with driver", "understand raw queries", "adopt Prisma when helpful"]

for (const task of databaseTasks) {
  console.log(task)
}
```

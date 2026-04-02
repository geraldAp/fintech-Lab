---
id: "sql-fundamentals"
moduleId: "backend-engineering"
title: "SQL for Fintech Engineers"
description: "Build practical SQL intuition for account data, transfers, reporting, transactions, and performance."
order: 1
referenceUrl: "https://www.postgresql.org/docs/current/tutorial-sql.html"
referenceLabel: "PostgreSQL docs: SQL tutorial"
---

## Banking Scenario

Balances, transfers, and account ownership all live in relational data stores in many fintech systems. Engineers need at least a working grasp of SQL to reason about that data.

## Content

In fintech systems, SQL is not optional background knowledge. Even if your day-to-day code uses Prisma, Drizzle, or another abstraction, the system still depends on relational data being queried and updated correctly. Backend engineers need enough SQL fluency to read production queries, investigate incidents, review migrations, and reason about money-moving workflows.

### 1. Data Retrieval Starts with Clear SELECTs

The first job is usually retrieving the right slice of data:

```sql
SELECT id, account_number, currency, status
FROM accounts
WHERE user_id = 'USR-100'
  AND status = 'ACTIVE'
ORDER BY created_at DESC;
```

This looks basic, but it already reflects real backend concerns:

- select only the columns you need
- filter early
- return rows in a predictable order

### 2. Joins Connect the Domain

Financial systems rarely work with one table at a time. You usually need to connect users, accounts, transfers, payouts, or ledger entries:

```sql
SELECT
  t.id,
  t.amount_minor,
  t.currency,
  sa.account_number AS source_account,
  da.account_number AS destination_account
FROM transfers t
JOIN accounts sa ON sa.id = t.source_account_id
JOIN accounts da ON da.id = t.destination_account_id
WHERE t.status = 'POSTED';
```

If you cannot read joins comfortably, it becomes much harder to debug reporting errors or explain how money moved through the system.

### 3. Aggregation Drives Reporting and Reconciliation

Fintech platforms constantly ask summary questions:

- how many transfers failed today?
- what is the total settled volume by currency?
- how many accounts were opened this week?

That is where aggregates matter:

```sql
SELECT
  currency,
  COUNT(*) AS transfer_count,
  SUM(amount_minor) AS total_amount_minor
FROM transfers
WHERE status = 'POSTED'
GROUP BY currency
HAVING SUM(amount_minor) > 0;
```

`COUNT`, `SUM`, `AVG`, `MIN`, and `MAX` are not reporting trivia. They are part of operational visibility.

### 4. Subqueries and CTEs Help Express Business Questions

Sometimes the cleanest query is not a single flat statement. For example, you may want the users whose accounts have received the largest total inflow:

```sql
SELECT u.id, u.email, totals.total_inflow_minor
FROM users u
JOIN (
  SELECT a.user_id, SUM(t.amount_minor) AS total_inflow_minor
  FROM transfers t
  JOIN accounts a ON a.id = t.destination_account_id
  WHERE t.status = 'POSTED'
  GROUP BY a.user_id
) totals ON totals.user_id = u.id
ORDER BY totals.total_inflow_minor DESC;
```

Subqueries and common table expressions help break harder business questions into understandable pieces.

### 5. SQL Transactions Protect Multi-Step Updates

This is one of the most important ideas for fintech engineers. A database transaction groups multiple writes into one all-or-nothing unit.

If you debit one account and credit another, you do not want only half of that work to persist.

```sql
BEGIN;

UPDATE accounts
SET balance_minor = balance_minor - 5000
WHERE id = 'ACC-SOURCE';

UPDATE accounts
SET balance_minor = balance_minor + 5000
WHERE id = 'ACC-DEST';

COMMIT;
```

If something fails before the final step, the transaction should roll back instead of leaving the system in a half-updated state.

### 6. Atomicity Matters More Than "It Usually Works"

In financial systems, "the first query worked and the second one failed" is not a small bug. It is a correctness failure.

That is why engineers need to understand:

- `BEGIN`
- `COMMIT`
- `ROLLBACK`
- transaction boundaries in application code

And later, for higher-contention flows:

- row locking such as `FOR UPDATE`
- isolation levels
- how concurrent requests interact

### 7. Indexes Matter Once the Data Grows

At small scale, almost any query feels fast. At production scale, query shape and indexing start to matter.

If the application frequently looks up transfers by `idempotency_key` or accounts by `user_id`, those columns are strong candidates for indexing.

```sql
CREATE INDEX idx_accounts_user_id ON accounts(user_id);
CREATE UNIQUE INDEX idx_transfers_idempotency_key ON transfers(idempotency_key);
```

A good index can turn a slow scan into a fast lookup. A bad indexing strategy can waste memory and slow down writes. Backend engineers do not need to become database administrators overnight, but they do need to notice when a query pattern deserves an index.

### 8. What SQL Knowledge Actually Helps a Fintech Engineer

The practical baseline is:

- retrieve the right rows
- join related tables
- aggregate for reporting
- use subqueries or CTEs when the question is more complex
- wrap multi-step money updates in transactions
- know when indexes matter

That is enough to make you much more effective in backend reviews, incident response, and schema discussions.

## Why It Matters

Poor SQL intuition quickly becomes a production problem in financial systems. Engineers who understand retrieval, joins, aggregation, transactions, and indexing are much better equipped to reason about correctness and performance.

## Questions

Q: A transfer flow debits one account and credits another. What is the most important database concept for keeping those two writes safe as one unit?
A) SQL transactions
B) CSS variables
C) JWT signing
D) HTTP redirects
Correct: A

Q: Which SQL feature is most closely tied to reconciliation or daily volume reporting?
A) Aggregation with functions like `COUNT` and `SUM`
B) Tailwind classes
C) Nest guards
D) Markdown tables
Correct: A

Q: If your service frequently looks up transfers by `idempotency_key`, what should you start thinking about?
A) Indexing that lookup path
B) Removing the database
C) Returning HTML
D) Converting everything to enums
Correct: A

## Challenge

Print the SQL topics a fintech backend engineer should know first.

## Starter Code
```ts
const topics = ["SELECT and filtering", "transactions", "indexing"]

// TODO: print each topic
```

## Expected Output
```text
SELECT and filtering
transactions
indexing
```

## Hint

Loop over the array.

## Solution
```ts
const topics = ["SELECT and filtering", "transactions", "indexing"]

for (const topic of topics) {
  console.log(topic)
}
```

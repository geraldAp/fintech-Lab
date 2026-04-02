---
id: "caching-strategies"
moduleId: "backend-engineering"
title: "Caching Strategies"
description: "Use caching carefully so speed gains do not compromise financial correctness."
order: 4
---

## Banking Scenario

Some data, such as reference tables and exchange rates, may benefit from caching. But customer balances and transfer state need much more care.

## Content

Caching is helpful, but it is one of the easiest ways to introduce subtle financial bugs if used carelessly. The important question is never just "can this be cached?" It is "what happens if this value is stale?"

### Good First Candidates for Caching

- country lists
- supported currencies
- public fee tables
- product configuration that changes rarely

### Data That Deserves Much More Caution

- live account balances
- transfer status while a flow is still in motion
- authorization or risk decisions
- time-sensitive exchange rates unless the business explicitly uses snapshots

### Common Cache Patterns

Engineers usually meet patterns like:

- cache-aside
- read-through
- write-through
- TTL-based invalidation

For backend engineers, the most practical lesson is this: decide how data becomes fresh again before you add the cache.

### A Fintech Mental Model

It is often reasonable to cache reference data, but much riskier to cache values that customers or downstream systems assume are current. If a stale balance leaks into the wrong decision path, performance gains stop mattering very quickly.

```ts
const cacheable = ["country list", "supported currencies", "public fee table"]
```

## Why It Matters

Wrong caching strategy can turn a fast system into an untrustworthy one. In fintech, correctness almost always matters more than shaving a few milliseconds off the wrong endpoint.

## Questions

Q: Which of these is usually the safest early caching candidate in a fintech backend?
A) Stable reference data
B) A live account balance during active transfers
C) A just-calculated fraud decision with no invalidation plan
D) A transfer state that is still being updated
Correct: A

## Challenge

Print which data categories are safe or risky to cache.

## Starter Code
```ts
const categories = [
  "reference data",
  "exchange rate snapshot",
  "live account balance",
]

// TODO: print each category
```

## Expected Output
```text
reference data
exchange rate snapshot
live account balance
```

## Hint

Use a loop.

## Solution
```ts
const categories = [
  "reference data",
  "exchange rate snapshot",
  "live account balance",
]

for (const category of categories) {
  console.log(category)
}
```

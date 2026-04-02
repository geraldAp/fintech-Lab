---
id: "debugging-backend-services"
moduleId: "testing"
title: "Debugging Backend Services"
description: "Trace backend failures methodically instead of guessing at the cause."
order: 4
referenceUrl: "https://nodejs.org/en/learn/getting-started/debugging"
referenceLabel: "Node.js docs: Debugging"
---

## Banking Scenario

An overnight report job fails and the team wakes up to missing settlement data. The first goal is not heroics. It is disciplined debugging: find the failing input, isolate the condition, and restore confidence.

## Content

Debugging backend services usually means gathering evidence in order: error message, failing input, relevant logs, and the smallest reproducible path. Clean debugging is about reducing uncertainty one layer at a time.

### A Practical Debugging Loop

When a backend bug shows up, a good workflow is:

1. read the actual error
2. identify the exact failing request or input
3. reproduce the bug in the smallest possible setup
4. add temporary logs or inspect values
5. fix the cause, not just the symptom

```ts
function applyFee(balance: number, fee: number) {
  return balance - fee
}

console.log("before applyFee", { balance: 100, fee: 5 })
console.log("after applyFee", applyFee(100, 5))
```

### Debugging Questions That Help

- what changed recently?
- what input triggered the failure?
- is the value wrong before or after this function?
- is this a logic bug, a state bug, or a configuration bug?

```ts
const debugSteps = ["read the error", "find the failing input", "reproduce", "fix"]
```

## Why It Matters

Guessing burns time. Structured debugging shortens incidents and helps teams learn from failures instead of repeating them.

## Questions

Q: What should usually happen before you attempt a fix?
A) Reproduce and understand the failure
B) Rename random files
C) Disable the compiler
D) Skip logs entirely
Correct: A

## Challenge

Print a debugging checklist.

## Starter Code
```ts
const debugSteps = ["read the error", "reproduce locally", "apply the fix"]

// TODO: print each step
```

## Expected Output
```text
read the error
reproduce locally
apply the fix
```

## Hint

Use a loop.

## Solution
```ts
const debugSteps = ["read the error", "reproduce locally", "apply the fix"]

for (const step of debugSteps) {
  console.log(step)
}
```

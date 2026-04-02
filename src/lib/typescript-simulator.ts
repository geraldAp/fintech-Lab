import type { SimulatorResult } from "@/types/learning"

export function simulateTypeScript(
  code: string,
  expectedOutput?: string,
): SimulatorResult {
  const logs: string[] = []
  const expected = (expectedOutput || "").trim()

  try {
    const transpiled = transpileTypeScript(code)
    const runner = new Function(
      "console",
      `"use strict";\n${transpiled}`,
    )

    runner({
      log: (...args: unknown[]) => {
        logs.push(args.map(formatValue).join(" "))
      },
    })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown runtime error"

    return {
      output: logs.concat(`Runtime error: ${message}`).join("\n"),
      expectedOutput: expected,
      isCorrect: false,
      feedback:
        "The snippet could not run locally. Keep the code close to plain TypeScript or use the lesson docs for the full Nest pattern.",
    }
  }

  const output = logs.join("\n")
  const isCorrect = expected ? output.trim() === expected : logs.length > 0

  return {
    output,
    expectedOutput: expected,
    isCorrect,
    feedback: isCorrect
      ? "Correct! Nice work."
      : expected
        ? "Not quite. Compare the console output with the expected result."
        : "Run the snippet to inspect the output.",
  }
}

function transpileTypeScript(code: string): string {
  return code
    .replace(/^import\s.+$/gm, "")
    .replace(/^\s*@[\w$.]+(?:\([^)]*\))?\s*$/gm, "")
    .replace(/\bexport\s+(?=(class|function|const|let|var))/g, "")
    .replace(/\b(public|private|protected|readonly)\s+/g, "")
    .replace(/interface\s+\w+\s*{[\s\S]*?}\s*/g, "")
    .replace(/type\s+\w+\s*=\s*[^;]+;\s*/g, "")
    .replace(/\s+as\s+[A-Za-z0-9_<>{}\[\]\s|,&]+/g, "")
    .replace(
      /(:\s*[A-Za-z0-9_<>{}\[\]\s|,&]+)(?=\s*[=;,)])/g,
      "",
    )
    .replace(
      /\)\s*:\s*[A-Za-z0-9_<>{}\[\]\s|,&]+\s*\{/g,
      ") {",
    )
}

function formatValue(value: unknown): string {
  if (typeof value === "string") return value
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value)
  }
  return JSON.stringify(value)
}

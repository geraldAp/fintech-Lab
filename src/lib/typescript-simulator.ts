import type { SimulatorResult } from "@/types/learning"
import ts from "typescript"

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
  const sanitized = code
    // The challenge runner executes a single in-browser snippet, so module
    // imports and decorators need to be removed before transpilation.
    .replace(/^import\s.+$/gm, "")
    .replace(/@\w+(?:\([^)]*\))?\s*/g, "")
    .replace(/\bexport\s+(?=(class|function|const|let|var|enum))/g, "")

  const result = ts.transpileModule(sanitized, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.None,
      experimentalDecorators: false,
      useDefineForClassFields: false,
    },
    reportDiagnostics: false,
  })

  return result.outputText
}

function formatValue(value: unknown): string {
  if (typeof value === "string") return value
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value)
  }
  return JSON.stringify(value)
}

import type { Lesson } from "@/types/learning"

function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
    .replace(/^#+\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
}

function clamp(value: string, maxLength: number): string {
  if (value.length <= maxLength) return value
  return `${value.slice(0, maxLength).trim()}...`
}

export function buildLessonDeepDivePrompt(
  lesson: Lesson,
  moduleTitle: string,
  appBaseUrl?: string,
): string {
  const scenario = clamp(stripMarkdown(lesson.bankingScenario), 280)
  const whyItMatters = clamp(stripMarkdown(lesson.whyItMatters), 220)
  const normalizedBaseUrl = appBaseUrl?.replace(/\/$/, "")
  const lessonUrl = normalizedBaseUrl
    ? `${normalizedBaseUrl}/lesson/${lesson.id}`
    : ""

  return [
    "I am studying in a fintech and digital payments backend lab.",
    `Please explain this lesson in more depth.`,
    `Lesson: ${lesson.title}`,
    `Module: ${moduleTitle}`,
    normalizedBaseUrl ? `App URL: ${normalizedBaseUrl}` : "",
    lessonUrl ? `Lesson URL: ${lessonUrl}` : "",
    `Lesson summary: ${lesson.description}`,
    scenario ? `Scenario context: ${scenario}` : "",
    whyItMatters ? `Why it matters: ${whyItMatters}` : "",
    lesson.referenceUrl
      ? `Official reference already linked in the lesson: ${lesson.referenceUrl}`
      : "",
    "",
    "Please teach it for someone learning TypeScript backend development with NestJS as the primary framework.",
    "Keep the explanation practical and production-aware.",
    "",
    "Please include:",
    "1. A clearer explanation of the core concept.",
    "2. How it shows up in real fintech and digital payments systems.",
    "3. Small TypeScript or NestJS-oriented examples where appropriate.",
    "4. Common mistakes, tradeoffs, and operational concerns.",
    "5. What I should watch for as a backend engineer on a real team.",
    "6. A short list of next topics to study after this.",
  ]
    .filter(Boolean)
    .join("\n")
}

export function buildLessonChatGptUrl(
  lesson: Lesson,
  moduleTitle: string,
  appBaseUrl?: string,
): string {
  const prompt = buildLessonDeepDivePrompt(lesson, moduleTitle, appBaseUrl)
  return `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`
}

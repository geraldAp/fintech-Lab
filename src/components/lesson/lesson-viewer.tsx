import { useMemo, useEffect, useState } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import {
  Landmark,
  Lightbulb,
  List,
  Code2,
  ExternalLink,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { buildLessonChatGptUrl } from "@/lib/chatgpt"
import { findModuleById } from "@/lib/lessons"
import { MermaidDiagram } from "./mermaid-diagram"
import { ReviewQuestions } from "./review-questions"
import { CodeBlock } from "./code-block"
import { Tooltip } from "@/components/ui/tooltip"
import { lookupGlossary } from "@/data/glossary"
import type { Lesson } from "@/types/learning"

interface TocEntry {
  level: number
  text: string
  id: string
}

function extractToc(markdown: string): TocEntry[] {
  const entries: TocEntry[] = []
  const lines = markdown.split("\n")
  for (const line of lines) {
    const match = line.match(/^(#{2,4})\s+(.+)$/)
    if (match) {
      const level = match[1].length
      const text = match[2].replace(/[`*_]/g, "")
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
      entries.push({ level, text, id })
    }
  }
  return entries
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
}

interface LessonViewerProps {
  lesson: Lesson
  isCompleted: boolean
  onMarkComplete: () => void
  onStartChallenge?: () => void
}

function useActiveHeading(ids: string[]) {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null)

  useEffect(() => {
    let raf = 0

    function compute() {
      const offset = 100
      let current: string | null = null

      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= offset) {
          current = id
        } else {
          break
        }
      }

      setActiveId(current ?? ids[0] ?? null)
    }

    function onScroll() {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(compute)
    }

    const scrollParent = document.querySelector("main") ?? window
    scrollParent.addEventListener("scroll", onScroll, { passive: true })
    compute()

    return () => {
      scrollParent.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [ids])

  return activeId
}

export function LessonViewer({
  lesson,
  isCompleted,
  onMarkComplete,
  onStartChallenge,
}: LessonViewerProps) {
  const toc = useMemo(() => extractToc(lesson.content), [lesson.content])
  const tocIds = useMemo(() => toc.map((e) => e.id), [toc])
  const activeId = useActiveHeading(tocIds)
  const moduleTitle =
    findModuleById(lesson.moduleId)?.title ?? "Course Module"
  const appBaseUrl =
    typeof window !== "undefined" ? window.location.origin : undefined
  const chatGptUrl = buildLessonChatGptUrl(lesson, moduleTitle, appBaseUrl)

  return (
    <div className="flex gap-6 lg:gap-10">
      {/* Main content */}
      <div className="min-w-0 flex-1 space-y-6 sm:space-y-8">
        {/* Header */}
        <div>
          <h1 className="mb-2 text-2xl font-bold tracking-tight text-foreground">
            {lesson.title}
          </h1>
          <p className="text-base text-muted-foreground">
            {lesson.description}
          </p>
          {(lesson.referenceUrl || chatGptUrl) && (
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="outline" size="sm" asChild>
                <a href={chatGptUrl} target="_blank" rel="noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  Explain Further in ChatGPT
                </a>
              </Button>
              {lesson.referenceUrl && (
                <Button variant="outline" size="sm" asChild>
                  <a href={lesson.referenceUrl} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    {lesson.referenceLabel || "Official Docs"}
                  </a>
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Banking Scenario */}
        <section className="rounded-lg border border-primary/15 bg-primary/10 p-4 sm:p-6">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <Landmark className="h-4 w-4" />
            <span className="text-sm font-semibold uppercase tracking-wide">
              Fintech & Digital Payments Scenario
            </span>
          </div>
          <div className="markdown-body text-foreground/85">
            <MarkdownContent content={lesson.bankingScenario} />
          </div>
        </section>

        {/* Main Content */}
        <div className="markdown-body">
          <MarkdownContent content={lesson.content} />
        </div>

        {/* Why It Matters */}
        <section className="rounded-lg border border-border bg-muted/60 p-4 sm:p-6">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <Lightbulb className="h-4 w-4" />
            <span className="text-sm font-semibold uppercase tracking-wide">
              Why It Matters
            </span>
          </div>
          <div className="markdown-body">
            <MarkdownContent content={lesson.whyItMatters} />
          </div>
        </section>

        {/* Review Questions */}
        {lesson.questions.length > 0 && (
          <ReviewQuestions questions={lesson.questions} lessonId={lesson.id} />
        )}

        <div className="rounded-lg bg-[#1e1e1e] p-4 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">
                {lesson.challenge ? "Practice this lesson" : "Keep moving"}
              </h3>
              <p className="mt-1 text-sm text-gray-400">
                {lesson.challenge
                  ? "Open the lesson exercise or continue when you are ready."
                  : "Mark this lesson complete and continue to the next one."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {lesson.challenge && onStartChallenge && (
                <Button
                  onClick={onStartChallenge}
                  variant="outline"
                  className="gap-2 border-white/10 bg-white/5 text-white hover:bg-white/10"
                >
                  <Code2 className="h-4 w-4" />
                  Open Challenge
                </Button>
              )}
              <Button
                onClick={onMarkComplete}
                disabled={isCompleted}
                className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-white/10 disabled:text-white"
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted ? "Lesson Completed" : "Mark Lesson Complete"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* TOC sidebar */}
      {toc.length > 1 && (
        <nav className="sticky top-8 hidden h-fit w-56 shrink-0 lg:block">
          <div className="mb-3 flex items-center gap-2 text-foreground">
            <List className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wide">
              In This Lesson
            </span>
          </div>
          <ul className="space-y-1 border-l border-border pl-3">
            {toc.map((entry) => {
              const isActive = activeId === entry.id
              return (
                <li key={entry.id} className="relative">
                  <span
                    className={cn(
                      "absolute -left-[13px] top-1 h-4 w-0.5 rounded-full transition-all duration-200",
                      isActive
                        ? "bg-primary opacity-100"
                        : "bg-transparent opacity-0",
                    )}
                  />
                  <a
                    href={`#${entry.id}`}
                    className={cn(
                      "block text-[13px] leading-6 transition-all duration-200",
                      isActive
                        ? "font-medium text-primary"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                    style={{ paddingLeft: `${(entry.level - 2) * 12}px` }}
                  >
                    {entry.text}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </div>
  )
}

function MarkdownContent({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2({ children }) {
          const text = String(children)
          return (
            <h2
              id={slugify(text)}
              className="mb-3 mt-8 text-xl font-bold text-foreground first:mt-0"
            >
              {children}
            </h2>
          )
        },
        h3({ children }) {
          const text = String(children)
          return (
            <h3
              id={slugify(text)}
              className="mb-2 mt-6 text-lg font-semibold text-foreground"
            >
              {children}
            </h3>
          )
        },
        h4({ children }) {
          const text = String(children)
          return (
            <h4
              id={slugify(text)}
              className="mb-2 mt-4 text-base font-semibold text-foreground"
            >
              {children}
            </h4>
          )
        },
        p({ children }) {
          return (
            <p className="mb-4 leading-7 text-muted-foreground">{children}</p>
          )
        },
        a({ href, children }) {
          return (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              {children}
            </a>
          )
        },
        ul({ children }) {
          return (
            <ul className="mb-4 ml-1 list-inside list-disc space-y-1.5 text-muted-foreground marker:text-muted-foreground/50">
              {children}
            </ul>
          )
        },
        ol({ children }) {
          return (
            <ol className="mb-4 ml-1 list-inside list-decimal space-y-1.5 text-muted-foreground marker:text-muted-foreground/50">
              {children}
            </ol>
          )
        },
        li({ children }) {
          return <li className="leading-7">{children}</li>
        },
        strong({ children }) {
          const text = String(children)
          const definition = lookupGlossary(text)
          if (definition) {
            return (
              <Tooltip content={definition}>
                <strong className="font-semibold text-foreground">
                  {children}
                </strong>
              </Tooltip>
            )
          }
          return (
            <strong className="font-semibold text-foreground">{children}</strong>
          )
        },
        code({ className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || "")
          if (match) {
            const lang = match[1]
            if (lang === "mermaid") {
              return <MermaidDiagram chart={String(children).trim()} />
            }
            return (
              <CodeBlock
                code={String(children).trimEnd()}
                language={lang}
              />
            )
          }

          // Inline code
          return (
            <code
              className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-foreground"
              {...props}
            >
              {children}
            </code>
          )
        },
        pre({ children }) {
          // If CodeBlock/MermaidDiagram already handled the code child, pass through
          const child = Array.isArray(children) ? children[0] : children
          if (
            child &&
            typeof child === "object" &&
            "props" in child &&
            child.props?.className &&
            /language-/.test(child.props.className)
          ) {
            return <>{children}</>
          }
          // Plain code blocks without a language get basic styling
          return (
            <pre className="mb-4 overflow-x-auto rounded-lg bg-[#24292e] p-4 font-mono text-sm leading-6 text-gray-100">
              {children}
            </pre>
          )
        },
        blockquote({ children }) {
          return (
            <blockquote className="mb-4 border-l-4 border-primary/30 pl-4 italic text-muted-foreground">
              {children}
            </blockquote>
          )
        },
        table({ children }) {
          return (
            <div className="mb-4 overflow-x-auto">
              <table className="w-full text-sm">{children}</table>
            </div>
          )
        },
        th({ children }) {
          return (
            <th className="border-b border-border px-3 py-2 text-left font-semibold text-foreground">
              {children}
            </th>
          )
        },
        td({ children }) {
          return (
            <td className="border-b border-border/50 px-3 py-2 text-muted-foreground">
              {children}
            </td>
          )
        },
        hr() {
          return <hr className="my-6 border-border" />
        },
      }}
    >
      {content}
    </ReactMarkdown>
  )
}

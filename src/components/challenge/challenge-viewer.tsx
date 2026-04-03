import { useMemo, useState, type ReactNode } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CodeBlock } from "@/components/lesson/code-block"
import type { Challenge } from "@/types/learning"

interface ChallengeViewerProps {
  lessonTitle: string
  challenge: Challenge
  isCompleted: boolean
  referenceUrl?: string
  referenceLabel?: string
  onMarkComplete: () => void
  onBack: () => void
}

export function ChallengeViewer({
  lessonTitle,
  challenge,
  isCompleted,
  referenceUrl,
  referenceLabel,
  onMarkComplete,
  onBack,
}: ChallengeViewerProps) {
  const [copied, setCopied] = useState(false)
  const showStarterCode = Boolean(challenge.starterCode.trim())
  const showExpectedOutput = Boolean(challenge.expectedOutput.trim())
  const showHint = Boolean(challenge.hint.trim())
  const showSolution = Boolean(challenge.solution.trim())

  const instructions = useMemo(
    () => challenge.instructions.trim(),
    [challenge.instructions],
  )

  async function handleCopyStarterCode() {
    if (!challenge.starterCode.trim()) return
    try {
      await navigator.clipboard.writeText(challenge.starterCode)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="h-screen overflow-y-auto bg-[#080808] text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#080808]/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              variant="ghost"
              className="h-8 gap-1.5 text-xs text-gray-400 hover:bg-white/5 hover:text-white"
              onClick={onBack}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </Button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {lessonTitle}
              </p>
              <p className="text-xs text-gray-500">Challenge</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isCompleted && <Badge variant="success">Completed</Badge>}
            {referenceUrl && (
              <Button
                size="sm"
                variant="outline"
                className="hidden h-9 gap-1.5 border-white/10 bg-white/5 text-white hover:bg-white/10 sm:inline-flex"
                onClick={() => window.open(referenceUrl, "_blank", "noreferrer")}
              >
                <ExternalLink className="h-4 w-4" />
                {referenceLabel || "Official Docs"}
              </Button>
            )}
            {!isCompleted && (
              <Button
                size="sm"
                className="h-9 gap-2 bg-primary px-4 text-primary-foreground hover:bg-primary/90"
                onClick={onMarkComplete}
              >
                <CheckCircle2 className="h-4 w-4" />
                Mark Complete
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10">
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Instructions</h2>
          <div className="text-sm leading-7 text-gray-300">
            <MarkdownContent content={instructions} />
          </div>
        </section>

        {showStarterCode && (
          <ChallengePanel
            title="Starter Code"
            action={
              <Button
                size="sm"
                variant="ghost"
                className="h-8 gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 text-xs text-gray-300 hover:bg-white/10 hover:text-white"
                onClick={handleCopyStarterCode}
              >
                <Copy className="h-3.5 w-3.5" />
                {copied ? "Copied" : "Copy"}
              </Button>
            }
          >
            <CodeBlock code={challenge.starterCode} language="typescript" />
          </ChallengePanel>
        )}

        {showExpectedOutput && (
          <ChallengePanel title="Expected Output">
            <CodeBlock code={challenge.expectedOutput} language="text" />
          </ChallengePanel>
        )}

        {showHint && (
          <details className="group rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 open:bg-white/[0.05]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-white">
              <span>Show Hint</span>
              <ChevronDown className="h-4 w-4 text-gray-500 transition-transform group-open:rotate-180" />
            </summary>
            <div className="pt-3 text-sm leading-7 text-gray-300">
              <MarkdownContent content={challenge.hint} />
            </div>
          </details>
        )}

        {showSolution && (
          <details className="group rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 open:bg-white/[0.05]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-white">
              <span>Show Solution</span>
              <ChevronDown className="h-4 w-4 text-gray-500 transition-transform group-open:rotate-180" />
            </summary>
            <div className="pt-4">
              <CodeBlock code={challenge.solution} language="typescript" />
            </div>
          </details>
        )}
      </main>
    </div>
  )
}

function ChallengePanel({
  title,
  action,
  children,
}: {
  title: string
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {action}
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-1">
        <div className="rounded-[14px] bg-[#20232a] p-1">
          {children}
        </div>
      </div>
    </section>
  )
}

function MarkdownContent({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p({ children }) {
          return <p className="mb-4 leading-7 text-gray-300">{children}</p>
        },
        ul({ children }) {
          return (
            <ul className="mb-4 list-inside list-disc space-y-1.5 text-gray-300 marker:text-gray-500">
              {children}
            </ul>
          )
        },
        ol({ children }) {
          return (
            <ol className="mb-4 list-inside list-decimal space-y-1.5 text-gray-300 marker:text-gray-500">
              {children}
            </ol>
          )
        },
        li({ children }) {
          return <li className="leading-7">{children}</li>
        },
        strong({ children }) {
          return <strong className="font-semibold text-white">{children}</strong>
        },
        a({ href, children }) {
          return (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="text-primary underline underline-offset-4 hover:text-primary/80"
            >
              {children}
            </a>
          )
        },
        code({ children }) {
          return (
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.875em] text-white">
              {children}
            </code>
          )
        },
      }}
    >
      {content}
    </ReactMarkdown>
  )
}

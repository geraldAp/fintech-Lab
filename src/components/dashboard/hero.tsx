import { ExternalLink, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface HeroProps {
  totalLessons: number
  completedCount: number
  onStartLearning: () => void
}

export function Hero({ totalLessons, completedCount, onStartLearning }: HeroProps) {
  const percentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0

  return (
    <div className="py-4 sm:py-6 lg:py-8">
      <div>
        <div>
          <div className="mb-1 flex items-center gap-2 text-primary">
            <GraduationCap className="h-5 w-5" />
            <span className="text-sm font-medium">
              Fintech & Digital Payments Development
            </span>
          </div>
          <h1 className="mb-2 text-2xl font-bold tracking-tight text-foreground">
            Welcome to Fintech & Digital Payments Lab
          </h1>
          <p className="mb-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Learn backend development for fintech and digital payments with
            TypeScript first and NestJS as the primary framework on the default
            Express adapter.
          </p>

          <div className="mb-6 rounded-xl border border-primary/15 bg-primary/5 p-4 text-sm">
            <p className="font-medium text-foreground">
              Project note
            </p>
            <p className="mt-1 text-muted-foreground">
              This project draws motivation from{" "}
              <a
                href="https://beanbooks.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                BeanBooks
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              , built by{" "}
              <a
                href="https://nkasante.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                Nkasante
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              .
            </p>
            <p className="mt-2 text-muted-foreground">
              Find me at{" "}
              <a
                href="https://pgseyeram.com"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary hover:underline"
              >
                Pgseyeram
              </a>
              .
            </p>
          </div>

          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {completedCount} of {totalLessons} lessons completed
            </span>
            <span className="font-medium text-foreground">{percentage}%</span>
          </div>
          <Progress value={percentage} className="mb-6" />

          <Button
            onClick={onStartLearning}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {completedCount > 0 ? "Continue Learning" : "Start Learning"}
          </Button>
        </div>
      </div>
    </div>
  )
}

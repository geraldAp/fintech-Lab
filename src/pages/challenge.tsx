import { useParams, useNavigate, Navigate } from "react-router"
import { ChallengeViewer } from "@/components/challenge/challenge-viewer"
import { useProgress } from "@/lib/progress"
import { findLessonById, getNextLesson } from "@/lib/lessons"

export function ChallengePage() {
  const { lessonId } = useParams()
  const navigate = useNavigate()
  const { completedLessons, markComplete } = useProgress()
  const lesson = lessonId ? findLessonById(lessonId) : null

  if (!lesson) return <Navigate to="/" replace />
  if (!lesson.challenge) return <Navigate to={`/lesson/${lesson.id}`} replace />

  function handleMarkComplete() {
    markComplete(lesson!.id)
    const next = getNextLesson(lesson!)
    if (next) {
      navigate(`/lesson/${next.id}`)
    } else {
      navigate("/")
    }
  }

  return (
    <ChallengeViewer
      lessonTitle={lesson.title}
      challenge={lesson.challenge}
      isCompleted={completedLessons.includes(lesson.id)}
      referenceUrl={lesson.referenceUrl}
      referenceLabel={lesson.referenceLabel}
      onMarkComplete={handleMarkComplete}
      onBack={() => navigate(`/lesson/${lesson.id}`)}
    />
  )
}

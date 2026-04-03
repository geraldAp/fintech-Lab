import { useParams, useNavigate, Navigate } from "react-router"
import { LessonViewer } from "@/components/lesson/lesson-viewer"
import { useProgress } from "@/lib/progress"
import { findLessonById } from "@/lib/lessons"

export function LessonPage() {
  const { lessonId } = useParams()
  const navigate = useNavigate()
  const { completedLessons, markComplete } = useProgress()
  const lesson = lessonId ? findLessonById(lessonId) : null

  if (!lesson) return <Navigate to="/" replace />

  return (
    <LessonViewer
      lesson={lesson}
      isCompleted={completedLessons.includes(lesson.id)}
      onMarkComplete={() => markComplete(lesson.id)}
      onStartChallenge={
        lesson.challenge
          ? () => navigate(`/lesson/${lesson.id}/challenge`)
          : undefined
      }
    />
  )
}

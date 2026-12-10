import { Phase12Visual } from './Phase12Visuals'
import { Phase3Visual } from './Phase3Visuals'
import { Phase45Visual } from './Phase45Visuals'

interface LessonVisualProps {
  lessonId: string
}

export function LessonVisual({ lessonId }: LessonVisualProps) {
  if (
    lessonId.startsWith('s1-') ||
    lessonId.startsWith('s2-') ||
    lessonId.startsWith('s3-')
  ) {
    return <Phase12Visual lessonId={lessonId} />
  }
  if (lessonId.startsWith('s4-') || lessonId.startsWith('s5-')) {
    return <Phase3Visual lessonId={lessonId} />
  }
  return <Phase45Visual lessonId={lessonId} />
}

import { useEffect, useState } from 'react'

export interface UserProgress {
  completedLessons: string[]
  solvedCases: Record<string, string>
  bookmarks: string[]
}

const STORAGE_KEY = 'wiki-vibecode-progress-v1'

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  solvedCases: {},
  bookmarks: [],
}

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw) as Partial<UserProgress>
    return {
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons
        : [],
      solvedCases:
        parsed.solvedCases && typeof parsed.solvedCases === 'object'
          ? parsed.solvedCases
          : {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
    }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // ignore quota/private mode errors
    }
  }, [progress])

  const toggleLesson = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId)
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      }
    })
  }

  const selectCaseOption = (caseId: string, optionId: string) => {
    setProgress((prev) => ({
      ...prev,
      solvedCases: {
        ...prev.solvedCases,
        [caseId]: optionId,
      },
    }))
  }

  const resetCase = (caseId: string) => {
    setProgress((prev) => {
      const next = { ...prev.solvedCases }
      delete next[caseId]
      return { ...prev, solvedCases: next }
    })
  }

  const toggleBookmark = (key: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(key)
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((item) => item !== key)
          : [...prev.bookmarks, key],
      }
    })
  }

  const isBookmarked = (key: string) => progress.bookmarks.includes(key)

  const resetAll = () => setProgress(DEFAULT_PROGRESS)

  return {
    progress,
    toggleLesson,
    selectCaseOption,
    resetCase,
    toggleBookmark,
    isBookmarked,
    resetAll,
  }
}

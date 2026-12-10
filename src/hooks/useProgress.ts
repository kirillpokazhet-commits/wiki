import { useEffect, useState } from 'react'

export interface UserProgress {
  completedLessons: string[]
  checkedItems: string[]
  bookmarks: string[]
  personalNotes: Record<string, string>
}

const STORAGE_KEY = 'personal-dev-handbook-progress-v2'

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  checkedItems: [],
  bookmarks: [],
  personalNotes: {},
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
      checkedItems: Array.isArray(parsed.checkedItems) ? parsed.checkedItems : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      personalNotes:
        parsed.personalNotes && typeof parsed.personalNotes === 'object'
          ? parsed.personalNotes
          : {},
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
      // ignore storage errors in private mode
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

  const toggleChecklistItem = (itemId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedItems.includes(itemId)
      return {
        ...prev,
        checkedItems: exists
          ? prev.checkedItems.filter((id) => id !== itemId)
          : [...prev.checkedItems, itemId],
      }
    })
  }

  const resetChecklistItems = (itemIds: string[]) => {
    const setToClear = new Set(itemIds)
    setProgress((prev) => ({
      ...prev,
      checkedItems: prev.checkedItems.filter((id) => !setToClear.has(id)),
    }))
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

  const setNote = (stageId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      personalNotes: {
        ...prev.personalNotes,
        [stageId]: text,
      },
    }))
  }

  const resetAll = () => setProgress(DEFAULT_PROGRESS)

  return {
    progress,
    toggleLesson,
    toggleChecklistItem,
    resetChecklistItems,
    toggleBookmark,
    isBookmarked,
    setNote,
    resetAll,
  }
}

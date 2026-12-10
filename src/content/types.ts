export type StageLevelBadge =
  | 'Фундамент'
  | 'Вкус и дизайн'
  | 'ИИ и защита'
  | 'Боевые проекты'
  | 'Релиз и масштаб'

export interface CodeAnnotation {
  target: string
  meaning: string
}

export interface CodeWalkthrough {
  filePath: string
  caption: string
  code: string
  annotations: CodeAnnotation[]
}

export interface ComparisonTable {
  headers: [string, string, string, string?]
  rows: string[][]
}

export type LessonCrossLink =
  | { kind: 'stage'; targetId: string; lessonId?: string; label: string }
  | { kind: 'playbook'; targetId: string; label: string }
  | { kind: 'niche'; targetId: string; label: string }
  | { kind: 'hosting'; label: string }
  | { kind: 'languages'; label: string }
  | { kind: 'skill'; targetId: string; label: string }
  | { kind: 'rules'; label: string }
  | { kind: 'checklist'; targetId: string; label: string }

export interface StageLesson {
  id: string
  title: string
  readingMinutes: number
  summary: string
  /** Мостик из предыдущего шага — почему этот урок стоит именно здесь */
  buildsOn?: string
  /** Что этот урок открывает в следующем шаге */
  unlocksNext: string
  /** Поддерживает **жирный текст** и инлайн-код `code` */
  paragraphs: string[]
  keyPoints?: {
    title: string
    detail: string
  }[]
  codeWalkthrough?: CodeWalkthrough
  comparisonTable?: ComparisonTable
  callout?: {
    type: 'tip' | 'warning' | 'rule'
    title: string
    text: string
  }
  handsOnTask: {
    title: string
    steps: string[]
  }
  aiPrompt?: {
    label: string
    prompt: string
  }
  /** Прямые переходы к связанным инструкциям, нишам, скиллам, чек-листам и соседним урокам */
  relatedLinks?: LessonCrossLink[]
}

export interface CurriculumStage {
  id: string
  number: number
  phaseNumber: 1 | 2 | 3 | 4 | 5
  phaseTitle: string
  levelBadge: StageLevelBadge
  title: string
  shortTitle: string
  whyThisOrder: string
  goal: string
  projectOutcome: string
  milestoneProject: {
    title: string
    description: string
    deliverables: string[]
  }
  lessons: StageLesson[]
}

export type PlaybookCategory =
  | 'Контент и медиа'
  | 'Дизайн и мобилка'
  | 'Ведение и деплой'
  | 'Аварийка: если сломал'

export interface PlaybookStep {
  title: string
  action: string
  codeOrCommand?: string
}

export interface PlaybookGuide {
  id: string
  category: PlaybookCategory
  isEmergency?: boolean
  title: string
  whenToOpen: string
  timeEstimate: string
  whereToLook: string[]
  steps: PlaybookStep[]
  beforeAfter?: {
    file: string
    before: string
    after: string
    note: string
  }
  dontDo: string
  readyPrompt: string
  searchKeywords: string[]
}

export interface FolderBlueprintItem {
  path: string
  role: string
  editableNote: string
}

export interface NicheBlueprint {
  id: string
  name: string
  shortName: string
  marketExamples: string
  summary: string
  howTopProjectsWork: string[]
  recommendedStack: {
    frontend: string
    styling: string
    dataAndBackend: string
    hosting: string
  }
  whyThisStack: string
  folderBlueprint: FolderBlueprintItem[]
  commonMistakes: string[]
  kickoffPrompt: string
}

export interface ProgrammingLanguageCard {
  id: string
  name: string
  zone: 'Интерфейс (Frontend)' | 'Сервер и ИИ (Backend)' | 'Данные и БД' | 'Мобильные форматы'
  oneLineRole: string
  whereUsed: string
  howMuchToKnow: string
  fileExtensions: string
  miniExample: {
    caption: string
    code: string
  }
}

export interface HostingGuideCard {
  id: string
  name: string
  bestFor: string
  worksInRussia: string
  freeTier: string
  autoDeployFromGithub: string
  pros: string[]
  watchOut: string
}

export type SkillCategory =
  | 'Дизайн и интерфейс'
  | 'React, код и архитектура'
  | 'Диаграммы и визуал'
  | 'Тексты и редактура'
  | 'Бэкенд, базы и тесты'
  | 'Поиск скиллов и воркфлоу'

export interface CuratedSkill {
  id: string
  name: string
  category: SkillCategory
  sourceLabel: string
  installOrUseCommand: string
  whatItSolves: string
  whenToTrigger: string
  examplePrompt: string
  isBuiltIn?: boolean
}

export interface SkillDiscoverySource {
  id: string
  title: string
  urlOrCommand: string
  description: string
  safetyTip: string
}

export interface RuleTemplate {
  id: string
  title: string
  filePath: string
  whenToUse: string
  content: string
}

export interface ProjectChecklist {
  id: string
  title: string
  shortTitle: string
  subtitle: string
  items: {
    id: string
    label: string
    hint: string
  }[]
}

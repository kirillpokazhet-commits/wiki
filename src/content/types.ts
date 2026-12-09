export type TermCategory = 'files' | 'git' | 'deploy' | 'antigravity' | 'quotas' | 'scaling'

export interface GlossaryTerm {
  id: string
  simpleName: string
  term: string
  pronunciation?: string
  category: TermCategory
  shortExplanation: string
  figmaAnalogy: string
  promptExample: string
  searchKeywords: string[]
}

export type FileSafety = 'safe' | 'caution' | 'dont-touch' | 'secret'

export interface FileTreeNode {
  id: string
  name: string
  type: 'folder' | 'file'
  safety: FileSafety
  shortRole: string
  explanation: string
  figmaAnalogy: string
  canEdit: string
  relatedTermId?: string
  children?: FileTreeNode[]
}

export type CaseOptionStatus = 'optimal' | 'risky' | 'danger'

export interface CaseOption {
  id: string
  label: string
  status: CaseOptionStatus
  verdictTitle: string
  consequence: string
  why: string
}

export interface PracticeCase {
  id: string
  moduleId: string
  tag: string
  difficulty: 'Базовый' | 'Рабочий' | 'Продвинутый'
  title: string
  situation: string
  options: CaseOption[]
  proTip: string
  readyPrompt: string
}

export interface PromptItem {
  id: string
  category: 'Старт' | 'Дизайн и правки' | 'Git и деплой' | 'Antigravity' | 'Экономия квоты'
  title: string
  whenToUse: string
  prompt: string
}

export interface FigmaAnalogyRow {
  figma: string
  code: string
  termId?: string
}

export type EmbeddedWidgetId =
  | 'file-tree'
  | 'git-sandbox'
  | 'deploy-pipeline'
  | 'antigravity-workbench'
  | 'quota-advisor'
  | 'architecture-explorer'
  | 'launch-checklist'
  | 'emergency-triage'

export interface LessonBlock {
  id: string
  title: string
  readingMinutes: number
  /** Поддерживает вставки терминов формата [[termId|простое название]] */
  paragraphs: string[]
  callout?: {
    type: 'tip' | 'warning' | 'rule'
    title: string
    text: string
  }
  analogies?: FigmaAnalogyRow[]
  promptExample?: {
    label: string
    text: string
  }
  embedWidget?: EmbeddedWidgetId
}

export interface BookModule {
  id: string
  number: number
  title: string
  shortTitle: string
  subtitle: string
  status: 'ready' | 'planned'
  plannedStage?: string
  plannedTopics?: string[]
  plannedWidget?: string
  lessons: LessonBlock[]
  relatedCaseIds: string[]
}

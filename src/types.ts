export type FrameworkId =
  | 'first-principles'
  | 'premortem'
  | 'socratic'
  | 'devils-advocate'
  | '10-10-10'
  | 'steel-man'

export interface Framework {
  id: FrameworkId
  name: string
  tagline: string
  description: string
  steps: FrameworkStep[]
}

export interface FrameworkStep {
  id: string
  question: string
  hint: string
  followUp?: string
}

export interface ThinkingSession {
  id: string
  title: string
  frameworkId: FrameworkId
  responses: Record<string, string>
  synthesis: string
  duration: number
  currentStep: number
  createdAt: string
  completedAt?: string
}

export interface SessionStats {
  total: number
  completed: number
  inProgress: number
  frameworkCounts: Record<string, number>
  favoriteFramework: string | null
  streak: number
}

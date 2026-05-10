import type { ThinkingSession, SessionStats } from './types'

const KEY = 'thinking-companion-sessions'

export function getSessions(): ThinkingSession[] {
  try {
    const raw = localStorage.getItem(KEY)
    const sessions = raw ? JSON.parse(raw) : []
    return sessions.map((s: ThinkingSession) => ({
      synthesis: '',
      duration: 0,
      ...s,
    }))
  } catch {
    return []
  }
}

export function getSession(id: string): ThinkingSession | undefined {
  return getSessions().find((s) => s.id === id)
}

export function saveSession(session: ThinkingSession): void {
  const sessions = getSessions()
  const idx = sessions.findIndex((s) => s.id === session.id)
  if (idx >= 0) {
    sessions[idx] = session
  } else {
    sessions.unshift(session)
  }
  localStorage.setItem(KEY, JSON.stringify(sessions))
}

export function deleteSession(id: string): void {
  const sessions = getSessions().filter((s) => s.id !== id)
  localStorage.setItem(KEY, JSON.stringify(sessions))
}

export function createSession(
  title: string,
  frameworkId: string
): ThinkingSession {
  const session: ThinkingSession = {
    id: crypto.randomUUID(),
    title,
    frameworkId: frameworkId as ThinkingSession['frameworkId'],
    responses: {},
    synthesis: '',
    duration: 0,
    currentStep: 0,
    createdAt: new Date().toISOString(),
  }
  saveSession(session)
  return session
}

export function getStats(): SessionStats {
  const sessions = getSessions()
  const completed = sessions.filter((s) => !!s.completedAt)
  const inProgress = sessions.filter((s) => !s.completedAt)

  const frameworkCounts: Record<string, number> = {}
  for (const s of completed) {
    frameworkCounts[s.frameworkId] = (frameworkCounts[s.frameworkId] || 0) + 1
  }

  let favoriteFramework: string | null = null
  let maxCount = 0
  for (const [fw, count] of Object.entries(frameworkCounts)) {
    if (count > maxCount) { maxCount = count; favoriteFramework = fw }
  }

  const completedDates = completed
    .map((s) => new Date(s.completedAt!).toDateString())
    .filter((v, i, a) => a.indexOf(v) === i)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())

  let streak = 0
  const today = new Date()
  for (let i = 0; i < completedDates.length; i++) {
    const expected = new Date(today)
    expected.setDate(today.getDate() - i)
    if (completedDates[i] === expected.toDateString()) {
      streak++
    } else {
      break
    }
  }

  return {
    total: sessions.length,
    completed: completed.length,
    inProgress: inProgress.length,
    frameworkCounts,
    favoriteFramework,
    streak,
  }
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return '< 1 min'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  if (h === 0) return `${m} min`
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

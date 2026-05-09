import type { ThinkingSession } from './types'

const KEY = 'thinking-companion-sessions'

export function getSessions(): ThinkingSession[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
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
    currentStep: 0,
    createdAt: new Date().toISOString(),
  }
  saveSession(session)
  return session
}

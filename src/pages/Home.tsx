import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Plus, ArrowRight, BookOpen, Flame } from 'lucide-react'
import { getSessions, getStats, formatDuration } from '../storage'
import { useLocalizedFramework, useLocalizedFrameworks } from '../hooks/useLocalizedFrameworks'
import type { ThinkingSession, SessionStats } from '../types'

function StatCard({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

function StatsRow({ stats }: { stats: SessionStats }) {
  const { t } = useTranslation()
  const frameworks = useLocalizedFrameworks()
  const favFramework = stats.favoriteFramework
    ? frameworks.find((f) => f.id === stats.favoriteFramework)?.name ?? t('home.stats.noFavorite')
    : t('home.stats.noFavorite')

  return (
    <motion.div
      className="stats-row"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.4 }}
    >
      <StatCard value={stats.total} label={t('home.stats.sessions')} />
      <StatCard value={stats.completed} label={t('home.stats.completed')} />
      <StatCard
        value={stats.streak > 0 ? `${stats.streak}` : '—'}
        label={t('home.stats.streak')}
      />
      <div className="stat-card stat-card-wide">
        {stats.streak > 0 && <Flame size={14} color="var(--accent)" style={{ marginBottom: 2 }} />}
        <div className="stat-value stat-value-sm">{favFramework}</div>
        <div className="stat-label">{t('home.stats.favorite')}</div>
      </div>
    </motion.div>
  )
}

function SessionCard({ session }: { session: ThinkingSession }) {
  const { t } = useTranslation()
  const framework = useLocalizedFramework(session.frameworkId)
  return (
    <Link to={`/session/${session.id}`} className="card session-card" style={{ textDecoration: 'none' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3 className="session-card-title">{session.title || 'Untitled'}</h3>
        <div className="history-meta">
          <span className="framework-badge">{framework?.name}</span>
          <span className="dot">·</span>
          <span>{new Date(session.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          <span className="dot">·</span>
          <span className={session.completedAt ? 'status-done' : 'status-progress'}>
            {session.completedAt ? t('home.completed') : t('home.inProgress')}
          </span>
          {session.duration > 0 && (
            <>
              <span className="dot">·</span>
              <span className="duration-inline">{formatDuration(session.duration)}</span>
            </>
          )}
        </div>
        {session.synthesis && (
          <p className="session-synthesis-preview">{session.synthesis}</p>
        )}
      </div>
      <ArrowRight size={18} className="text-muted" style={{ flexShrink: 0 }} />
    </Link>
  )
}

export default function Home() {
  const { t } = useTranslation()
  const [sessions, setSessions] = useState<ThinkingSession[]>([])
  const [stats, setStats] = useState<SessionStats | null>(null)

  useEffect(() => {
    setSessions(getSessions())
    setStats(getStats())
  }, [])

  const recentSessions = sessions.slice(0, 3)
  const hasAny = sessions.length > 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="home-hero">
        <h1 className="title-xl">{t('app.tagline')}</h1>
        <p className="text-body text-muted home-subtitle">{t('home.subtitle')}</p>
        <Link to="/new" className="btn btn-accent btn-lg">
          <Plus size={20} />
          {t('nav.newSession')}
        </Link>
      </div>

      {stats && hasAny && <StatsRow stats={stats} />}

      <div className="home-sessions">
        {recentSessions.length > 0 ? (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="title-md" style={{ marginBottom: 0 }}>{t('home.recentThoughts')}</h2>
              <Link to="/history" className="btn btn-ghost" style={{ padding: '8px 14px', gap: '6px', display: 'inline-flex', alignItems: 'center', fontSize: '0.9rem' }}>
                {t('home.viewAll')}
                <ArrowRight size={15} />
              </Link>
            </div>
            <div className="flex-col gap-3">
              {recentSessions.map((session) => (
                <SessionCard key={session.id} session={session} />
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <BookOpen size={44} color="var(--border-focus)" style={{ margin: '0 auto 20px', display: 'block' }} />
            <p className="text-body mb-3" style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>{t('home.emptyTitle')}</p>
            <p className="text-muted">{t('home.emptySubtitle')}</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

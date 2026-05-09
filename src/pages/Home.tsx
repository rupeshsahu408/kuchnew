import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Plus, ArrowRight, BookOpen } from 'lucide-react'
import { getSessions } from '../storage'
import { useLocalizedFramework } from '../hooks/useLocalizedFrameworks'

function SessionCard({ session }: { session: ReturnType<typeof getSessions>[number] }) {
  const { t } = useTranslation()
  const framework = useLocalizedFramework(session.frameworkId)
  return (
    <Link to={`/session/${session.id}`} className="card session-card" style={{ textDecoration: 'none' }}>
      <div>
        <h3 className="session-card-title">{session.title || 'Untitled'}</h3>
        <p className="text-sm text-muted">
          {framework?.name}
          {' · '}
          {new Date(session.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
          {' · '}
          {session.completedAt ? t('home.completed') : t('home.inProgress')}
        </p>
      </div>
      <ArrowRight size={18} className="text-muted" style={{ flexShrink: 0 }} />
    </Link>
  )
}

export default function Home() {
  const { t } = useTranslation()
  const [sessions, setSessions] = useState(getSessions())

  useEffect(() => {
    setSessions(getSessions())
  }, [])

  const recentSessions = sessions.slice(0, 3)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="home-hero">
        <h1 className="title-xl">{t('app.tagline')}</h1>
        <p className="text-body text-muted home-subtitle">
          {t('home.subtitle')}
        </p>
        <Link to="/new" className="btn btn-accent btn-lg">
          <Plus size={20} />
          {t('nav.newSession')}
        </Link>
      </div>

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

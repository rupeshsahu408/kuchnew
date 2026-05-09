import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Trash2, ArrowRight, BookOpen } from 'lucide-react'
import { getSessions, deleteSession } from '../storage'
import { useLocalizedFramework } from '../hooks/useLocalizedFrameworks'
import type { ThinkingSession } from '../types'

function HistoryCard({ session, onDelete }: { session: ThinkingSession; onDelete: (id: string) => void }) {
  const { t } = useTranslation()
  const framework = useLocalizedFramework(session.frameworkId)

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (confirm(t('history.deleteConfirm'))) {
      onDelete(session.id)
    }
  }

  return (
    <Link to={`/session/${session.id}`} className="card session-card" style={{ textDecoration: 'none' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3 className="session-card-title">{session.title || 'Untitled'}</h3>
        <div className="history-meta">
          <span>{framework?.name}</span>
          <span className="dot">·</span>
          <span>{new Date(session.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          <span className="dot">·</span>
          <span className={session.completedAt ? 'status-done' : 'status-progress'}>
            {session.completedAt ? t('history.completed') : t('history.inProgress')}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3" style={{ flexShrink: 0 }}>
        <button
          onClick={handleDelete}
          className="btn btn-ghost delete-btn"
          title="Delete session"
          aria-label="Delete session"
        >
          <Trash2 size={16} />
        </button>
        <ArrowRight size={18} className="text-muted" />
      </div>
    </Link>
  )
}

export default function History() {
  const { t } = useTranslation()
  const [sessions, setSessions] = useState<ThinkingSession[]>([])

  useEffect(() => {
    setSessions(getSessions())
  }, [])

  const handleDelete = (id: string) => {
    deleteSession(id)
    setSessions(getSessions())
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '80px' }}
    >
      <div className="mb-10">
        <h1 className="title-lg">{t('history.title')}</h1>
        <p className="text-body text-muted">{t('history.subtitle')}</p>
      </div>

      {sessions.length > 0 ? (
        <div className="flex-col gap-3">
          {sessions.map((session, i) => (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <HistoryCard session={session} onDelete={handleDelete} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <BookOpen size={44} color="var(--border-focus)" style={{ margin: '0 auto 20px', display: 'block' }} />
          <p className="text-body mb-3" style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>
            {t('history.emptyTitle')}
          </p>
          <p className="text-muted mb-8">{t('history.emptySubtitle')}</p>
          <Link to="/new" className="btn btn-accent">
            {t('history.startSession')}
          </Link>
        </div>
      )}
    </motion.div>
  )
}

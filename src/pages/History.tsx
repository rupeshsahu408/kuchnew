import { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Trash2, ArrowRight, BookOpen, Search, X } from 'lucide-react'
import { getSessions, deleteSession, formatDuration } from '../storage'
import { useLocalizedFramework, useLocalizedFrameworks } from '../hooks/useLocalizedFrameworks'
import type { ThinkingSession } from '../types'

type StatusFilter = 'all' | 'completed' | 'inProgress'

function HistoryCard({ session, onDelete }: { session: ThinkingSession; onDelete: (id: string) => void }) {
  const { t } = useTranslation()
  const framework = useLocalizedFramework(session.frameworkId)

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (confirm(t('history.deleteConfirm'))) onDelete(session.id)
  }

  return (
    <Link to={`/session/${session.id}`} className="card session-card" style={{ textDecoration: 'none' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3 className="session-card-title">{session.title || 'Untitled'}</h3>
        <div className="history-meta">
          <span className="framework-badge">{framework?.name}</span>
          <span className="dot">·</span>
          <span>{new Date(session.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
          <span className="dot">·</span>
          <span className={session.completedAt ? 'status-done' : 'status-progress'}>
            {session.completedAt ? t('history.completed') : t('history.inProgress')}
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
      <div className="flex items-center gap-3" style={{ flexShrink: 0 }}>
        <button onClick={handleDelete} className="btn btn-ghost delete-btn" aria-label="Delete session">
          <Trash2 size={16} />
        </button>
        <ArrowRight size={18} className="text-muted" />
      </div>
    </Link>
  )
}

export default function History() {
  const { t } = useTranslation()
  const frameworks = useLocalizedFrameworks()
  const [sessions, setSessions] = useState<ThinkingSession[]>([])
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [frameworkFilter, setFrameworkFilter] = useState<string>('all')

  useEffect(() => { setSessions(getSessions()) }, [])

  const handleDelete = (id: string) => {
    deleteSession(id)
    setSessions(getSessions())
  }

  const filtered = useMemo(() => {
    return sessions.filter((s) => {
      const q = query.toLowerCase()
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        (s.synthesis || '').toLowerCase().includes(q) ||
        Object.values(s.responses).some((r) => r.toLowerCase().includes(q))

      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'completed' && !!s.completedAt) ||
        (statusFilter === 'inProgress' && !s.completedAt)

      const matchesFramework =
        frameworkFilter === 'all' || s.frameworkId === frameworkFilter

      return matchesQuery && matchesStatus && matchesFramework
    })
  }, [sessions, query, statusFilter, frameworkFilter])

  const hasFilters = query || statusFilter !== 'all' || frameworkFilter !== 'all'

  const clearFilters = () => {
    setQuery('')
    setStatusFilter('all')
    setFrameworkFilter('all')
  }

  const statusOptions: { value: StatusFilter; label: string }[] = [
    { value: 'all', label: t('history.filter.all') },
    { value: 'completed', label: t('history.filter.completed') },
    { value: 'inProgress', label: t('history.filter.inProgress') },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '80px' }}
    >
      <div className="mb-8">
        <h1 className="title-lg">{t('history.title')}</h1>
        <p className="text-body text-muted">{t('history.subtitle')}</p>
      </div>

      {sessions.length > 0 && (
        <div className="history-controls">
          <div className="search-wrap">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('history.search.placeholder')}
              className="search-input"
            />
            {query && (
              <button className="search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                <X size={14} />
              </button>
            )}
          </div>

          <div className="filter-pills">
            {statusOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setStatusFilter(opt.value)}
                className={`filter-pill ${statusFilter === opt.value ? 'active' : ''}`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <select
            value={frameworkFilter}
            onChange={(e) => setFrameworkFilter(e.target.value)}
            className="framework-select"
          >
            <option value="all">{t('history.filter.all')}</option>
            {frameworks.map((fw) => (
              <option key={fw.id} value={fw.id}>{fw.name}</option>
            ))}
          </select>

          {hasFilters && (
            <button onClick={clearFilters} className="btn btn-ghost clear-filters-btn">
              <X size={14} />
            </button>
          )}
        </div>
      )}

      <AnimatePresence mode="wait">
        {sessions.length === 0 ? (
          <motion.div key="empty-all" className="empty-state" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <BookOpen size={44} color="var(--border-focus)" style={{ margin: '0 auto 20px', display: 'block' }} />
            <p className="text-body mb-3" style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>
              {t('history.emptyTitle')}
            </p>
            <p className="text-muted mb-8">{t('history.emptySubtitle')}</p>
            <Link to="/new" className="btn btn-accent">{t('history.startSession')}</Link>
          </motion.div>
        ) : filtered.length === 0 ? (
          <motion.div key="empty-search" className="empty-state" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Search size={40} color="var(--border-focus)" style={{ margin: '0 auto 20px', display: 'block' }} />
            <p className="text-body mb-2" style={{ fontSize: '1.1rem', fontFamily: 'var(--font-serif)' }}>
              {t('history.search.noResults')}
            </p>
            <p className="text-muted mb-6">{t('history.search.noResultsHint')}</p>
            <button onClick={clearFilters} className="btn btn-outline">{t('history.filter.all')}</button>
          </motion.div>
        ) : (
          <motion.div key="list" className="flex-col gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="text-sm text-muted mb-2" style={{ textAlign: 'right' }}>
              {filtered.length} / {sessions.length}
            </p>
            {filtered.map((session, i) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <HistoryCard session={session} onDelete={handleDelete} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

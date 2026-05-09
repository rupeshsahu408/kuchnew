import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trash2, ArrowRight, BookOpen } from 'lucide-react'
import { getSessions, deleteSession } from '../storage'
import { getFramework } from '../frameworks'
import type { ThinkingSession } from '../types'

export default function History() {
  const [sessions, setSessions] = useState<ThinkingSession[]>([])

  useEffect(() => {
    setSessions(getSessions())
  }, [])

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this session? This cannot be undone.')) {
      deleteSession(id)
      setSessions(getSessions())
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.4 }}
      style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '64px' }}
    >
      <div className="mb-12">
        <h1 className="title-lg">History</h1>
        <p className="text-body text-muted">A record of your past thinking sessions.</p>
      </div>

      {sessions.length > 0 ? (
        <div className="flex-col gap-4">
          {sessions.map((session) => {
            const framework = getFramework(session.frameworkId)
            return (
              <Link 
                to={`/session/${session.id}`} 
                key={session.id} 
                className="card flex justify-between items-center" 
                style={{ textDecoration: 'none' }}
              >
                <div>
                  <h3 className="title-md" style={{ color: 'var(--text)', marginBottom: '4px' }}>
                    {session.title || 'Untitled Session'}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-muted">
                    <span>{framework?.name}</span>
                    <span style={{ opacity: 0.5 }}>•</span>
                    <span>{new Date(session.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    <span style={{ opacity: 0.5 }}>•</span>
                    <span style={{ color: session.completedAt ? 'var(--text)' : 'inherit' }}>
                      {session.completedAt ? 'Completed' : 'In Progress'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={(e) => handleDelete(e, session.id)}
                    className="btn btn-ghost"
                    style={{ padding: '8px', color: 'var(--danger)', opacity: 0.5 }}
                    title="Delete session"
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.5')}
                  >
                    <Trash2 size={18} />
                  </button>
                  <ArrowRight size={20} className="text-muted" />
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <div className="empty-state">
          <BookOpen size={48} color="var(--border-focus)" style={{ margin: '0 auto 24px' }} />
          <p className="text-body mb-4" style={{ fontSize: '1.25rem' }}>No sessions yet.</p>
          <p className="text-muted mb-8">Your history will appear here once you begin.</p>
          <Link to="/new" className="btn btn-accent">
            Start a Session
          </Link>
        </div>
      )}
    </motion.div>
  )
}

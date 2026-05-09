import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, ArrowRight, BookOpen } from 'lucide-react'
import { getSessions } from '../storage'
import { getFramework } from '../frameworks'

export default function Home() {
  const [sessions, setSessions] = useState(getSessions())

  useEffect(() => {
    setSessions(getSessions())
  }, [])

  const recentSessions = sessions.slice(0, 3)

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex-col gap-8"
    >
      <div className="text-center" style={{ margin: '80px 0 100px' }}>
        <h1 className="title-xl" style={{ marginBottom: '24px' }}>A quiet place for thought.</h1>
        <p className="text-body text-muted" style={{ maxWidth: '540px', margin: '0 auto 40px', fontSize: '1.25rem', lineHeight: 1.6 }}>
          Work through decisions, challenge your assumptions, and find clarity. Choose a framework and take your time.
        </p>
        <div className="flex justify-center mt-8">
          <Link to="/new" className="btn btn-accent" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
            <Plus size={20} />
            Begin a Session
          </Link>
        </div>
      </div>

      {recentSessions.length > 0 ? (
        <div className="mt-8" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="title-md" style={{ marginBottom: 0 }}>Recent Thoughts</h2>
            <Link to="/history" className="btn btn-ghost" style={{ padding: '8px 16px' }}>
              View All
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="flex-col gap-4">
            {recentSessions.map((session) => {
              const framework = getFramework(session.frameworkId)
              return (
                <Link to={`/session/${session.id}`} key={session.id} className="card" style={{ textDecoration: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 className="title-sm" style={{ color: 'var(--text)', marginBottom: '4px' }}>{session.title || 'Untitled Session'}</h3>
                    <p className="text-sm text-muted">
                      {framework?.name} {' • '}
                      {new Date(session.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      {' • '}
                      {session.completedAt ? 'Completed' : 'In Progress'}
                    </p>
                  </div>
                  <ArrowRight size={20} className="text-muted" />
                </Link>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="empty-state mt-8" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <BookOpen size={48} color="var(--border-focus)" style={{ margin: '0 auto 24px' }} />
          <p className="text-body mb-4" style={{ fontSize: '1.25rem' }}>The space is ready.</p>
          <p className="text-muted">When you're ready, start a new session to begin exploring your ideas.</p>
        </div>
      )}
    </motion.div>
  )
}

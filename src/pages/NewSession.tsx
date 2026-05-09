import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { frameworks } from '../frameworks'
import { createSession } from '../storage'
import type { FrameworkId } from '../types'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export default function NewSession() {
  const navigate = useNavigate()
  const [selectedFramework, setSelectedFramework] = useState<FrameworkId | null>(null)
  const [title, setTitle] = useState('')

  const handleStart = () => {
    if (!selectedFramework || !title.trim()) return
    const session = createSession(title.trim(), selectedFramework)
    navigate(`/session/${session.id}`)
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
      style={{ maxWidth: '800px', margin: '0 auto' }}
    >
      <div className="mb-8 text-center">
        <h1 className="title-lg">Choose a Framework</h1>
        <p className="text-body text-muted">Select a method for your thinking session.</p>
      </div>

      <div className="framework-grid mb-12">
        {frameworks.map((fw) => (
          <button
            key={fw.id}
            onClick={() => setSelectedFramework(fw.id)}
            className="card"
            style={{
              borderColor: selectedFramework === fw.id ? 'var(--accent)' : 'var(--border)',
              backgroundColor: selectedFramework === fw.id ? 'var(--bg)' : 'var(--bg-elevated)',
              boxShadow: selectedFramework === fw.id ? '0 0 0 1px var(--accent)' : 'none',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {selectedFramework === fw.id && (
              <div style={{ position: 'absolute', top: '16px', right: '16px', color: 'var(--accent)' }}>
                <CheckCircle2 size={20} />
              </div>
            )}
            <h3 className="title-md" style={{ color: selectedFramework === fw.id ? 'var(--accent)' : 'var(--text)' }}>
              {fw.name}
            </h3>
            <p className="text-sm" style={{ fontWeight: 500, marginBottom: '8px', color: 'var(--text)' }}>{fw.tagline}</p>
            <p className="text-sm text-muted">{fw.description}</p>
          </button>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: selectedFramework ? 1 : 0, height: selectedFramework ? 'auto' : 0 }}
        style={{ overflow: 'hidden' }}
      >
        <div className="card" style={{ padding: '32px', textAlign: 'center' }}>
          <h3 className="title-md mb-4">What are you thinking about?</h3>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Should I change jobs? or Designing the new product"
            style={{ width: '100%', maxWidth: '400px', marginBottom: '24px', textAlign: 'center' }}
            autoFocus={!!selectedFramework}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && selectedFramework && title.trim()) {
                handleStart()
              }
            }}
          />
          <div className="flex justify-center">
            <button 
              onClick={handleStart} 
              disabled={!title.trim()}
              className="btn btn-accent"
              style={{ opacity: title.trim() ? 1 : 0.5 }}
            >
              Start Session
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

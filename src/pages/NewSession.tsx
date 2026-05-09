import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { createSession } from '../storage'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useLocalizedFrameworks } from '../hooks/useLocalizedFrameworks'
import type { FrameworkId } from '../types'

export default function NewSession() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const frameworks = useLocalizedFrameworks()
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
      transition={{ duration: 0.45 }}
      style={{ maxWidth: '860px', margin: '0 auto' }}
    >
      <div className="mb-8 text-center">
        <h1 className="title-lg">{t('new.title')}</h1>
        <p className="text-body text-muted">{t('new.subtitle')}</p>
      </div>

      <div className="framework-grid mb-10">
        {frameworks.map((fw, i) => (
          <motion.button
            key={fw.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            onClick={() => setSelectedFramework(fw.id)}
            className={`card framework-card ${selectedFramework === fw.id ? 'selected' : ''}`}
          >
            {selectedFramework === fw.id && (
              <div className="framework-check">
                <CheckCircle2 size={18} />
              </div>
            )}
            <h3 className="framework-name">{fw.name}</h3>
            <p className="framework-tagline">{fw.tagline}</p>
            <p className="text-sm text-muted">{fw.description}</p>
          </motion.button>
        ))}
      </div>

      <motion.div
        initial={false}
        animate={{
          opacity: selectedFramework ? 1 : 0,
          height: selectedFramework ? 'auto' : 0,
          marginBottom: selectedFramework ? 32 : 0,
        }}
        transition={{ duration: 0.35 }}
        style={{ overflow: 'hidden' }}
      >
        <div className="start-card">
          <h3 className="title-md mb-5">{t('new.sessionPrompt')}</h3>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t('new.sessionPlaceholder')}
            className="session-title-input"
            autoFocus={!!selectedFramework}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && selectedFramework && title.trim()) handleStart()
            }}
          />
          <button
            onClick={handleStart}
            disabled={!title.trim()}
            className={`btn btn-accent btn-lg ${!title.trim() ? 'disabled' : ''}`}
          >
            {t('new.startSession')}
            <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

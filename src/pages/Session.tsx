import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { getSession, saveSession } from '../storage'
import { useLocalizedFramework } from '../hooks/useLocalizedFrameworks'
import type { ThinkingSession } from '../types'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronLeft, FileDown, Sparkles } from 'lucide-react'

function SynthesisBlock({
  session,
  onSave,
}: {
  session: ThinkingSession
  onSave: (text: string) => void
}) {
  const { t } = useTranslation()
  const [text, setText] = useState(session.synthesis || '')
  const [saved, setSaved] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleChange = (val: string) => {
    setText(val)
    setSaved(false)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      onSave(val)
      setSaved(true)
    }, 600)
  }

  return (
    <div className="synthesis-block">
      <div className="synthesis-header">
        <Sparkles size={16} color="var(--accent)" />
        <span className="synthesis-label">{t('session.synthesis.label')}</span>
        {saved && <span className="synthesis-saved">{t('session.synthesis.saved')}</span>}
      </div>
      <p className="synthesis-prompt">{t('session.synthesis.prompt')}</p>
      <textarea
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={t('session.synthesis.placeholder')}
        className="synthesis-textarea"
      />
    </div>
  )
}

function CompletionView({
  session,
  framework,
  onSynthesisSave,
}: {
  session: ThinkingSession
  framework: ReturnType<typeof useLocalizedFramework>
  onSynthesisSave: (text: string) => void
}) {
  const { t, i18n } = useTranslation()
  if (!framework) return null

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="completion-wrapper">
      <div className="completion-nav">
        <Link to="/history" className="btn btn-ghost back-link">
          <ChevronLeft size={18} />
          {t('session.backToHistory')}
        </Link>
        <button onClick={() => window.print()} className="btn btn-outline export-btn">
          <FileDown size={17} />
          {t('session.exportPdf')}
        </button>
      </div>

      <div className="completion-header">
        <CheckCircle2 size={44} color="var(--accent)" />
        <h1 className="title-xl completion-title">{session.title}</h1>
        <p className="text-muted">
          {framework.name} · {t('session.completedOn')}{' '}
          {new Date(session.completedAt!).toLocaleDateString(
            i18n.language === 'hi' ? 'hi-IN' : undefined,
            { day: 'numeric', month: 'long', year: 'numeric' }
          )}
        </p>
      </div>

      {/* Synthesis — always first, above the Q&A */}
      <SynthesisBlock session={session} onSave={onSynthesisSave} />

      <div className="completion-summary">
        {framework.steps.map((s, idx) => (
          <div key={s.id} className="qa-block">
            <div className="qa-step-label">{t('session.step')} {idx + 1}</div>
            <h3 className="qa-question">{s.question}</h3>
            {s.followUp && <p className="qa-followup">{s.followUp}</p>}
            <p className="qa-answer">
              {session.responses[s.id] || <span className="qa-empty">{t('session.noResponse')}</span>}
            </p>
          </div>
        ))}
      </div>

      {/* Print-only header */}
      <div className="print-header">
        <div className="print-brand">{t('pdf.poweredBy')}</div>
        <div className="print-meta">
          <strong>{session.title}</strong>
          <span>{framework.name}</span>
          <span>{new Date(session.completedAt!).toLocaleDateString()}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Session() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [session, setSession] = useState<ThinkingSession | null>(null)
  const [currentText, setCurrentText] = useState('')
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved')

  useEffect(() => {
    if (id) {
      const s = getSession(id)
      if (s) setSession(s)
      else navigate('/')
    }
  }, [id, navigate])

  const framework = useLocalizedFramework(session?.frameworkId || '')

  // Sync textarea when step changes
  useEffect(() => {
    if (session && framework) {
      const stepId = framework.steps[session.currentStep]?.id
      if (stepId) setCurrentText(session.responses[stepId] || '')
    }
  }, [session?.currentStep, framework?.id])

  // Auto-save response
  useEffect(() => {
    if (!session || !framework) return
    const stepId = framework.steps[session.currentStep]?.id
    if (!stepId) return
    if (currentText === (session.responses[stepId] || '')) return

    setSaveStatus('saving')
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current)
    saveTimeoutRef.current = setTimeout(() => {
      const updated = { ...session, responses: { ...session.responses, [stepId]: currentText } }
      saveSession(updated)
      setSession(updated)
      setSaveStatus('saved')
    }, 600)
    return () => { if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current) }
  }, [currentText])

  const handleSynthesisSave = (text: string) => {
    if (!session) return
    const updated = { ...session, synthesis: text }
    saveSession(updated)
    setSession(updated)
  }

  if (!session || !framework) {
    return <div className="container text-center" style={{ paddingTop: 80 }}><p className="text-muted">{t('session.loading')}</p></div>
  }

  if (session.completedAt) {
    return <CompletionView session={session} framework={framework} onSynthesisSave={handleSynthesisSave} />
  }

  const step = framework.steps[session.currentStep]
  const isLast = session.currentStep === framework.steps.length - 1
  const progress = ((session.currentStep) / framework.steps.length) * 100

  const handleNext = () => {
    if (!isLast) {
      const updated = { ...session, currentStep: session.currentStep + 1 }
      saveSession(updated)
      setSession(updated)
    } else {
      const stepId = framework.steps[session.currentStep].id
      const updated = {
        ...session,
        responses: { ...session.responses, [stepId]: currentText },
        completedAt: new Date().toISOString(),
      }
      saveSession(updated)
      setSession(updated)
    }
  }

  const handlePrev = () => {
    if (session.currentStep > 0) {
      const updated = { ...session, currentStep: session.currentStep - 1 }
      saveSession(updated)
      setSession(updated)
    }
  }

  return (
    <div className="session-layout">
      <aside className="step-indicator">
        <div className="step-session-title">{session.title}</div>
        <div className="step-framework-name">{framework.name}</div>
        <div className="steps-list">
          {framework.steps.map((s, idx) => {
            const isActive = idx === session.currentStep
            const isDone = idx < session.currentStep || (!!session.responses[s.id] && !isActive)
            return (
              <div key={s.id} className={`step-item ${isActive ? 'active' : ''} ${isDone && !isActive ? 'completed' : ''}`}>
                <div className="step-circle">{isDone && !isActive ? <Check size={12} /> : idx + 1}</div>
                <span className="step-label">
                  {s.question.length > 42 ? s.question.slice(0, 40) + '…' : s.question}
                </span>
              </div>
            )
          })}
        </div>
        <div className="progress-bar-wrap">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>
      </aside>

      <main className="session-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={session.currentStep}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.26 }}
            className="question-block"
          >
            <div className="step-counter">{t('session.step')} {session.currentStep + 1} / {framework.steps.length}</div>
            <h2 className="question-text">{step.question}</h2>
            <p className="hint-text">{step.hint}</p>
            {step.followUp && <p className="followup-text">{step.followUp}</p>}

            <textarea
              value={currentText}
              onChange={(e) => setCurrentText(e.target.value)}
              placeholder="…"
              className="response-textarea"
            />

            <div className="session-footer">
              <span className="save-indicator">
                {saveStatus === 'saving'
                  ? t('session.saving')
                  : <><Check size={13} /> {t('session.saved')}</>}
              </span>
              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  disabled={session.currentStep === 0}
                  className="btn btn-outline"
                  style={{ opacity: session.currentStep === 0 ? 0.4 : 1 }}
                >
                  <ArrowLeft size={16} />
                  {t('session.previous')}
                </button>
                <button onClick={handleNext} className="btn btn-accent">
                  {isLast ? t('session.finishSession') : t('session.nextStep')}
                  {!isLast && <ArrowRight size={16} />}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

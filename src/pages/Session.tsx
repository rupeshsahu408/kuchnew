import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getSession, saveSession } from '../storage'
import { getFramework } from '../frameworks'
import type { ThinkingSession } from '../types'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronLeft } from 'lucide-react'

export default function Session() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [session, setSession] = useState<ThinkingSession | null>(null)
  const [currentText, setCurrentText] = useState('')
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved')

  useEffect(() => {
    if (id) {
      const s = getSession(id)
      if (s) {
        setSession(s)
        const fw = getFramework(s.frameworkId)
        if (fw) {
          const stepId = fw.steps[s.currentStep]?.id
          if (stepId) {
            setCurrentText(s.responses[stepId] || '')
          }
        }
      } else {
        navigate('/')
      }
    }
  }, [id, navigate])

  const framework = session ? getFramework(session.frameworkId) : null

  // Auto-save logic
  useEffect(() => {
    if (!session || !framework) return
    
    const stepId = framework.steps[session.currentStep]?.id
    if (!stepId) return

    if (currentText !== (session.responses[stepId] || '')) {
      setSaveStatus('saving')
      
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }

      saveTimeoutRef.current = setTimeout(() => {
        const updatedSession = {
          ...session,
          responses: {
            ...session.responses,
            [stepId]: currentText
          }
        }
        saveSession(updatedSession)
        setSession(updatedSession)
        setSaveStatus('saved')
      }, 500)
    }

    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current)
    }
  }, [currentText, session, framework])

  if (!session || !framework) return <div className="page container text-center"><p>Loading session...</p></div>

  const step = framework.steps[session.currentStep]
  const isFinished = session.completedAt != null

  const handleNext = () => {
    if (session.currentStep < framework.steps.length - 1) {
      const nextStep = session.currentStep + 1
      const nextStepId = framework.steps[nextStep].id
      
      const updatedSession = { ...session, currentStep: nextStep }
      saveSession(updatedSession)
      setSession(updatedSession)
      setCurrentText(updatedSession.responses[nextStepId] || '')
    } else {
      const updatedSession = { 
        ...session, 
        completedAt: new Date().toISOString() 
      }
      saveSession(updatedSession)
      setSession(updatedSession)
    }
  }

  const handlePrev = () => {
    if (session.currentStep > 0) {
      const prevStep = session.currentStep - 1
      const prevStepId = framework.steps[prevStep].id
      
      const updatedSession = { ...session, currentStep: prevStep }
      saveSession(updatedSession)
      setSession(updatedSession)
      setCurrentText(updatedSession.responses[prevStepId] || '')
    }
  }

  if (isFinished) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="container"
        style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '64px' }}
      >
        <Link to="/history" className="btn btn-ghost mb-8" style={{ display: 'inline-flex', padding: 0 }}>
          <ChevronLeft size={20} />
          Back to History
        </Link>
        
        <div className="text-center mb-12">
          <CheckCircle2 size={48} color="var(--accent)" style={{ margin: '0 auto 24px' }} />
          <h1 className="title-xl" style={{ marginBottom: '8px' }}>{session.title}</h1>
          <p className="text-body text-muted">Completed {new Date(session.completedAt!).toLocaleDateString()}</p>
        </div>

        <div className="completion-summary">
          {framework.steps.map((s, idx) => (
            <div key={s.id} className="qa-block">
              <div style={{ color: 'var(--accent)', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '8px' }}>
                Step {idx + 1}
              </div>
              <h3 className="qa-question">{s.question}</h3>
              <p className="qa-answer">{session.responses[s.id] || <span style={{ fontStyle: 'italic', opacity: 0.5 }}>No response provided.</span>}</p>
            </div>
          ))}
        </div>
      </motion.div>
    )
  }

  return (
    <div className="session-layout">
      <aside className="step-indicator">
        <h3 className="title-sm" style={{ marginBottom: '8px', fontSize: '1rem' }}>{session.title}</h3>
        {framework.steps.map((s, idx) => {
          const isActive = idx === session.currentStep
          const isCompleted = idx < session.currentStep || !!session.responses[s.id]
          
          return (
            <div key={s.id} className={`step-item ${isActive ? 'active' : ''} ${isCompleted && !isActive ? 'completed' : ''}`}>
              <div className="step-circle">
                {isCompleted && !isActive ? <Check size={14} /> : idx + 1}
              </div>
              <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {s.id.charAt(0).toUpperCase() + s.id.slice(1).replace('-', ' ')}
              </span>
            </div>
          )
        })}
      </aside>

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={session.currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            style={{ display: 'flex', flexDirection: 'column', minHeight: '500px' }}
          >
            <div className="mb-8">
              <h2 className="title-lg" style={{ lineHeight: 1.3, marginBottom: '16px' }}>{step.question}</h2>
              <p className="text-body text-muted" style={{ fontSize: '1.125rem' }}>{step.hint}</p>
              {step.followUp && (
                <p className="text-body text-muted mt-2" style={{ fontStyle: 'italic' }}>{step.followUp}</p>
              )}
            </div>

            <textarea
              value={currentText}
              onChange={(e) => setCurrentText(e.target.value)}
              placeholder="Start writing..."
              style={{
                flex: 1,
                minHeight: '300px',
                fontSize: '1.125rem',
                lineHeight: 1.6,
                padding: '24px',
                border: 'none',
                boxShadow: 'inset 0 0 0 1px var(--border)',
                backgroundColor: 'var(--bg-elevated)',
                marginBottom: '24px',
                fontFamily: 'var(--font-serif)',
                color: 'var(--text)'
              }}
            />

            <div className="flex justify-between items-center">
              <div>
                <span className="text-sm text-muted" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {saveStatus === 'saving' ? (
                    <>Saving...</>
                  ) : (
                    <><Check size={14} /> Saved</>
                  )}
                </span>
              </div>
              
              <div className="flex gap-4">
                <button
                  onClick={handlePrev}
                  disabled={session.currentStep === 0}
                  className="btn btn-outline"
                  style={{ opacity: session.currentStep === 0 ? 0.5 : 1 }}
                >
                  <ArrowLeft size={18} />
                  Previous
                </button>
                <button
                  onClick={handleNext}
                  className="btn btn-accent"
                >
                  {session.currentStep === framework.steps.length - 1 ? 'Finish Session' : 'Next Step'}
                  {session.currentStep !== framework.steps.length - 1 && <ArrowRight size={18} />}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

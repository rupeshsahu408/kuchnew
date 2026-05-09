import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Home from './pages/Home'
import NewSession from './pages/NewSession'
import Session from './pages/Session'
import History from './pages/History'
import { BookOpen, Clock, Moon, Sun, Globe } from 'lucide-react'
import './index.css'

function Layout({ children }: { children: React.ReactNode }) {
  const { t, i18n } = useTranslation()
  const [dark, setDark] = useState(() => localStorage.getItem('tc-theme') === 'dark')
  const [langOpen, setLangOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    localStorage.setItem('tc-theme', dark ? 'dark' : 'light')
  }, [dark])

  const toggleLang = (lang: string) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('tc-language', lang)
    setLangOpen(false)
  }

  return (
    <div className="page">
      <header className="container header">
        <Link to="/" className="header-brand">
          <BookOpen size={22} color="var(--accent)" />
          {t('app.name')}
        </Link>
        <nav className="header-nav">
          <div className="lang-picker">
            <button
              className="btn btn-ghost icon-btn"
              onClick={() => setLangOpen((o) => !o)}
              title="Language"
              aria-label="Select language"
            >
              <Globe size={18} />
            </button>
            {langOpen && (
              <div className="lang-dropdown">
                <button
                  className={`lang-option ${i18n.language === 'en' ? 'active' : ''}`}
                  onClick={() => toggleLang('en')}
                >
                  EN — English
                </button>
                <button
                  className={`lang-option ${i18n.language === 'hi' ? 'active' : ''}`}
                  onClick={() => toggleLang('hi')}
                >
                  HI — हिन्दी
                </button>
              </div>
            )}
          </div>
          <button
            className="btn btn-ghost icon-btn"
            onClick={() => setDark((d) => !d)}
            title={dark ? 'Light mode' : 'Dark mode'}
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link to="/history" className="btn btn-ghost" style={{ padding: '8px 14px', gap: '6px', display: 'inline-flex', alignItems: 'center' }}>
            <Clock size={17} />
            {t('nav.history')}
          </Link>
        </nav>
      </header>
      <main className="container" style={{ flex: 1 }}>
        {children}
      </main>
      <footer className="footer">
        {t('pdf.poweredBy')}
      </footer>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<NewSession />} />
          <Route path="/session/:id" element={<Session />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App

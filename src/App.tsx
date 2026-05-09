import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import NewSession from './pages/NewSession'
import Session from './pages/Session'
import History from './pages/History'
import { BookOpen, Clock } from 'lucide-react'
import './index.css'

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="page">
      <header className="container" style={{ marginBottom: '48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text)', fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 600 }}>
          <BookOpen size={24} color="var(--accent)" />
          Thinking Companion
        </Link>
        <nav style={{ display: 'flex', gap: '16px' }}>
          <Link to="/history" className="btn btn-ghost" style={{ padding: '8px 12px' }}>
            <Clock size={18} />
            History
          </Link>
        </nav>
      </header>
      <main className="container" style={{ flex: 1 }}>
        {children}
      </main>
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

import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Nav from './components/Nav'
import DynamicBg from './components/DynamicBg'
import AIAssistant from './components/AIAssistant'
import Home from './pages/Home'
import Manifesto from './pages/Manifesto'
import OS from './pages/OS'
import Lab from './pages/Lab'
import Journal from './pages/Journal'
import About from './pages/About'
import Admin from './pages/Admin'
import WorkDetail from './pages/WorkDetail'
import NotFound from './pages/NotFound'
import Plan001 from './pages/Plan001'

export default function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('portfolio_config_v4') || '{}')
      if (saved._theme) setTheme(saved._theme)
    } catch (e) {}
  }, [])

  function handleThemeToggle() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    try {
      const saved = JSON.parse(localStorage.getItem('portfolio_config_v4') || '{}')
      saved._theme = next
      localStorage.setItem('portfolio_config_v4', JSON.stringify(saved))
    } catch (e) {}
  }

  const bg = theme === 'dark' ? '#0D1117' : '#FAF9F6'

  return (
    <div className="min-h-screen" style={{ background: bg }}>
      <DynamicBg theme={theme} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Nav theme={theme} onThemeToggle={handleThemeToggle} />
        <Routes>
          {/* Main narrative line: Home → Manifesto → OS → Lab → Journal → About */}
          <Route path="/" element={<Home theme={theme} />} />
          <Route path="/manifesto" element={<Manifesto theme={theme} />} />
          <Route path="/os" element={<OS theme={theme} />} />
          <Route path="/plan" element={<Plan001 theme={theme} />} />
          <Route path="/lab" element={<Lab theme={theme} />} />
          <Route path="/journal" element={<Journal theme={theme} />} />
          <Route path="/about" element={<About theme={theme} />} />

          {/* Admin */}
          <Route path="/admin" element={<Admin theme={theme} />} />

          {/* Work detail (legacy support) */}
          <Route path="/works/:id" element={<WorkDetail theme={theme} />} />
          <Route path="/lab/:id" element={<WorkDetail theme={theme} />} />

          {/* 301 redirects for old routes */}
          <Route path="/personal" element={<Navigate to="/" replace />} />
          <Route path="/works" element={<Navigate to="/lab" replace />} />
          <Route path="/whitepaper" element={<Navigate to="/os" replace />} />
          <Route path="/architecture" element={<Navigate to="/os" replace />} />
          <Route path="/journey" element={<Navigate to="/" replace />} />
          <Route path="/library" element={<Navigate to="/journal" replace />} />
          <Route path="/reading" element={<Navigate to="/journal" replace />} />
          <Route path="/exercise" element={<Navigate to="/journal" replace />} />
          <Route path="/connect" element={<Navigate to="/about" replace />} />
          <Route path="/content-ops" element={<Navigate to="/lab" replace />} />
          <Route path="/hub" element={<Navigate to="/lab" replace />} />
          <Route path="/hub/ops" element={<Navigate to="/lab" replace />} />

          {/* 404 */}
          <Route path="*" element={<NotFound theme={theme} />} />
        </Routes>

        <AIAssistant theme={theme} />
      </div>
    </div>
  )
}

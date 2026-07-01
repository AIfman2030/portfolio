import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import DynamicBg from './components/DynamicBg'
import AIAssistant from './components/AIAssistant'
import Landing from './pages/Landing'
import HomeNew from './pages/HomeNew'
import PersonalHome from './pages/PersonalHome'
import Works from './pages/Works'
import WorkDetail from './pages/WorkDetail'
import Connect from './pages/Connect'
import Reading from './pages/Reading'
import Manifesto from './pages/Manifesto'
import AIfmanOS from './pages/AIfmanOS'
import Exercise from './pages/Exercise'
import Admin from './pages/Admin'

import Journey from './pages/Journey'
import ContentOps from './pages/ContentOps'
import Hub from './pages/Hub'
import HubOps from './pages/HubOps'
import Library from './pages/Library'
import WhitePaper from './pages/WhitePaper'
import NotFound from './pages/NotFound'

export default function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('site_config_v2') || '{}')
      if (saved._theme) setTheme(saved._theme)
    } catch (e) {}
  }, [])

  function handleThemeToggle() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    try {
      const saved = JSON.parse(localStorage.getItem('site_config_v2') || '{}')
      saved._theme = next
      localStorage.setItem('site_config_v2', JSON.stringify(saved))
    } catch (e) {}
  }

  const bg = theme === 'dark' ? '#0D1117' : '#FAF9F6'

  return (
    <div className="min-h-screen" style={{ background: bg }}>
      <DynamicBg theme={theme} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Nav
          theme={theme}
          onThemeToggle={handleThemeToggle}
        />
        <Routes>
          {/* Entry — landing with dual split */}
          <Route path="/" element={<Landing theme={theme} />} />

          {/* OS line (product mode) */}
          <Route path="/os" element={<HomeNew theme={theme} />} />
          <Route path="/manifesto" element={<Manifesto theme={theme} />} />
          <Route path="/architecture" element={<AIfmanOS theme={theme} />} />
          <Route path="/library" element={<Library theme={theme} />} />

          {/* Personal line (founder mode) */}
          <Route path="/personal" element={<PersonalHome theme={theme} />} />
          <Route path="/reading" element={<Reading theme={theme} />} />
          <Route path="/exercise" element={<Exercise theme={theme} />} />
          <Route path="/works" element={<Works theme={theme} />} />
          <Route path="/works/:id" element={<WorkDetail theme={theme} />} />
          <Route path="/connect" element={<Connect theme={theme} />} />

          {/* Admin */}
          <Route path="/admin" element={<Admin theme={theme} />} />

          {/* Legacy routes — accessible via direct URL */}
          <Route path="/journey" element={<Journey theme={theme} />} />
          <Route path="/labs" element={<Works theme={theme} />} />
          <Route path="/content-ops" element={<ContentOps theme={theme} />} />
          <Route path="/hub" element={<Hub theme={theme} />} />
          <Route path="/hub/ops" element={<HubOps theme={theme} />} />
          <Route path="/whitepaper" element={<WhitePaper theme={theme} />} />
          <Route path="*" element={<NotFound theme={theme} />} />
        </Routes>
        
        <AIAssistant theme={theme} />
      </div>
    </div>
  )
}

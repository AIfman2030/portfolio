import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Play, Zap } from 'lucide-react'
import { getConfig } from '../config/siteConfig'

function Dashboard({ config, theme }) {
  const isDark = theme === 'dark'
  const accent = config.theme?.primaryColor || '#2D6A4F'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const cardBg = isDark ? '#161B22' : '#FFFFFF'

  const dashboard = config.dashboard || {}
  const reading = config.reading?.overview || {}
  const exercise = config.exercise?.stats || {}
  const works = (config.works?.items || []).filter(w => w.enabled !== false)

  const metrics = [
    { label: '阅读', value: reading.total || 0, suffix: '本', icon: '📚', color: '#6366F1' },
    { label: '运动', value: exercise.streak || 0, suffix: '天', icon: '🏃', color: '#10B981' },
    { label: '输出', value: dashboard.outputs || 0, suffix: '篇', icon: '✍️', color: '#F59E0B' },
    { label: 'AI实验', value: works.length, suffix: '个', icon: '🤖', color: '#8B5CF6' },
    { label: '行走', value: dashboard.cities || 0, suffix: '座城市', icon: '📍', color: '#EC4899' },
    { label: '白皮书', value: dashboard.whitepaper || 'v0.1', suffix: '', icon: '📖', color: accent },
  ]

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-3 text-xs font-medium"
          style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
          AIfman Dashboard
        </div>
        <p className="text-sm" style={{ color: muted }}>
          {dashboard.subtitle || 'AIfman OS 正在运行'}
        </p>
      </div>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
        {metrics.map((m) => (
          <div key={m.label}
            className="rounded-xl p-4 text-center transition-all hover:-translate-y-1"
            style={{ background: cardBg, border: `1px solid ${border}` }}>
            <div className="text-2xl mb-2">{m.icon}</div>
            <div className="text-xl md:text-2xl font-bold" style={{ color: m.color }}>
              {m.value}{m.suffix}
            </div>
            <div className="text-xs mt-1" style={{ color: muted }}>{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function HomeNew({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()

  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const accent = config.theme?.primaryColor || '#2D6A4F'
  const heroConfig = config.hero || {}

  return (
    <div style={{ background: bg }}>
      {/* ==================================================== */}
      {/* HERO — 一屏定调 */}
      {/* ==================================================== */}
      <section className="relative flex flex-col items-center justify-center text-center px-4 sm:px-6"
        style={{ minHeight: '90svh', paddingTop: '6rem' }}>

        {/* Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-sm font-medium animate-in fade-in"
          style={{
            background: isDark ? 'rgba(45,106,79,0.12)' : 'rgba(45,106,79,0.06)',
            border: `1px solid ${isDark ? 'rgba(45,106,79,0.2)' : 'rgba(45,106,79,0.1)'}`,
            color: accent,
          }}>
          {heroConfig.tag || '甘肃深山 → AI 自由职业'}
        </div>

        {/* Main statement */}
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold max-w-3xl leading-tight mb-4"
          style={{ color: text }}>
          {heroConfig.heroStatement || '重新设计 AI 时代的人生'}
        </h1>

        {/* Subtitle / OS identity */}
        <p className="text-base md:text-lg mb-2" style={{ color: muted }}>
          {heroConfig.osTagline || 'AIfman OS'}
        </p>
        <p className="text-sm mb-10" style={{ color: muted }}>
          {heroConfig.osSubtitle || 'AI 时代的人生操作系统'}
        </p>

        {/* Three buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          <Link to="/manifesto"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all hover:shadow-lg"
            style={{ background: accent, color: '#FFFFFF' }}>
            <BookOpen size={16} />
            {heroConfig.btnPrimary || '阅读白皮书'}
          </Link>
          <Link to="/journey"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border transition-all"
            style={{ borderColor: isDark ? '#30363D' : '#E8E5DF', color: muted }}>
            <Play size={16} />
            {heroConfig.btnSecondary || '我的故事'}
          </Link>
          <Link to="/os"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border transition-all"
            style={{ borderColor: isDark ? '#30363D' : '#E8E5DF', color: muted }}>
            <Zap size={16} />
            {heroConfig.btnTertiary || '开始体验'}
          </Link>
        </div>

        {/* Scroll hint */}
        <div className="animate-bounce mb-8">
          <ArrowRight size={16} style={{ color: muted, transform: 'rotate(90deg)' }} />
        </div>
      </section>

      {/* ==================================================== */}
      {/* DASHBOARD — OS 正在运行的证明 */}
      {/* ==================================================== */}
      <section className="pb-16 md:pb-24 px-4 sm:px-6">
        <Dashboard config={config} theme={theme} />
      </section>

      {/* ==================================================== */}
      {/* FOOTER — 轻量版权 */}
      {/* ==================================================== */}
      <section className="py-8 px-4 sm:px-6 text-center" style={{ borderTop: `1px solid ${isDark ? '#30363D' : '#E8E5DF'}` }}>
        <p className="text-xs" style={{ color: muted }}>
          {config.about?.copyright || `© ${new Date().getFullYear()} ${heroConfig.brandName || 'AIfman'}. All rights reserved.`}
        </p>
      </section>
    </div>
  )
}

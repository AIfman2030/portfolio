import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Brain, Beaker, ArrowDown } from 'lucide-react'
import { getConfig } from '../config/siteConfig'

// ===== Dashboard mini =====
function DashboardMini({ config, theme }) {
  const isDark = theme === 'dark'
  const accent = config.theme?.primaryColor || '#2D6A4F'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const cardBg = isDark ? '#161B22' : '#FFFFFF'

  const dashboard = config.dashboard || {}
  const reading = config.reading?.overview || {}
  const exercise = config.exercise?.stats || {}
  const lab = config.lab || {}
  const featuredCount = (lab.featured || []).length

  const metrics = [
    { label: '阅读', value: reading.total || 0, suffix: '本', icon: '📚', color: '#6366F1' },
    { label: '运动', value: exercise.streak || 0, suffix: '天', icon: '🏃', color: '#10B981' },
    { label: '输出', value: dashboard.outputs || 0, suffix: '篇', icon: '✍️', color: '#F59E0B' },
    { label: 'Lab', value: featuredCount, suffix: '个产品', icon: '🤖', color: '#8B5CF6' },
    { label: '行走', value: dashboard.cities || 0, suffix: '座城市', icon: '📍', color: '#EC4899' },
    { label: 'OS', value: dashboard.whitepaper || 'v0.1', suffix: '', icon: '📖', color: accent },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-3 text-xs font-medium"
          style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
          AIfman OS 正在运行
        </div>
        <p className="text-sm" style={{ color: muted }}>
          这不是网站数据。这是创始人运行 AIfman OS 的实时状态。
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

export default function Home({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()

  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const cardBg = isDark ? '#161B22' : '#FFFFFF'
  const accent = config.theme?.primaryColor || '#2D6A4F'
  const hero = config.hero || {}
  const lab = config.lab || {}

  // ===== Screen 1: Hero =====
  const heroSection = (
    <section className="relative flex flex-col items-center justify-center text-center px-4 sm:px-6"
      style={{ minHeight: '92svh', paddingTop: '4rem' }}>
      <img src="/aifman-logo.jpg" alt="AIfman"
        className="w-20 h-20 md:w-28 md:h-28 rounded-full mx-auto mb-8 object-cover"
        style={{ border: `2px solid ${border}` }} />

      <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold max-w-3xl leading-tight mb-6"
        style={{ color: text }}>
        {hero.heroStatement || '重新设计 AI 时代的人生'}
      </h1>

      <p className="text-lg md:text-xl mb-2 font-medium" style={{ color: text }}>
        {hero.osTagline || 'AIfman'}
      </p>
      <p className="text-sm md:text-base mb-12" style={{ color: muted }}>
        {hero.osSubtitle || 'AI 时代的人生操作系统'}
      </p>

      <div className="flex flex-wrap justify-center gap-3 mb-16">
        <Link to="/manifesto"
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all hover:shadow-lg"
          style={{ background: accent, color: '#FFFFFF' }}>
          <BookOpen size={16} />
          {hero.btnPrimary || '阅读白皮书'}
        </Link>
        <Link to="/os"
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
          style={{ borderColor: border, color: muted }}>
          <Brain size={16} />
          {hero.btnSecondary || '探索 AIfman OS'}
        </Link>
        <Link to="/lab"
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
          style={{ borderColor: border, color: muted }}>
          <Beaker size={16} />
          {hero.btnTertiary || '进入 Lab'}
        </Link>
      </div>

      <div className="animate-bounce">
        <ArrowDown size={16} style={{ color: muted }} />
      </div>
    </section>
  )

  // ===== Screen 2: What is AIfman? =====
  const ecosystem = [
    {
      title: 'Founder',
      en: '人',
      desc: 'AIfman OS 的第一位实践者。不是网红，不是 AI 博主。分享成长、阅读、思考与实践。',
      icon: '👤',
      link: '/about',
    },
    {
      title: 'AIfman OS',
      en: '思想',
      desc: '一套人生操作系统。不是软件，是帮助普通人在 AI 时代重新设计人生的方法论。',
      icon: '🧠',
      link: '/os',
    },
    {
      title: 'AIfman Lab',
      en: '实践',
      desc: '所有产品都在这里。AIfman Write、AIfman Video、AIfman Rap。工具只是实践方式。',
      icon: '⚗️',
      link: '/lab',
    },
  ]

  const whatIsSection = (
    <section className="py-20 md:py-32 px-4 sm:px-6" style={{ borderTop: `1px solid ${border}` }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3 text-center" style={{ color: text }}>
          What is AIfman?
        </h2>
        <p className="text-sm md:text-base text-center mb-12" style={{ color: muted }}>
          一个品牌，三个组成部分。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ecosystem.map((e) => (
            <Link key={e.title} to={e.link}
              className="group rounded-2xl p-8 transition-all hover:-translate-y-1 hover:shadow-xl"
              style={{ background: cardBg, border: `1px solid ${border}` }}>
              <div className="text-4xl mb-4">{e.icon}</div>
              <div className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: accent }}>
                {e.en}
              </div>
              <h3 className="font-serif text-xl font-bold mb-3" style={{ color: text }}>
                {e.title}
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: muted }}>
                {e.desc}
              </p>
              <div className="flex items-center gap-1 text-sm font-medium transition-all group-hover:gap-2"
                style={{ color: accent }}>
                了解更多 <ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )

  // ===== Screen 3: Journey =====
  const journeyPoints = [
    { time: '童年', title: '甘肃深山', desc: '放牛、捡粪、烧土豆。靠读书走出大山。' },
    { time: '大学', title: '考入大学', desc: '从田埂走到书桌。第一代大学生。' },
    { time: '职场', title: '互联网从业', desc: '经历了行业起伏，开始思考人生公式。' },
    { time: 'GPT', title: 'AI 浪潮', desc: '被 AI 潮流影响的三年。没人告诉的真相。' },
    { time: '现在', title: '提出 AIfman OS', desc: '重新设计 AI 时代的人生。工具只是实践方式。' },
    { time: '未来', title: '持续迭代', desc: '白皮书 v0.1 → 90 天内容 → 100 Project → 出书。' },
  ]

  const journeySection = (
    <section className="py-20 md:py-32 px-4 sm:px-6" style={{ background: isDark ? '#161B22' : '#F8F7F4', borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
      <div className="max-w-3xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3 text-center" style={{ color: text }}>
          Journey
        </h2>
        <p className="text-sm md:text-base text-center mb-12" style={{ color: muted }}>
          为什么创建 AIfman？
        </p>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: isDark ? '#30363D' : '#D1CFC8' }} />

          {journeyPoints.map((p, idx) => (
            <div key={idx} className={`relative flex items-start mb-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full -translate-x-1/2 mt-2"
                style={{ background: accent, border: `2px solid ${isDark ? '#0D1117' : '#FAF9F6'}` }} />
              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                <div className="text-xs font-medium tracking-widest uppercase mb-1" style={{ color: accent }}>
                  {p.time}
                </div>
                <h3 className="font-serif text-lg font-bold mb-1" style={{ color: text }}>
                  {p.title}
                </h3>
                <p className="text-sm" style={{ color: muted }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )

  // ===== Screen 4: Lab Preview =====
  const featured = (lab.featured || []).filter(w => w.enabled !== false)

  const labSection = (
    <section className="py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3 text-center" style={{ color: text }}>
          Lab Preview
        </h2>
        <p className="text-sm md:text-base text-center mb-12" style={{ color: muted }}>
          这些工具只是 AIfman OS 的实践方式。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featured.map((w) => (
            <a key={w.id}
              href={w.url}
              target={w.external ? '_blank' : undefined}
              rel={w.external ? 'noopener noreferrer' : undefined}
              className="group rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl"
              style={{ background: cardBg, border: `1px solid ${border}` }}>
              <div className="text-3xl mb-3">{w.icon}</div>
              <h3 className="font-serif text-lg font-bold mb-2" style={{ color: text }}>
                {w.name}
              </h3>
              <p className="text-sm leading-relaxed mb-3" style={{ color: muted }}>
                {w.desc}
              </p>
              <div className="flex items-center gap-1 text-sm font-medium transition-all group-hover:gap-2"
                style={{ color: accent }}>
                前往使用 <ArrowRight size={12} />
              </div>
            </a>
          ))}
        </div>
        <div className="text-center">
          <p className="text-xs mb-4" style={{ color: muted }}>
            Powered by AIfman OS
          </p>
          <Link to="/lab"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
            style={{ borderColor: border, color: muted }}>
            查看全部 <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )

  // ===== Screen 5: Dashboard =====
  const dashboardSection = (
    <section className="py-20 md:py-32 px-4 sm:px-6" style={{ background: isDark ? '#161B22' : '#F8F7F4', borderTop: `1px solid ${border}` }}>
      <DashboardMini config={config} theme={theme} />
    </section>
  )

  // ===== Footer =====
  const footer = (
    <section className="py-8 px-4 sm:px-6 text-center" style={{ borderTop: `1px solid ${border}` }}>
      <p className="text-xs" style={{ color: muted }}>
        © {new Date().getFullYear()} AIfman. All rights reserved.
      </p>
    </section>
  )

  return (
    <div style={{ background: bg }}>
      {heroSection}
      {whatIsSection}
      {journeySection}
      {labSection}
      {dashboardSection}
      {footer}
    </div>
  )
}

import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowDown, BookOpen, Brain, Beaker, Compass, Users, Sparkles } from 'lucide-react'
import { getConfig } from '../config/siteConfig'

// 打字机效果组件
function TypewriterTitle({ isDark }) {
  const fullText = '重新设计 AI 时代的人生'
  const highlightChars = '重新设计' // 这四个字用强调色
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setDisplayed(fullText.slice(0, i + 1))
        i++
      } else {
        clearInterval(timer)
        setDone(true)
      }
    }, 120)
    return () => clearInterval(timer)
  }, [])

  const accentColor = '#D4A574' // 暖砂金，和网站深墨蓝/绿色系协调

  return (
    <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold max-w-3xl leading-tight mb-6"
      style={{ color: isDark ? '#E6EDF3' : '#1C1C1E', minHeight: '1.2em' }}>
      {displayed.split('').map((ch, idx) => {
        const isHighlight = idx < highlightChars.length
        return (
          <span key={idx} style={isHighlight ? { color: accentColor } : undefined}>
            {ch}
          </span>
        )
      })}
      {!done && (
        <span style={{
          display: 'inline-block',
          width: '3px',
          height: '0.8em',
          background: isDark ? '#E6EDF3' : '#1C1C1E',
          marginLeft: '4px',
          animation: 'blink 0.8s step-end infinite',
          verticalAlign: 'baseline',
        }} />
      )}
      <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
    </h1>
  )
}

export default function Home({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()

  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const altBg = isDark ? '#161B22' : '#F8F7F4'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const cardBg = isDark ? '#161B22' : '#FFFFFF'
  const accent = config.theme?.primaryColor || '#2D6A4F'
  const lab = config.lab || {}

  // ===== Screen 1: WHY =====
  const whySection = (
    <section className="relative flex flex-col items-center justify-center text-center px-4 sm:px-6"
      style={{ minHeight: '92svh', paddingTop: '4rem' }}>
      <img src="/aifman-logo.jpg" alt="AIfman"
        className="w-20 h-20 md:w-28 md:h-28 rounded-full mx-auto mb-8 object-cover"
        style={{ border: `2px solid ${border}` }} />

      <TypewriterTitle isDark={isDark} />

      <p className="text-base md:text-lg mb-12 max-w-xl leading-relaxed" style={{ color: muted }}>
        AI 本该让人更自由。但大多数人只是换了一种方式忙碌。
      </p>

      <div className="flex flex-wrap justify-center gap-3 mb-16">
        <Link to="/manifesto"
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all hover:shadow-lg"
          style={{ background: accent, color: '#FFFFFF' }}>
          <BookOpen size={16} />
          为什么是 AIfman
        </Link>
        <Link to="/os"
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
          style={{ borderColor: border, color: muted }}>
          <Brain size={16} />
          探索 AIfman OS
        </Link>
      </div>

      <div className="animate-bounce">
        <ArrowDown size={16} style={{ color: muted }} />
      </div>
    </section>
  )

  // ===== Screen 2: WHAT — AIfman 是什么 =====
  const whatSection = (
    <section className="py-20 md:py-32 px-4 sm:px-6" style={{ borderTop: `1px solid ${border}` }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-medium tracking-widest uppercase"
            style={{ background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)', color: accent }}>
            What
          </div>
          <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4" style={{ color: text }}>
            AIfman 是什么？
          </h2>
          <p className="text-sm md:text-base" style={{ color: muted }}>
            不是工具。不是课程。不是 AI 博主。是一种新的生活方式。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="rounded-2xl p-8"
            style={{ background: cardBg, border: `1px solid ${border}` }}>
            <div className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: accent }}>
              AI Freedom Man
            </div>
            <h3 className="font-serif text-xl font-bold mb-3" style={{ color: text }}>
              能用好 AI 的人，会拥有更多自由
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: muted }}>
              自由不是不工作。是减少重复劳动，把时间重新投入阅读、思考、创造和生活。
            </p>
          </div>
          <div className="rounded-2xl p-8"
            style={{ background: cardBg, border: `1px solid ${border}` }}>
            <div className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: accent }}>
              爱富慢
            </div>
            <h3 className="font-serif text-xl font-bold mb-3" style={{ color: text }}>
              爱富的人，用对方法，慢慢变富
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: muted }}>
              富不是单一的金钱。富 = 认知富 × 时间富 × 健康富 × 钱财富。四者相互促进，缺一不可。
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="font-serif text-lg font-bold mb-2" style={{ color: accent }}>
            少工作，多赚钱；以书为粮，以路为行。
          </p>
          <p className="text-sm" style={{ color: muted }}>
            这是 AIfman 的生活方式。
          </p>
        </div>
      </div>
    </section>
  )

  // ===== Screen 3: HOW — AIfman OS =====
  const osSection = (
    <section className="py-20 md:py-32 px-4 sm:px-6" style={{ background: altBg, borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-medium tracking-widest uppercase"
            style={{ background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)', color: accent }}>
            How · 方法
          </div>
          <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4" style={{ color: text }}>
            AIfman OS
          </h2>
          <p className="text-sm md:text-base max-w-xl mx-auto" style={{ color: muted }}>
            AI 时代的人生操作系统。不是软件，是一套帮助普通人重新设计人生的方法论。
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: '🧠', label: '认知', desc: '阅读 · 思考 · 学习' },
            { icon: '⚡', label: 'AI', desc: '放大器 · 不是目的' },
            { icon: '✍️', label: '创造', desc: '写作 · 项目 · 产品' },
            { icon: '🏃', label: '行动', desc: '运动 · 行走 · 观察' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl p-6 text-center"
              style={{ background: cardBg, border: `1px solid ${border}` }}>
              <div className="text-3xl mb-3">{item.icon}</div>
              <div className="font-serif text-base font-bold mb-1" style={{ color: text }}>{item.label}</div>
              <div className="text-xs" style={{ color: muted }}>{item.desc}</div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/os"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
            style={{ background: accent, color: '#FFFFFF' }}>
            <Brain size={14} />
            深入了解 AIfman OS <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  )

  // ===== Screen 4: 001 Plan =====
  const planSection = (
    <section className="py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-medium tracking-widest uppercase"
            style={{ background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)', color: accent }}>
            Join · 实践
          </div>
          <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4" style={{ color: text }}>
            AIfman 001 Plan
          </h2>
          <p className="text-sm md:text-base max-w-xl mx-auto" style={{ color: muted }}>
            第一批实践 AIfman OS 的人。不是课程，不是知识星球，是一场持续的人生实验。
          </p>
        </div>

        {/* Path visualization */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-2 mb-8">
          {['AI', '阅读', '创作', '行动', '传播'].map((step, idx) => (
            <div key={step} className="flex items-center gap-2 md:gap-3">
              <div className="rounded-full px-5 py-2.5 text-sm font-medium"
                style={{ background: cardBg, border: `1px solid ${border}`, color: text }}>
                {step}
              </div>
              {idx < 4 && <span style={{ color: muted }}>→</span>}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/plan"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
            style={{ borderColor: border, color: muted }}>
            <Users size={14} />
            了解 001 Plan <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  )

  // ===== Screen 5: Lab =====
  const featured = (lab.featured || []).filter(w => w.enabled !== false)

  const labSection = (
    <section className="py-20 md:py-32 px-4 sm:px-6" style={{ background: altBg, borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-medium tracking-widest uppercase"
            style={{ background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)', color: accent }}>
            Lab · 工具
          </div>
          <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4" style={{ color: text }}>
            所有产品，只是工具
          </h2>
          <p className="text-sm md:text-base" style={{ color: muted }}>
            这些工具服务于 AIfman OS，不是为了卖工具而卖工具。
          </p>
        </div>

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
              <p className="text-xs leading-relaxed mb-3" style={{ color: muted }}>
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
          <Link to="/lab"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
            style={{ borderColor: border, color: muted }}>
            <Beaker size={14} />
            查看全部 <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  )

  // ===== Screen 6: Journey =====
  const journeyPoints = [
    { time: '童年', title: '甘肃深山', desc: '放牛、捡粪、烧土豆。靠读书走出大山。' },
    { time: '大学', title: '考入大学', desc: '从田埂走到书桌。第一代大学生。' },
    { time: '职场', title: '互联网从业', desc: '经历了行业起伏，开始思考人生公式。' },
    { time: 'GPT', title: 'AI 浪潮', desc: '被 AI 潮流影响的三年。没人告诉的真相。' },
    { time: '现在', title: '提出 AIfman OS', desc: '重新设计 AI 时代的人生。工具只是实践方式。' },
  ]

  const journeySection = (
    <section className="py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-medium tracking-widest uppercase"
            style={{ background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)', color: accent }}>
            Journey · 真实实践
          </div>
          <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4" style={{ color: text }}>
            创始人正在实践
          </h2>
          <p className="text-sm md:text-base" style={{ color: muted }}>
            AIfman OS 不是理论。它正在被真实运行。
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: isDark ? '#30363D' : '#D1CFC8' }} />

          {journeyPoints.map((p, idx) => (
            <div key={idx} className={`relative flex items-start mb-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full -translate-x-1/2 mt-2"
                style={{ background: accent, border: `2px solid ${isDark ? '#0D1117' : '#FAF9F6'}` }} />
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

        <div className="text-center mt-8">
          <Link to="/journal"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
            style={{ borderColor: border, color: muted }}>
            <Compass size={14} />
            查看实践记录 <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  )

  // ===== Screen 7: Invitation =====
  const invitationSection = (
    <section className="py-20 md:py-32 px-4 sm:px-6 text-center" style={{ background: altBg, borderTop: `1px solid ${border}` }}>
      <div className="max-w-2xl mx-auto">
        <Sparkles size={32} style={{ color: accent }} className="mx-auto mb-6" />
        <h2 className="font-serif text-2xl md:text-4xl font-bold mb-6" style={{ color: text }}>
          如果你想成为 AIfman
        </h2>
        <p className="text-base md:text-lg mb-2" style={{ color: muted }}>
          AIfman 是一种新的生活方式。
        </p>
        <p className="text-sm md:text-base mb-2" style={{ color: muted }}>
          AIfman OS 是实现这种生活方式的方法。
        </p>
        <p className="text-sm md:text-base mb-12" style={{ color: muted }}>
          AIfman 001 Plan 是第一批实践这种生活方式的人。
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/manifesto"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all hover:shadow-lg"
            style={{ background: accent, color: '#FFFFFF' }}>
            <BookOpen size={16} />
            从 Manifesto 开始
          </Link>
          <Link to="/plan"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
            style={{ borderColor: border, color: muted }}>
            <Users size={16} />
            了解 001 Plan
          </Link>
          <Link to="/about"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
            style={{ borderColor: border, color: muted }}>
            关于创始人
          </Link>
        </div>

        <div className="mt-16 pt-8" style={{ borderTop: `1px solid ${border}` }}>
          <p className="font-serif text-base font-bold mb-1" style={{ color: accent }}>
            少工作，多赚钱；以书为粮，以路为行。
          </p>
          <p className="text-xs" style={{ color: muted }}>
            © {new Date().getFullYear()} AIfman. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  )

  return (
    <div style={{ background: bg }}>
      {whySection}
      {whatSection}
      {osSection}
      {planSection}
      {labSection}
      {journeySection}
      {invitationSection}
    </div>
  )
}

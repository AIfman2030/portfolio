import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getConfig } from '../config/siteConfig'

export default function Manifesto({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()
  const manifesto = config.manifesto || {}
  const accent = config.theme?.primaryColor || '#2D6A4F'
  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const cardBg = isDark ? 'rgba(45,106,79,0.06)' : 'rgba(45,106,79,0.04)'

  const principles = [
    {
      title: '少工作',
      en: 'Less Work',
      body: '不是不工作。是把时间花在杠杆最高的事上。AI 可以替你做的，绝不亲手做。一个人 + AI = 一个小团队。',
    },
    {
      title: '多赚钱',
      en: 'More Wealth',
      body: '钱不是目的，是自由的燃料。代码和媒体是普通人最干净的杠杆——不依赖任何人批准，不靠时间换钱。',
    },
    {
      title: '以书为粮',
      en: 'Books as Fuel',
      body: '阅读是普通人改变命运的唯一渠道。AI 可以替你写，但不能替你思考。思考的能力来自阅读。',
    },
    {
      title: '以路为行',
      en: 'Road as Practice',
      body: '身体是思想的容器。跑步不是自律，是让自己持续运转的必要条件。路在脚下，思想才有地方长。',
    },
  ]

  return (
    <div style={{ background: bg }}>
      {/* Hero banner */}
      <section className="py-16 md:py-24 px-4 sm:px-6" style={{ borderBottom: `1px solid ${border}` }}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-sm font-medium"
            style={{ background: cardBg, border: `1px solid ${isDark ? 'rgba(45,106,79,0.2)' : 'rgba(45,106,79,0.15)'}`, color: accent }}>
            Manifesto
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-6 leading-tight" style={{ color: text }}>
            {manifesto.title || 'Why AIfman?'}
          </h1>
          <p className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: muted }}>
            {manifesto.subtitle || '因为 AI 时代，旧的人生公式已经失效了。'}
          </p>
        </div>
      </section>

      {/* Problem statement */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-6" style={{ color: text }}>
            {manifesto.problemTitle || '工作越来越多，自由越来越少'}
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed" style={{ color: muted }}>
            <p>
              AI 本该让人更自由。但现实中，大多数人的工作时间并没有减少——只是换了一种方式忙碌。
            </p>
            <p>
              问题不在 AI。问题在于：我们还在用工业时代的思维方式，去使用信息时代的工具。
            </p>
            <p>
              旧公式：努力工作 → 升职加薪 → 财务自由。<br />
              新现实：努力工作 → 更多工作 → 更少自由。
            </p>
            <p style={{ color: text, fontWeight: 600 }}>
              AIfman 是答案。不是另一个「成功学」，而是一套正在运行的、可以被验证的人生操作系统。
            </p>
          </div>
        </div>
      </section>

      {/* Four principles */}
      <section className="py-12 md:py-16 px-4 sm:px-6" style={{ background: isDark ? '#161B22' : '#F8F7F4' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-10 text-center" style={{ color: text }}>
            Kernel · 核心原则
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((p) => (
              <div key={p.title} className="rounded-xl p-6 md:p-8"
                style={{ background: isDark ? '#0D1117' : '#FFFFFF', border: `1px solid ${border}` }}>
                <div className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: accent }}>
                  {p.en}
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-3" style={{ color: text }}>
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: muted }}>
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OS link + CTA */}
      <section className="py-12 md:py-20 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-base mb-6" style={{ color: muted }}>
            这四条原则不是口号。它们是一个系统的四个模块。
          </p>
          <Link to="/os"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all hover:shadow-lg"
            style={{ background: accent, color: '#FFFFFF' }}>
            查看 AIfman OS 完整架构 <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  )
}

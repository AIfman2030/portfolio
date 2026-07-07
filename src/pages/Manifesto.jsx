import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getConfig } from '../config/siteConfig'

export default function Manifesto({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()
  const manifesto = config.manifesto || {}
  const accent = config.theme?.primaryColor || '#2D6A4F'
  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const altBg = isDark ? '#161B22' : '#F8F7F4'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const cardBg = isDark ? '#161B22' : '#FFFFFF'

  return (
    <div style={{ background: bg }}>
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 text-center" style={{ borderBottom: `1px solid ${border}` }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-medium tracking-widest uppercase"
            style={{
              background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)',
              border: `1px solid ${isDark ? 'rgba(45,106,79,0.2)' : 'rgba(45,106,79,0.15)'}`,
              color: accent,
            }}>
            Why · 为什么
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-6 leading-tight" style={{ color: text }}>
            {manifesto.title || '为什么创建 AIfman？'}
          </h1>
          <p className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: muted }}>
            {manifesto.subtitle || '因为 AI 时代，旧的人生公式已经失效了。'}
          </p>
        </div>
      </section>

      {/* Problem */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-6" style={{ color: text }}>
            {manifesto.problemTitle || '旧公式失效了'}
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed" style={{ color: muted }}>
            <p>
              AI 本该让人更自由。但现实中，大多数人的工作时间并没有减少。只是换了一种方式忙碌。
            </p>
            <p>
              问题不在 AI。问题在于：我们还在用工业时代的思维方式，去使用信息时代的工具。
            </p>
            <p>
              旧公式：努力工作 → 升职加薪 → 财务自由。<br />
              新现实：努力工作 → 更多工作 → 更少自由。
            </p>
            <p>
              如果 AI 能帮助我们完成越来越多的重复劳动，那么，人类应该如何重新设计自己的人生？
            </p>
            <p style={{ color: text, fontWeight: 600 }}>
              AIfman 是对这个问题的回答。
            </p>
          </div>
        </div>
      </section>

      {/* What AIfman is */}
      <section className="py-12 md:py-16 px-4 sm:px-6" style={{ background: altBg, borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-8" style={{ color: text }}>
            AIfman 不是什么
          </h2>
          <div className="space-y-3 mb-10">
            {['不是工具', '不是课程', '不是 AI 博主', '不是成功学', '不是知识星球'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="text-sm" style={{ color: muted, textDecoration: 'line-through' }}>{item}</span>
              </div>
            ))}
          </div>

          <h2 className="font-serif text-xl md:text-2xl font-bold mb-6" style={{ color: text }}>
            AIfman 是什么
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl p-6" style={{ background: cardBg, border: `1px solid ${border}` }}>
              <div className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: accent }}>
                AI Freedom Man
              </div>
              <p className="text-sm leading-relaxed" style={{ color: muted }}>
                能够用好 AI 的人，会拥有更多自由。自由不是不工作，是减少重复劳动，把时间重新投入阅读、思考、创造和生活。
              </p>
            </div>
            <div className="rounded-xl p-6" style={{ background: cardBg, border: `1px solid ${border}` }}>
              <div className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: accent }}>
                爱富慢
              </div>
              <p className="text-sm leading-relaxed" style={{ color: muted }}>
                爱富的人，用对方法，慢慢变富。富 = 认知富 × 时间富 × 健康富 × 钱财富。四者相互促进，缺一不可。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Motto */}
      <section className="py-12 md:py-20 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="font-serif text-2xl md:text-3xl font-bold mb-4" style={{ color: accent }}>
            少工作，多赚钱；以书为粮，以路为行。
          </p>
          <p className="text-sm" style={{ color: muted }}>
            这是 AIfman 的生活方式。不是口号，是一套正在运行的人生操作系统。
          </p>
        </div>
      </section>

      {/* Three concepts */}
      <section className="py-12 md:py-16 px-4 sm:px-6" style={{ background: altBg, borderTop: `1px solid ${border}` }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-10 text-center" style={{ color: text }}>
            三个概念，一条故事线
          </h2>
          <div className="flex flex-col items-center gap-4">
            {[
              { num: '01', title: 'AIfman', role: '理念', desc: 'AI 时代的新生活方式', link: '/' },
              { num: '02', title: 'AIfman OS', role: '方法', desc: 'AI 时代的人生操作系统', link: '/os' },
              { num: '03', title: '001 Plan', role: '实践', desc: '第一批实践 AIfman OS 的人', link: '/plan' },
            ].map((c) => (
              <Link key={c.num} to={c.link}
                className="group w-full max-w-md rounded-xl p-6 transition-all hover:-translate-y-1 hover:shadow-lg flex items-center gap-4"
                style={{ background: cardBg, border: `1px solid ${border}` }}>
                <span className="font-serif text-2xl font-bold" style={{ color: accent }}>{c.num}</span>
                <div className="flex-1">
                  <div className="text-xs font-medium tracking-widest uppercase mb-1" style={{ color: muted }}>{c.role}</div>
                  <div className="font-serif text-lg font-bold mb-1" style={{ color: text }}>{c.title}</div>
                  <div className="text-sm" style={{ color: muted }}>{c.desc}</div>
                </div>
                <ArrowRight size={14} style={{ color: muted }} className="transition-all group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-base mb-6" style={{ color: muted }}>
            如果你想成为 AIfman，先理解 AIfman OS。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/os"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all hover:shadow-lg"
              style={{ background: accent, color: '#FFFFFF' }}>
              深入了解 AIfman OS <ArrowRight size={14} />
            </Link>
            <Link to="/plan"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
              style={{ borderColor: border, color: muted }}>
              了解 001 Plan
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

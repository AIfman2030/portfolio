import { Link } from 'react-router-dom'
import { ArrowRight, Brain, User } from 'lucide-react'
import { useMemo } from 'react'
import { getConfig } from '../config/siteConfig'

export default function Landing({ theme }) {
  const isDark = theme === 'dark'
  const cfg = useMemo(() => getConfig(), [])
  const brandName = cfg?.hero?.brandName || cfg?.hero?.name || 'AIfman'

  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const cardBg = isDark ? '#161B22' : '#FFFFFF'
  const accent = '#2D6A4F'

  const entries = [
    {
      to: '/os',
      icon: Brain,
      title: 'AIfman OS',
      subtitle: 'AI 时代的人生操作系统\n工具只是实践方式',
      desc: '思想体系 · 运转逻辑 · 运行日志',
    },
    {
      to: '/personal',
      icon: User,
      title: '关于 AIfman',
      subtitle: '以书为粮，以路为行',
      desc: '读书 · 跑步 · 自媒体 · Building in Public',
    },
  ]

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center" style={{ background: bg }}>
      <div className="w-full max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <img 
            src="/aifman-logo.jpg" 
            alt="AIfman Logo" 
            className="w-24 h-24 md:w-32 md:h-32 rounded-full mx-auto mb-5 object-cover"
            style={{ border: `2px solid ${border}` }}
          />
          <h1
            className="font-serif text-3xl md:text-4xl font-bold mb-3"
            style={{ color: text }}
          >
            {brandName}
          </h1>
          <p className="text-sm md:text-base" style={{ color: muted }}>
            AIfman 不是在做 AI 工具。我们是在构建 AI 时代的人生操作系统。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {entries.map((entry) => {
            const Icon = entry.icon
            return (
              <Link
                key={entry.to}
                to={entry.to}
                className="group rounded-2xl p-8 transition-all hover:-translate-y-1 hover:shadow-2xl flex flex-col"
                style={{
                  background: cardBg,
                  border: `1px solid ${border}`,
                  boxShadow: isDark
                    ? '0 4px 24px rgba(0,0,0,0.3)'
                    : '0 4px 24px rgba(0,0,0,0.06)',
                }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                  style={{
                    background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)',
                  }}
                >
                  <Icon size={24} style={{ color: accent }} />
                </div>

                <h2
                  className="font-serif text-2xl font-bold mb-3"
                  style={{ color: text }}
                >
                  {entry.title}
                </h2>

                <p
                  className="text-sm mb-4 leading-relaxed whitespace-pre-line"
                  style={{ color: muted }}
                >
                  {entry.subtitle}
                </p>

                <p className="text-xs mb-6" style={{ color: accent, opacity: 0.8 }}>
                  {entry.desc}
                </p>

                <div className="mt-auto flex items-center gap-2 text-sm font-medium transition-all group-hover:gap-3" style={{ color: accent }}>
                  进入 <ArrowRight size={14} />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

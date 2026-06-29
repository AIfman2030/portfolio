import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getConfig } from '../config/siteConfig'

export default function Library({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()
  const accent = config.theme?.primaryColor || '#2D6A4F'
  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'

  const sections = [
    {
      title: '阅读',
      en: 'Mind',
      desc: '以书为粮。阅读是改变命运的唯一渠道。',
      link: '/reading',
      icon: '📚',
    },
    {
      title: '锻炼',
      en: 'Body',
      desc: '以路为行。身体是思想的容器。',
      link: '/exercise',
      icon: '🏃',
    },
    {
      title: '作品',
      en: 'Create',
      desc: 'AI 工具、内容创作、自动化实验。',
      link: '/labs',
      icon: '🛠️',
    },
    {
      title: '联系',
      en: 'Connect',
      desc: '选择你喜欢的方式，随时找我聊聊。',
      link: '/connect',
      icon: '💬',
    },
  ]

  return (
    <div style={{ background: bg, minHeight: '100vh' }}>
      <section className="py-16 md:py-24 px-4 sm:px-6 text-center" style={{ borderBottom: `1px solid ${border}` }}>
        <div className="max-w-2xl mx-auto">
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4" style={{ color: text }}>
            Library
          </h1>
          <p className="text-sm md:text-base" style={{ color: muted }}>
            思想需要积累。这里是 AIfman OS 的所有产出物。
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {sections.map((s) => (
            <Link key={s.title} to={s.link}
              className="rounded-xl p-6 transition-all hover:-translate-y-1 hover:shadow-lg flex items-start gap-4"
              style={{ background: isDark ? '#161B22' : '#FFFFFF', border: `1px solid ${border}` }}>
              <span className="text-3xl">{s.icon}</span>
              <div className="flex-1">
                <div className="text-xs font-medium tracking-widest uppercase mb-1" style={{ color: accent }}>{s.en}</div>
                <h3 className="font-serif text-lg font-bold mb-1" style={{ color: text }}>{s.title}</h3>
                <p className="text-sm mb-3" style={{ color: muted }}>{s.desc}</p>
                <span className="inline-flex items-center gap-1 text-sm font-medium" style={{ color: accent }}>
                  进入 <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

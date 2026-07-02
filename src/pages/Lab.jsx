import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { getConfig } from '../config/siteConfig'

export default function Lab({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()
  const lab = config.lab || {}

  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const altBg = isDark ? '#161B22' : '#F8F7F4'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const cardBg = isDark ? '#161B22' : '#FFFFFF'
  const accent = config.theme?.primaryColor || '#2D6A4F'

  const featured = (lab.featured || []).filter(w => w.enabled !== false)
  const comingSoon = lab.comingSoon || []

  return (
    <div style={{ background: bg, minHeight: '100vh' }}>
      {/* Header */}
      <section className="py-16 md:py-24 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-medium tracking-widest uppercase"
            style={{
              background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)',
              color: accent,
            }}>
            Practice
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4" style={{ color: text }}>
            AIfman Lab
          </h1>
          <p className="text-base md:text-lg max-w-xl mx-auto" style={{ color: muted }}>
            {lab.subtitle || 'These applications are built to practice AIfman OS.'}
          </p>
        </div>
      </section>

      {/* Featured products */}
      <section className="pb-12 md:pb-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-xs font-medium tracking-widest uppercase mb-6 text-center" style={{ color: accent }}>
            ⭐ Featured
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {featured.map((w) => (
              <a key={w.id}
                href={w.url}
                target={w.external ? '_blank' : undefined}
                rel={w.external ? 'noopener noreferrer' : undefined}
                className="group rounded-2xl overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl block"
                style={{ background: cardBg, border: `1px solid ${border}` }}>

                {/* Thumbnail */}
                <div className="h-40 flex items-center justify-center relative overflow-hidden"
                  style={{ background: `${w.color}15` }}>
                  <span className="text-5xl">{w.icon}</span>
                  {w.external && (
                    <div className="absolute top-3 right-3 opacity-50 group-hover:opacity-100 transition-opacity">
                      <ExternalLink size={14} style={{ color: muted }} />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-serif text-lg font-bold mb-2" style={{ color: text }}>
                    {w.name}
                  </h3>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: muted }}>
                    {w.desc}
                  </p>
                  {/* Feature tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {w.features?.map((f) => (
                      <span key={f} className="px-2 py-0.5 rounded-full text-xs"
                        style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium transition-all group-hover:gap-2"
                    style={{ color: accent }}>
                    前往使用 <ArrowRight size={12} />
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Coming Soon */}
          {comingSoon.length > 0 && (
            <>
              <div className="text-xs font-medium tracking-widest uppercase mb-6 text-center" style={{ color: muted }}>
                Coming Soon
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {comingSoon.map((w) => (
                  <div key={w.id}
                    className="rounded-2xl p-6 text-center"
                    style={{
                      background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                      border: `1px dashed ${border}`,
                      opacity: 0.7,
                      cursor: 'default',
                    }}>
                    <div className="text-3xl mb-3">{w.icon}</div>
                    <h3 className="font-serif text-sm font-bold mb-1" style={{ color: text }}>
                      {w.name}
                    </h3>
                    <p className="text-xs leading-relaxed mb-3" style={{ color: muted }}>
                      {w.desc}
                    </p>
                    <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)', color: muted }}>
                      敬请期待
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Philosophy footer */}
          <div className="mt-20 pt-12 text-center" style={{ borderTop: `1px solid ${border}` }}>
            <p className="font-serif text-lg font-bold mb-2" style={{ color: accent }}>
              工具只是实践方式
            </p>
            <p className="text-sm max-w-lg mx-auto" style={{ color: muted }}>
              AIfman 不是在做 AI 工具。我们是在构建 AI 时代的人生操作系统，而工具只是这套系统的实践方式。
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/os"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                style={{ background: accent, color: '#FFFFFF' }}>
                了解 AIfman OS <ArrowRight size={14} />
              </Link>
              <Link to="/manifesto"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
                style={{ borderColor: border, color: muted }}>
                阅读宣言
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

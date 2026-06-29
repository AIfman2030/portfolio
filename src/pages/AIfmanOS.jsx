import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getConfig } from '../config/siteConfig'

function OSNode({ label, en, children, theme, accent, level }) {
  const isDark = theme === 'dark'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const bg = isDark ? '#0D1117' : '#FFFFFF'

  const sizeClass = level === 0 ? 'text-xl md:text-2xl' : level === 1 ? 'text-lg md:text-xl' : 'text-base'

  return (
    <div className="flex flex-col items-center">
      <div className="rounded-2xl px-6 py-4 md:px-8 md:py-5 text-center transition-all hover:shadow-lg"
        style={{
          background: level === 0
            ? (isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)')
            : bg,
          border: level === 0
            ? `2px solid ${accent}`
            : `1px solid ${border}`,
          boxShadow: level === 0 ? `0 0 30px ${isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)'}` : 'none',
        }}>
        <div className="text-xs font-medium tracking-widest uppercase mb-1" style={{ color: muted }}>
          {en}
        </div>
        <div className={`font-serif font-bold ${sizeClass}`} style={{ color: level === 0 ? accent : text }}>
          {label}
        </div>
      </div>
      {children && (
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-6">
          {children}
        </div>
      )}
    </div>
  )
}

function Connector({ theme }) {
  const isDark = theme === 'dark'
  return (
    <div className="flex flex-col items-center py-2">
      <div className="w-px h-6 md:h-8" style={{ background: isDark ? '#30363D' : '#D1CFC8' }} />
      <div className="w-1.5 h-1.5 rounded-full" style={{ background: isDark ? '#484F58' : '#9B968B' }} />
      <div className="w-px h-6 md:h-8" style={{ background: isDark ? '#30363D' : '#D1CFC8' }} />
    </div>
  )
}

export default function AIfmanOS({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()
  const accent = config.theme?.primaryColor || '#2D6A4F'
  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'

  return (
    <div style={{ background: bg, minHeight: '100vh' }}>
      {/* Header */}
      <section className="py-12 md:py-20 px-4 sm:px-6 text-center" style={{ borderBottom: `1px solid ${border}` }}>
        <div className="max-w-2xl mx-auto">
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4" style={{ color: text }}>
            AIfman OS
          </h1>
          <p className="text-sm md:text-base" style={{ color: muted }}>
            AI 时代的人生操作系统。不是一个理论，是一个正在运行的体系。
          </p>
        </div>
      </section>

      {/* OS Architecture */}
      <section className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">

          {/* Level 0: Kernel */}
          <OSNode label="Kernel · 内核" en="Core" theme={theme} accent={accent} level={0}>
            {/* Level 1: Three pillars */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 w-full justify-center">
              <OSNode label="Body" en="身体" theme={theme} accent={accent} level={1}>
                <div className="flex flex-wrap gap-3 justify-center mt-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
                    跑步
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
                    锻炼
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
                    精力管理
                  </span>
                </div>
              </OSNode>

              <OSNode label="Mind" en="认知" theme={theme} accent={accent} level={1}>
                <div className="flex flex-wrap gap-3 justify-center mt-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
                    阅读
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
                    写作
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
                    思维模型
                  </span>
                </div>
              </OSNode>

              <OSNode label="AI" en="智能" theme={theme} accent={accent} level={1}>
                <div className="flex flex-wrap gap-3 justify-center mt-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
                    Agent
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
                    自动化
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: isDark ? 'rgba(45,106,79,0.1)' : 'rgba(45,106,79,0.06)', color: accent }}>
                    工具
                  </span>
                </div>
              </OSNode>
            </div>
          </OSNode>

          {/* Output */}
          <div className="flex justify-center mt-12">
            <Connector theme={theme} />
          </div>

          <div className="flex justify-center">
            <div className="rounded-2xl px-8 py-5 text-center"
              style={{
                background: isDark ? 'rgba(45,106,79,0.2)' : 'rgba(45,106,79,0.1)',
                border: `2px solid ${accent}`,
                boxShadow: `0 0 40px ${isDark ? 'rgba(45,106,79,0.2)' : 'rgba(45,106,79,0.1)'}`,
              }}>
              <div className="text-xs font-medium tracking-widest uppercase mb-1" style={{ color: muted }}>
                Output
              </div>
              <div className="font-serif text-2xl md:text-3xl font-bold" style={{ color: text }}>
                Freedom
              </div>
              <div className="text-sm mt-2" style={{ color: muted }}>
                少工作 · 多赚钱 · 以书为粮 · 以路为行
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Explanation */}
      <section className="py-12 md:py-16 px-4 sm:px-6" style={{ background: isDark ? '#161B22' : '#F8F7F4' }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-6 text-center" style={{ color: text }}>
            这个系统如何运转
          </h2>
          <div className="space-y-6 text-sm md:text-base leading-relaxed" style={{ color: muted }}>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-1 rounded-full" style={{ background: accent }} />
              <div>
                <div className="font-semibold mb-1" style={{ color: text }}>Kernel 是内核</div>
                <div>少工作 + 多赚钱 + 以书为粮 + 以路为行。四条原则不是并列关系，是互相支撑的体系。</div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-1 rounded-full" style={{ background: accent }} />
              <div>
                <div className="font-semibold mb-1" style={{ color: text }}>Body 提供燃料</div>
                <div>没有身体，思想和 AI 都是空转。跑步是最低成本的系统维护。</div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-1 rounded-full" style={{ background: accent }} />
              <div>
                <div className="font-semibold mb-1" style={{ color: text }}>Mind 提供方向</div>
                <div>AI 可以执行，但不能决策。阅读和写作是保持判断力的唯一途径。</div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-1 rounded-full" style={{ background: accent }} />
              <div>
                <div className="font-semibold mb-1" style={{ color: text }}>AI 提供杠杆</div>
                <div>一个人 + AI = 一个小团队。自动化不是取代人，是放大人。</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 px-4 sm:px-6 text-center">
        <Link to="/labs"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all hover:shadow-lg"
          style={{ background: accent, color: '#FFFFFF' }}>
          看看这个系统在做什么实验 <ArrowRight size={14} />
        </Link>
      </section>
    </div>
  )
}

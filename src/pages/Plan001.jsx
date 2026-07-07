import { Link } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Check } from 'lucide-react'
import { getConfig } from '../config/siteConfig'

const PATHS = [
  { step: '01', title: 'AI', desc: '学会用好 AI。不是学编程，是学会把 AI 当作能力放大器。减少重复劳动，释放时间。' },
  { step: '02', title: '阅读', desc: '持续阅读，升级认知。书籍是普通人改变命运最便宜的渠道。以书为粮不是比喻。' },
  { step: '03', title: '创作', desc: '把所思所想输出成内容。文章、视频、产品。代码和媒体是普通人最干净的杠杆。' },
  { step: '04', title: '行动', desc: '跑步、行走、观察世界。身体是思想运行的硬件。路在脚下，思想才有地方长。' },
  { step: '05', title: '传播', desc: '让更多人看到。不是为了流量，是为了找到同类。一个人走得快，一群人走得远。' },
]

const PHASES = [
  {
    phase: 'Phase 1',
    title: ' solo 实践',
    desc: '90 天连续输出。每天阅读、创作、运动，用 AI 减少重复劳动。记录全过程，公开构建。',
    points: ['每日阅读 + 笔记', '每周至少 3 篇内容输出', '跑步或运动不断', '用 AI 工具提升效率', '全过程公开记录'],
  },
  {
    phase: 'Phase 2',
    title: ' 100 Project',
    desc: '找到 100 个愿意实践 AIfman OS 的人。每人 90 天。不是课程，不是社群，是一场共同的人生实验。',
    points: ['100 人 × 90 天', '互相监督 + 独立实践', '定期复盘 + 经验共享', '验证 AIfman OS 可复制性'],
  },
  {
    phase: 'Phase 3',
    title: ' 升级白皮书',
    desc: '基于 100 人的真实实践数据，升级 AIfman OS 白皮书。从 v0.1 到 v1.0。理论被实践验证过才值得出版。',
    points: ['收集 100 人实践数据', '提炼共性规律', '升级白皮书至 v1.0', '正式出版'],
  },
]

export default function Plan001({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()
  const accent = config.theme?.primaryColor || '#2D6A4F'

  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const altBg = isDark ? '#161B22' : '#F8F7F4'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const cardBg = isDark ? '#161B22' : '#FFFFFF'

  return (
    <div style={{ background: bg, minHeight: '100vh' }}>
      {/* Header */}
      <section className="py-16 md:py-24 px-4 sm:px-6 text-center" style={{ borderBottom: `1px solid ${border}` }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-medium tracking-widest uppercase"
            style={{
              background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)',
              border: `1px solid ${isDark ? 'rgba(45,106,79,0.2)' : 'rgba(45,106,79,0.15)'}`,
              color: accent,
            }}>
            Action · 实践
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4 leading-tight" style={{ color: text }}>
            AIfman 001 Plan
          </h1>
          <p className="text-base md:text-lg max-w-xl mx-auto" style={{ color: muted }}>
            AI 时代重构人生计划。不是课程，不是知识星球，是一场持续的人生实验。
          </p>
        </div>
      </section>

      {/* What is 001 Plan */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-6" style={{ color: text }}>
            第一批实践者
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed" style={{ color: muted }}>
            <p>
              001 Plan 不是教你用 AI 的课程。不是卖工具的入口。不是一个知识星球。
            </p>
            <p>
              它是一套帮助普通人在 AI 时代重新设计人生的实践计划。
            </p>
            <p>
              帮助普通人：利用 AI，建立个人 IP，持续创作，获得收入，重新设计人生。
            </p>
            <p style={{ color: text, fontWeight: 600 }}>
              001 Plan 是行动，不是理论。
            </p>
          </div>
        </div>
      </section>

      {/* Core Path */}
      <section className="py-12 md:py-16 px-4 sm:px-6" style={{ background: altBg, borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-3 text-center" style={{ color: text }}>
            核心路径
          </h2>
          <p className="text-sm text-center mb-12" style={{ color: muted }}>
            AI + 阅读 + 创作 + 行动 + 传播
          </p>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {PATHS.map((p) => (
              <div key={p.step} className="rounded-xl p-6 text-center"
                style={{ background: cardBg, border: `1px solid ${border}` }}>
                <div className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: accent }}>
                  {p.step}
                </div>
                <h3 className="font-serif text-lg font-bold mb-3" style={{ color: text }}>
                  {p.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: muted }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Phases */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-12 text-center" style={{ color: text }}>
            三个阶段
          </h2>
          <div className="space-y-8">
            {PHASES.map((ph, idx) => (
              <div key={idx} className="rounded-2xl p-8"
                style={{ background: cardBg, border: `1px solid ${border}` }}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-medium tracking-widest uppercase px-3 py-1 rounded-full"
                    style={{ background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)', color: accent }}>
                    {ph.phase}
                  </span>
                  <h3 className="font-serif text-lg font-bold" style={{ color: text }}>
                    {ph.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: muted }}>
                  {ph.desc}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {ph.points.map((pt) => (
                    <div key={pt} className="flex items-start gap-2">
                      <Check size={14} style={{ color: accent, marginTop: '3px', flexShrink: 0 }} />
                      <span className="text-sm" style={{ color: muted }}>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 sm:px-6 text-center" style={{ background: altBg, borderTop: `1px solid ${border}` }}>
        <div className="max-w-2xl mx-auto">
          <p className="font-serif text-xl md:text-2xl font-bold mb-4" style={{ color: text }}>
            如果你想成为 AIfman
          </p>
          <p className="text-sm md:text-base mb-8" style={{ color: muted }}>
            先读白皮书，理解 AIfman OS。然后开始你自己的 90 天。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/os"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all hover:shadow-lg"
              style={{ background: accent, color: '#FFFFFF' }}>
              <ArrowLeft size={14} /> 先读 AIfman OS
            </Link>
            <Link to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border transition-all hover:opacity-80"
              style={{ borderColor: border, color: muted }}>
              联系创始人 <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

import { useState, useMemo } from 'react'
import { getConfig } from '../config/siteConfig'

export default function Journal({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()

  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const cardBg = isDark ? '#161B22' : '#FFFFFF'
  const accent = config.theme?.primaryColor || '#2D6A4F'

  const reading = config.reading || {}
  const exercise = config.exercise || {}
  const readingRecords = reading.records || []
  const exerciseRecords = exercise.records || []

  // Build unified timeline
  const timeline = useMemo(() => {
    const items = []

    readingRecords.forEach(r => {
      items.push({
        date: r.readAt,
        type: 'reading',
        typeLabel: 'Reading',
        icon: '📚',
        color: '#6366F1',
        title: r.name,
        desc: r.summary,
        meta: `${r.pages}页 · ${'★'.repeat(r.rating)}`,
      })
    })

    exerciseRecords.forEach(r => {
      items.push({
        date: r.date,
        type: 'walking',
        typeLabel: 'Walking',
        icon: '🏃',
        color: '#10B981',
        title: `${r.distance}km · ${r.duration}`,
        desc: r.note,
        meta: `配速 ${r.pace}`,
      })
    })

    // Add some thinking & building entries
    items.push({
      date: '2026-06-30',
      type: 'building',
      typeLabel: 'Building',
      icon: '⚙️',
      color: '#F59E0B',
      title: 'AIfman OS 白皮书 v0.1 部署上线',
      desc: '白皮书正式发布。定位为开放框架，计划迭代至 v0.5 后正式出版。',
      meta: 'AIfman OS',
    })
    items.push({
      date: '2026-06-30',
      type: 'building',
      typeLabel: 'Building',
      icon: '⚙️',
      color: '#F59E0B',
      title: 'Content Studio v2.0 发布',
      desc: '双模式架构：AIfman 观察 + 通用写作。AIfman 观察日历上线。',
      meta: 'AIfman Write',
    })
    items.push({
      date: '2026-06-08',
      type: 'building',
      typeLabel: 'Building',
      icon: '⚙️',
      color: '#F59E0B',
      title: 'Content Studio 立项',
      desc: '长文章创作工具，三步向导（选题→金字塔→正文），今日热榜数据源。',
      meta: 'AIfman Write',
    })
    items.push({
      date: '2026-06-04',
      type: 'thinking',
      typeLabel: 'Thinking',
      icon: '💡',
      color: '#8B5CF6',
      title: '高考文章全流程',
      desc: '从素材到定位到 v7 定稿到发布。反"考上就好了"叙事，选用单立场喊疼风格。',
      meta: '内容输出',
    })
    items.push({
      date: '2026-05-29',
      type: 'building',
      typeLabel: 'Building',
      icon: '⚙️',
      color: '#F59E0B',
      title: 'Portfolio 上线',
      desc: '个人网站部署到 Vercel。六模块单页架构。',
      meta: 'AIfman',
    })
    items.push({
      date: '2026-05-21',
      type: 'building',
      typeLabel: 'Building',
      icon: '⚙️',
      color: '#F59E0B',
      title: 'TTS 迁移成功',
      desc: 'qwen3-tts-flash 模型接入。Cherry/Chelsie/Ryan 音色确认。',
      meta: 'AIfman Video',
    })
    items.push({
      date: '2026-05-07',
      type: 'walking',
      typeLabel: 'Walking',
      icon: '🏃',
      color: '#10B981',
      title: '晨跑 5.2km',
      desc: '晨跑，空气很好，听了《纳瓦尔宝典》的有声书。',
      meta: "配速 6'12\"",
    })

    // Sort by date desc
    return items.sort((a, b) => b.date.localeCompare(a.date))
  }, [readingRecords, exerciseRecords])

  // Filter
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? timeline : timeline.filter(i => i.type === filter)

  const filters = [
    { id: 'all',      label: '全部',   icon: '📋' },
    { id: 'reading',  label: 'Reading', icon: '📚' },
    { id: 'walking',  label: 'Walking', icon: '🏃' },
    { id: 'building', label: 'Building', icon: '⚙️' },
    { id: 'thinking', label: 'Thinking', icon: '💡' },
  ]

  // Group by year
  const grouped = useMemo(() => {
    const g = {}
    filtered.forEach(item => {
      const year = item.date.split('-')[0]
      if (!g[year]) g[year] = []
      g[year].push(item)
    })
    return Object.entries(g).sort((a, b) => b[0].localeCompare(a[0]))
  }, [filtered])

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
            Proof
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4" style={{ color: text }}>
            Journal
          </h1>
          <p className="text-base md:text-lg max-w-xl mx-auto" style={{ color: muted }}>
            AIfman OS 真的有人在运行。这就是证明。
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <section className="px-4 sm:px-6 mb-8">
        <div className="max-w-3xl mx-auto flex flex-wrap justify-center gap-2">
          {filters.map(f => (
            <button key={f.id}
              onClick={() => setFilter(f.id)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                background: filter === f.id ? accent : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'),
                color: filter === f.id ? '#FFFFFF' : muted,
                border: `1px solid ${filter === f.id ? accent : border}`,
              }}>
              <span>{f.icon}</span>
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="pb-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {grouped.map(([year, items]) => (
            <div key={year} className="mb-12">
              {/* Year header */}
              <div className="flex items-center gap-4 mb-6">
                <h2 className="font-serif text-3xl font-bold" style={{ color: text }}>{year}</h2>
                <div className="flex-1 h-px" style={{ background: border }} />
                <span className="text-xs font-medium" style={{ color: muted }}>{items.length} entries</span>
              </div>

              {/* Timeline items */}
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px" style={{ background: isDark ? '#30363D' : '#D1CFC8' }} />

                {items.map((item, idx) => (
                  <div key={idx} className="relative pl-12 pb-8">
                    {/* Dot */}
                    <div className="absolute left-4 -translate-x-1/2 w-3 h-3 rounded-full mt-2"
                      style={{ background: item.color, border: `2px solid ${isDark ? '#0D1117' : '#FAF9F6'}` }} />

                    {/* Card */}
                    <div className="rounded-xl p-5 transition-all hover:shadow-md"
                      style={{ background: cardBg, border: `1px solid ${border}` }}>
                      {/* Meta row */}
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full"
                          style={{ background: `${item.color}20`, color: item.color }}>
                          {item.typeLabel}
                        </span>
                        <span className="text-xs" style={{ color: muted }}>{item.date}</span>
                        {item.meta && (
                          <span className="text-xs" style={{ color: muted }}>· {item.meta}</span>
                        )}
                      </div>
                      {/* Content */}
                      <h3 className="font-serif text-base font-bold mb-1" style={{ color: text }}>
                        {item.icon} {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: muted }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

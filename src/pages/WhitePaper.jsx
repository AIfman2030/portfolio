import { useState, useEffect } from 'react'
import { getConfig } from '../config/siteConfig'

function useSiteConfig() {
  const [config, setConfig] = useState(() => getConfig())
  useEffect(() => {
    const handleStorage = () => setConfig(getConfig())
    window.addEventListener('storage', handleStorage)
    const handleConfigUpdate = () => setConfig(getConfig())
    window.addEventListener('configUpdated', handleConfigUpdate)
    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('configUpdated', handleConfigUpdate)
    }
  }, [])
  return config
}

export default function WhitePaper({ theme }) {
  const isDark = theme === 'dark'
  const config = useSiteConfig()
  const wp = config.whitepaper || {}
  const accent = config.theme?.primaryColor || '#2D6A4F'

  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const altBg = isDark ? '#161B22' : '#F8F7F4'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'

  const version = wp.version || 'v0.1'
  const title = wp.title || 'AIfman OS White Paper'
  const subtitle = wp.subtitle || 'AI时代的人生操作系统'
  const sections = wp.sections || defaultSections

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
            White Paper · {version}
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4 leading-tight" style={{ color: text }}>
            {title}
          </h1>
          <p className="text-base md:text-lg" style={{ color: muted }}>
            {subtitle}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {sections.map((section, idx) => (
            <div key={idx} className="mb-10 md:mb-14">
              {section.heading && (
                <h2 className="font-serif text-xl md:text-2xl font-bold mb-4" style={{ color: text }}>
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, pidx) => (
                <p key={pidx} className="text-sm md:text-base leading-relaxed mb-3" style={{ color: muted }}>
                  {p}
                </p>
              ))}
            </div>
          ))}

          {/* Closing statement */}
          <div className="mt-12 pt-8" style={{ borderTop: `1px solid ${border}` }}>
            <div className="text-center">
              <p className="font-serif text-lg md:text-xl font-bold mb-2" style={{ color: accent }}>
                AIfman OS
              </p>
              <p className="text-sm md:text-base font-medium mb-1" style={{ color: text }}>
                少工作，多赚钱；以书为粮，以路为行。
              </p>
              <p className="text-sm" style={{ color: muted }}>
                AI时代的人生操作系统。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const defaultSections = [
  {
    heading: '前言',
    paragraphs: [
      '如果 AI 能帮助我们完成越来越多的重复劳动，那么，人类应该如何重新设计自己的人生？',
      '过去几百年，我们一直生活在工业时代建立的人生模型中。学习、工作、退休。时间换收入。努力换成长。这套系统曾经推动了社会的发展，也塑造了无数人的人生。',
      '但今天，它开始出现越来越多的问题。越来越多人感到疲惫。越来越多人知道阅读重要，却没有时间阅读。越来越多人知道健康重要，却没有时间运动。越来越多人拥有越来越先进的工具，却拥有越来越少真正属于自己的时间。',
      'AI 的出现，让我开始重新思考一个问题：如果工作的方式改变了，人生的运行方式是否也应该改变？',
      '于是，AIfman OS 诞生了。',
    ],
  },
  {
    heading: '一、为什么需要 AIfman OS？',
    paragraphs: [
      '旧的人生操作系统正在失效。传统的人生模型大致如下：学习 → 工作 → 晋升 → 退休。',
      '这个模型建立在一个前提上：能力主要来自人的时间投入。因此：工作越久，收入越高，经验越多。这是工业时代合理的逻辑。',
      '但是 AI 出现以后，能力开始可以被放大。很多过去需要几个小时完成的工作，现在可能几分钟完成。',
      '于是：真正稀缺的，不再只是时间。而是：如何重新配置时间。',
      '真正的问题，不是工作。真正的问题是：大量重复劳动不断占据人的时间。于是：阅读被推迟，运动被推迟，思考被推迟，创造被推迟。最后，人生只剩下工作。',
      '如果一种生活方式无法持续支持健康、学习和创造，那么问题不一定在人，而可能在于系统。AIfman OS 希望重新设计的，正是这个系统。',
    ],
  },
  {
    heading: '二、什么是 AIfman？',
    paragraphs: [
      'AIfman 有两层含义：AI Freedom Man，借助 AI，获得更多自由的人。也是：爱富 Man。',
      '这里的"富"，不仅仅是财富。更是：时间、健康、认知、创造力、人与世界连接的能力。',
      '因此，AIfman 不是职业，不是身份标签，而是一种主动设计人生的生活方式。',
    ],
  },
  {
    heading: '三、什么是 AIfman OS？',
    paragraphs: [
      'AIfman OS 是一套面向 AI 时代的人生操作系统。',
      '它关注的不是：如何更努力。而是：如何更合理地组织自己的人生。',
      '它帮助人重新配置：时间、身体、认知、创造、财富。',
      'AI 在这里不是目的，而是整个系统的能力引擎。',
    ],
  },
  {
    heading: '四、AIfman OS 的四项原则',
    paragraphs: [
      '少工作。减少重复劳动，释放时间。不是减少创造。真正值得努力的是创造价值，而不是无限延长工作时间。',
      '多赚钱。收入应该更多来自：创造、影响力、个人品牌、长期价值。而不是单纯出售时间。',
      '以书为粮。阅读不是任务，而是认知升级。书籍帮助我们建立长期思考能力，而不是被碎片信息裹挟。',
      '以路为行。路，不只是旅行，更代表：行动、观察、运动、探索。真实世界永远比屏幕更丰富。书给我们知识，路给我们见识。',
    ],
  },
  {
    heading: '五、AI 在 AIfman OS 中的位置',
    paragraphs: [
      'AI 不是人生目标。AI 是能力放大器。',
      '它帮助我们：更快学习，更好表达，更高效创造，更少重复劳动。',
      'AI 不应该替代人的思考，而应该帮助人拥有更多时间去思考。',
    ],
  },
  {
    heading: '六、人生三大系统',
    paragraphs: [
      'AIfman OS 认为，一个可持续的人生需要三个持续运转的系统。',
      '身体（Body）：健康、运动、恢复、行动力。身体是人生操作系统运行的硬件。',
      '认知（Mind）：阅读、思考、学习、知识管理。认知决定创造的边界。',
      '创造（Create）：表达、写作、项目、产品、影响力。创造让认知产生价值。',
      'AI 则贯穿三个系统，持续增强它们的能力。',
    ],
  },
  {
    heading: '七、未来的实践',
    paragraphs: [
      'AIfman OS 不只是一本白皮书。未来，它将继续发展为：',
      'AIfman White Paper：持续迭代的理论。',
      'AIfman Community：实践者社区。',
      'AIfman Space：人生操作系统的现实运行空间。在那里，人们可以阅读、运动、创造、交流，并借助 AI 共同实践 AIfman OS。',
    ],
  },
  {
    heading: '八、开放宣言',
    paragraphs: [
      'AIfman OS 不是一个已经完成的理论。它是一个持续迭代的项目。',
      '我们欢迎质疑。欢迎实践。欢迎修正。欢迎更多人与我们一起重新思考：AI时代，人应该如何生活？',
      '我们相信：真正的财富，不只是收入。真正的成长，不只是学历。真正的效率，不只是更快完成工作。真正的自由，是拥有健康的身体、持续成长的认知，以及创造自己人生的能力。',
    ],
  },
]

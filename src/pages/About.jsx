import { Mail, MapPin, ExternalLink, Send, MessageCircle, BookOpen, AtSign, Globe } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getConfig } from '../config/siteConfig'

export default function About({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()
  const about = config.about || {}

  const bg = isDark ? '#0D1117' : '#FAF9F6'
  const altBg = isDark ? '#161B22' : '#F8F7F4'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const cardBg = isDark ? 'rgba(22,27,34,0.9)' : 'rgba(255,255,255,0.9)'
  const accent = config.theme?.primaryColor || '#2D6A4F'

  const email = about.email || 'xiaofu@example.com'
  const location = about.location || '中国 · 甘肃'
  const copyright = about.copyright || `© ${new Date().getFullYear()} AIfman. All rights reserved.`

  const quickLinks = about.quickLinks || []
  const contacts = about.contacts || []

  const renderIcon = (type) => {
    switch (type) {
      case 'twitter': return <AtSign size={16} />
      case 'github': return <Globe size={16} />
      case 'mail': return <Mail size={16} />
      case 'send': return <Send size={16} />
      case 'message': return <MessageCircle size={16} />
      case 'book': return <BookOpen size={16} />
      case 'location': return <MapPin size={16} />
      case 'feishu': return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2zm4 8h-2v-6h2v6zm0-8h-2V7h2v2z"/>
        </svg>
      )
      default: return <ExternalLink size={16} />
    }
  }

  return (
    <div className="min-h-screen" style={{ background: bg }}>
      {/* Header */}
      <section className="py-16 md:py-24 px-4 sm:px-6 text-center" style={{ borderBottom: `1px solid ${border}` }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-medium tracking-widest uppercase"
            style={{
              background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)',
              color: accent,
            }}>
            About
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4" style={{ color: text }}>
            关于创始人
          </h1>
          <p className="text-base md:text-lg max-w-xl mx-auto" style={{ color: muted }}>
            AIfman OS 的第一位实践者。不是网红，不是 AI 博主，是一个正在用 AI 给自己造自由之路的普通人。
          </p>
        </div>
      </section>

      {/* Founder story */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <img src="/aifman-logo.jpg" alt="AIfman"
              className="w-16 h-16 rounded-full object-cover"
              style={{ border: `2px solid ${border}` }} />
            <div>
              <h2 className="font-serif text-xl font-bold" style={{ color: text }}>AIfman · 艾弗曼</h2>
              <p className="text-sm" style={{ color: muted }}>甘肃深山 → AI 自由职业</p>
            </div>
          </div>

          <div className="space-y-5 text-sm md:text-base leading-relaxed" style={{ color: muted }}>
            {/* 来处 */}
            <div>
              <div className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: accent }}>来处</div>
              <p>
                从甘肃深山走出来。放牛、捡粪、烧土豆的童年。爷爷瘫痪前一直在挖药种地，说"给孙子挣娶媳妇的钱"，到走的那天也没看到孙子娶上媳妇。母亲不识字，一天学没上过，照顾爷爷三十年，是村里出名的好儿媳。
              </p>
              <p className="mt-2">
                靠读书走出大山，考上大学。第一代大学生。
              </p>
            </div>

            {/* 转变 */}
            <div>
              <div className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: accent }}>转变</div>
              <p>
                互联网从业者。被 AI 潮流影响的三年，踩过坑、花过冤枉钱。付费几千学自媒体后发现根本不是学出来的。放下那个较劲的自己，开始用第一性原理思考人生公式。
              </p>
              <p className="mt-2">
                发现 AI 时代"学习→工作→退休"的三段式人生已经失效。于是写了 AIfman OS 白皮书 v0.1，提出用「少工作、多赚钱、以书为粮、以路为行」重新配置人生维度。
              </p>
            </div>

            {/* AIfman 含义 */}
            <div>
              <div className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: accent }}>AIfman 的含义</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                <div className="rounded-xl p-5" style={{ background: cardBg, border: `1px solid ${border}` }}>
                  <div className="font-serif text-base font-bold mb-2" style={{ color: text }}>AI Freedom Man</div>
                  <p className="text-sm" style={{ color: muted }}>
                    能用好 AI 的人，会拥有更多自由。自由不是不工作，是减少重复劳动，把时间重新投入阅读、思考、创造和生活。
                  </p>
                </div>
                <div className="rounded-xl p-5" style={{ background: cardBg, border: `1px solid ${border}` }}>
                  <div className="font-serif text-base font-bold mb-2" style={{ color: text }}>爱富慢</div>
                  <p className="text-sm" style={{ color: muted }}>
                    爱富的人，用对方法，慢慢变富。富 = 认知富 × 时间富 × 健康富 × 钱财富。四者相互促进，缺一不可。
                  </p>
                </div>
              </div>
            </div>

            {/* 正在做 */}
            <div>
              <div className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: accent }}>正在做</div>
              <div className="space-y-2">
                <p>• AIfman OS 白皮书 v0.1 已上线，持续迭代至 v0.5 后正式出版</p>
                <p>• 90 天连续内容输出，公开构建，吸引早期实践者</p>
                <p>• 下一步：AIfman 100 Project，100 人 × 90 天，验证这套系统</p>
                <p>• Building in Public：Writing OS、Video OS、Rap OS、AIfman Animate</p>
              </div>
            </div>

            {/* 座右铭 */}
            <div className="pt-4" style={{ borderTop: `1px solid ${border}` }}>
              <p className="font-serif text-lg font-bold text-center" style={{ color: accent }}>
                少工作，多赚钱，以书为粮，以路为行。
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {[
              { label: '家人和健康', icon: '❤️', desc: '永远第一' },
              { label: '关系', icon: '🤝', desc: '比规则重要' },
              { label: '利他', icon: '🌟', desc: '大于利己' },
              { label: '钱', icon: '💰', desc: '只赚干净的' },
            ].map(v => (
              <div key={v.label} className="text-center p-4 rounded-xl"
                style={{ background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)' }}>
                <div className="text-2xl mb-1">{v.icon}</div>
                <div className="text-xs font-bold" style={{ color: text }}>{v.label}</div>
                <div className="text-[10px] mt-0.5" style={{ color: muted }}>{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three concepts */}
      <section className="py-12 md:py-16 px-4 sm:px-6" style={{ background: altBg, borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-10 text-center" style={{ color: text }}>
            三个概念，一条故事线
          </h2>
          <div className="flex flex-col items-center gap-4">
            {[
              { num: '01', title: 'AIfman', role: '理念', desc: 'AI 时代的新生活方式', link: '/manifesto' },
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

      {/* WeChat QR Code */}
      {about.qrcodes?.wechat && (
        <div className="py-12 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div
              className="flex flex-col md:flex-row items-center gap-6 p-6 rounded-2xl"
              style={{ background: cardBg, border: `1px solid ${border}` }}
            >
              <div className="p-3 rounded-xl flex-shrink-0"
                style={{ background: isDark ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.9)', border: `1px solid ${border}` }}>
                <img src={about.qrcodes.wechat} alt="微信二维码" className="w-32 h-32 md:w-36 md:h-36 object-contain" />
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
                  <MessageCircle size={18} style={{ color: accent }} />
                  <h3 className="font-serif text-lg font-bold" style={{ color: text }}>加我微信</h3>
                </div>
                <p className="text-sm" style={{ color: muted }}>扫码添加微信，和 AIfman 直接交流。</p>
                <p className="text-xs mt-1" style={{ color: muted }}>关于 AIfman OS、001 Plan、合作、或者聊聊都行。</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Social icons */}
      <div className="flex items-center justify-center gap-4 pb-8 px-4">
        {contacts.filter(c => c.enabled !== false && c.url).map((c, index) => (
          <a key={index} href={c.url} target="_blank" rel="noopener noreferrer"
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{
              background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
              border: `1px solid ${border}`,
              color: muted,
            }}
            title={c.name}>
            {c.icon?.length <= 2 ? (
              <span className="text-xl">{c.icon}</span>
            ) : (
              renderIcon(c.icon)
            )}
          </a>
        ))}
      </div>

      {/* Copyright */}
      <p className="text-center text-xs pb-8" style={{ color: muted }}>{copyright}</p>
    </div>
  )
}

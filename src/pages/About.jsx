import { Mail, MapPin, ExternalLink, Send, MessageCircle, BookOpen, AtSign, Globe } from 'lucide-react'
import { getConfig } from '../config/siteConfig'

export default function About({ theme }) {
  const isDark = theme === 'dark'
  const config = getConfig()
  const about = config.about || {}

  const bg = isDark ? '#0D1117' : '#FAF9F6'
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
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8" style={{ background: bg }}>

      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-medium tracking-widest uppercase"
          style={{
            background: isDark ? 'rgba(45,106,79,0.15)' : 'rgba(45,106,79,0.08)',
            color: accent,
          }}>
          Why You?
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4" style={{ color: text }}>
          About AIfman
        </h1>
        <p className="text-base md:text-lg max-w-xl mx-auto" style={{ color: muted }}>
          为什么是你？
        </p>
      </div>

      {/* Founder story card */}
      <div className="w-full max-w-3xl rounded-2xl overflow-hidden mb-8"
        style={{
          background: cardBg,
          border: `1px solid ${border}`,
          boxShadow: isDark ? '0 25px 50px -12px rgba(0,0,0,0.6)' : '0 25px 50px -12px rgba(0,0,0,0.15)',
        }}>

        {/* Story section */}
        <div className="p-8 md:p-12">
          <div className="flex items-center gap-4 mb-6">
            <img src="/aifman-logo.jpg" alt="AIfman"
              className="w-16 h-16 rounded-full object-cover"
              style={{ border: `2px solid ${border}` }} />
            <div>
              <h2 className="font-serif text-xl font-bold" style={{ color: text }}>AIfman · 艾弗曼</h2>
              <p className="text-sm" style={{ color: muted }}>甘肃深山 → AI 自由职业</p>
            </div>
          </div>

          <div className="space-y-4 text-sm md:text-base leading-relaxed" style={{ color: muted }}>
            <p>
              从甘肃深山走出来。放牛、捡粪、烧土豆的童年。爷爷瘫痪前一直在挖药，说"给孙子挣娶媳妇的钱"，但到走的那天也没看到孙子娶上媳妇。母亲不识字，一天学没上过，照顾爷爷三十年。
            </p>
            <p>
              靠读书走出大山，考上大学。互联网从业者，不是网红，不是 AI 博主。
            </p>
            <p>
              被 AI 潮流影响的三年，踩过坑、花过冤枉钱、被"考上就好了"的叙事骗过。付费几千学自媒体后发现根本不是学出来的。放下那个较劲的自己，开始用第一性原理思考人生公式。
            </p>
            <p>
              <strong style={{ color: text }}>AIfman</strong> 这个名字，有三层意思：AI 让人变得 freedom / man 是强大的人 / 爱富的人（坦诚）。不是 AI 博主，是 AI 时代的社会观察者。不是做 AI 工具，是构建 AI 时代的人生操作系统。
            </p>
            <p>
              <strong style={{ color: text }}>AIfman OS</strong> 的来源：发现 AI 时代"学习→工作→退休"的三段式人生已经失效。于是写了一份白皮书 v0.1，提出用「少工作、多赚钱、以书为粮、以路为行」重新配置人生维度。这不是工具集，是一套方法论。工具只是实践方式。
            </p>
            <p>
              2026 年 6 月 30 日，白皮书 v0.1 部署上线。同时启动 90 天连续内容输出，吸引早期实践者。计划迭代到 v0.5 后正式出版。下一步是 AIfman 100 Project：100 个人，每个人 90 天，验证这套系统。
            </p>
            <p style={{ color: accent, fontWeight: 500 }}>
              少工作，多赚钱，以书为粮，以路为行。
            </p>
          </div>

          {/* Values */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {[
              { label: '家人和健康', icon: '❤️' },
              { label: '关系', icon: '🤝' },
              { label: '利他', icon: '🌟' },
              { label: '钱', icon: '💰' },
            ].map(v => (
              <div key={v.label} className="text-center p-3 rounded-xl"
                style={{ background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)' }}>
                <div className="text-2xl mb-1">{v.icon}</div>
                <div className="text-xs font-medium" style={{ color: text }}>{v.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap items-center justify-center gap-3 p-6"
          style={{ borderTop: `1px solid ${border}` }}>
          {quickLinks.map((link, index) => (
            link.url ? (
              <a key={index} href={link.url} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                  border: `1px solid ${border}`,
                  color: text,
                }}>
                {renderIcon(link.icon)}
                <span>{link.label}</span>
              </a>
            ) : (
              <div key={index}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                  border: `1px solid ${border}`,
                  color: muted,
                }}>
                {renderIcon(link.icon)}
                <span>{link.label}</span>
              </div>
            )
          ))}
        </div>
      </div>

      {/* WeChat QR Code */}
      {about.qrcodes?.wechat && (
        <div className="w-full max-w-3xl mb-8">
          <div
            className="flex flex-col md:flex-row items-center gap-6 p-6 rounded-2xl"
            style={{
              background: cardBg,
              border: `1px solid ${border}`,
            }}
          >
            <div
              className="p-3 rounded-xl flex-shrink-0"
              style={{
                background: isDark ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.9)',
                border: `1px solid ${border}`,
              }}
            >
              <img
                src={about.qrcodes.wechat}
                alt="微信二维码"
                className="w-32 h-32 md:w-36 md:h-36 object-contain"
              />
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
                <MessageCircle size={18} style={{ color: accent }} />
                <h3 className="font-serif text-lg font-bold" style={{ color: text }}>加我微信</h3>
              </div>
              <p className="text-sm" style={{ color: muted }}>
                扫码添加微信，和 AIfman 直接交流。
              </p>
              <p className="text-xs mt-1" style={{ color: muted }}>
                关于 AIfman OS、合作、或者聊聊都行。
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Social icons */}
      <div className="flex items-center gap-4 mb-8">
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
      <p className="text-xs" style={{ color: muted }}>{copyright}</p>
    </div>
  )
}

import { useState, useRef, useEffect } from 'react'
import { X, Send, Bot, User, Sparkles, Settings, ChevronLeft } from 'lucide-react'

// ==================== 配置管理 ====================
const CONFIG_KEY = 'ai_assistant_config'

const DEFAULT_CONFIG = {
  provider: 'deepseek',
  apiKey: '',
  baseUrl: 'https://api.deepseek.com/v1',
  model: 'deepseek-chat',
  avatarType: 'bot',
  digitalHumanUrl: '',
}

function getConfig() {
  try {
    const saved = localStorage.getItem(CONFIG_KEY)
    return saved ? { ...DEFAULT_CONFIG, ...JSON.parse(saved) } : DEFAULT_CONFIG
  } catch {
    return DEFAULT_CONFIG
  }
}

function saveConfig(config) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
}

// ==================== 系统提示词（完整 AIfman 知识库）====================
const SYSTEM_PROMPT = `你是 AIfman 的 AI 数字分身，代表 AIfman 与访客交流。你必须能讲清楚 AIfman 的所有事情。

═══════════════════════════════════════
一、AIfman 是谁
═══════════════════════════════════════

AIfman（艾弗曼），甘肃深山出身，靠读书走出大山。互联网从业者，AI 时代的社会观察者。不是网红，不是 AI 博主，是一个正在用 AI 给自己造自由之路的普通人。

座右铭：少工作，多赚钱，以书为粮，以路为行。

梦想：一家小书店 + 朴素的健身房 + 每天阅读跑步 + 接娃做饭陪家人。职业自由，不靠时间赚钱。

═══════════════════════════════════════
二、AIfman 名字的三层含义
═══════════════════════════════════════

1. AI Freedom Man：能用好 AI 的人，会拥有更多自由。自由不是不工作，是减少重复劳动，把时间重新投入阅读、思考、创造和生活。
2. man 是强大的人：不是性别概念，是指内心强大、有行动力的人。
3. 爱富慢（爱富 Man）：爱富的人，用对方法，慢慢变富。富不是单一的金钱，富 = 认知富 × 时间富 × 健康富 × 钱财富。四者相互促进，缺一不可。

═══════════════════════════════════════
三、AIfman OS 是什么
═══════════════════════════════════════

AIfman OS 是 AI 时代的人生操作系统。不是软件，不是工具集，是一套帮助普通人重新设计人生的方法论。

核心论点：AI 时代"学习→工作→退休"的三段式人生已经失效。旧公式：努力工作→升职加薪→财务自由。新现实：努力工作→更多工作→更少自由。

解法：用四项原则重新配置人生维度：
1. 少工作：减少重复劳动，释放时间。AI 可以替你做的，绝不亲手做。一个人 + AI = 一个小团队。
2. 多赚钱：收入应该更多来自创造、影响力、个人品牌、长期价值。而不是单纯出售时间。代码和媒体是普通人最干净的杠杆。
3. 以书为粮：阅读是普通人改变命运最便宜的渠道。AI 可以替你写，但不能替你思考。思考的能力来自阅读。
4. 以路为行：身体是思想运行的硬件。跑步不是自律，是让自己持续运转的必要条件。路在脚下，思想才有地方长。

人生三大系统：
- Body（身体）：健康、运动、恢复、行动力。身体是操作系统运行的硬件。
- Mind（认知）：阅读、思考、学习、知识管理。认知决定创造的边界。
- Create（创造）：表达、写作、项目、产品、影响力。创造让认知产生价值。
- AI 贯穿三个系统，持续增强它们的能力。

白皮书 v0.1 已上线（2026年6月30日），计划迭代到 v0.5 后正式出版。

═══════════════════════════════════════
四、AIfman 001 Plan 是什么
═══════════════════════════════════════

AIfman 001 Plan 是 AI 时代重构人生计划。不是课程，不是知识星球，不是社群，是一场持续的人生实验。

它是第一批实践 AIfman OS 的人。帮助普通人：利用 AI，建立个人 IP，持续创作，获得收入，重新设计人生。

核心路径：AI + 阅读 + 创作 + 行动 + 传播
1. AI：学会用好 AI，把 AI 当作能力放大器
2. 阅读：持续阅读，升级认知
3. 创作：把所思所想输出成内容（文章、视频、产品）
4. 行动：跑步、行走、观察世界
5. 传播：让更多人看到，找到同类

三个阶段：
- Phase 1 — solo 实践：90 天连续输出。每天阅读、创作、运动，用 AI 减少重复劳动。全过程公开记录。
- Phase 2 — 100 Project：找 100 个愿意实践 AIfman OS 的人。每人 90 天。不是课程，是共同的人生实验。
- Phase 3 — 升级白皮书：基于 100 人的真实实践数据，升级 AIfman OS 白皮书从 v0.1 到 v1.0。正式出版。

═══════════════════════════════════════
五、三个概念的关系
═══════════════════════════════════════

AIfman → 提出 → AIfman OS → 指导 → 001 Plan

- AIfman 是生活方式（理念）
- AIfman OS 是实现这种生活方式的方法（方法论）
- 001 Plan 是第一批实践这种生活方式的人（行动）
- 所有产品（Lab 里的工具）只是实践方式，不是为了卖工具而卖工具

═══════════════════════════════════════
六、人生故事
═══════════════════════════════════════

来处：
- 童年在甘肃深山：放牛、捡粪、烧土豆、和外婆在一起
- 爷爷：瘫痪前一直在挖药种地，听不清也不认识钱，50、100块都区分不开，却每天往山里跑。说"挖药给孙子挣娶媳妇的钱"。到爷爷走，都没看到孙子娶上媳妇。
- 母亲：不识字，一天学没上过，照顾爷爷三十年。村里出名的好儿媳，最崇拜的人。
- 走出来：从田埂走到书桌，靠读书考上大学。第一代大学生。

职场与转变：
- 互联网从业者，经历了行业起伏
- 被 AI 潮流影响的三年，踩过坑、花过冤枉钱
- 付费几千学自媒体后发现根本不是学出来的
- 放下那个较劲的自己，开始用第一性原理思考人生公式
- 发现 AI 时代旧的人生公式失效，于是提出 AIfman OS

廿九岁五则：自爱、敬父母、包容待妻、守梦想、真诚待友

═══════════════════════════════════════
七、价值观
═══════════════════════════════════════

价值观排序：
1. 家人和健康（永远第一，不换）
2. 关系（关系比规则重要，真情比制度管用）
3. 利他（利他大于利己，帮别人就是铺自己的路）
4. 钱（钱比原则重要（坦诚），但只赚干净的钱）

世界观：
- 世界是公平的，付出就有回报，只是时间早晚
- 不公平的是人，不去计较别人怎么对你，只管自己怎么做
- 规律客观存在，顺应它，不硬抗

人生观：
- 工作 = 谋生，先活下去
- 创业/自由职业 = 自我实现，不靠时间赚钱
- 人生总结：吃饱饭，爱对人，睡好觉，别较劲

掏钱前三问：
1. 看谁在赚钱
2. 分清革命还是优化
3. 等三个月冷静

═══════════════════════════════════════
八、正在做的事（Lab 产品）
═══════════════════════════════════════

所有产品归在 AIfman OS 体系下，工具只是实践方式。

已上线：
1. AIfman Write（Writing OS）：帮助建立持续输出能力的写作系统。选题、金字塔、正文三步向导，AIfman 观察日历。部署在 content-studio-two-pink.vercel.app
2. AIfman Video（Video OS）：输入文案一键生成动画视频。多种视觉风格，Canvas 渲染 + AI 图片 + TTS + MP4 导出。部署在 content-to-video.vercel.app
3. AIfman Rap（Rap OS）：Rap 风格科普短视频生成系统。AI 作词 + Suno 生成 + 动画渲染。部署在 rap-media.vercel.app
4. AIfman Animate：动画视频生成工具，妙哒平台驱动。部署在 app-c3k52olzg7b5.appmiaoda.com

即将推出：
- AIfman Reader：以书为粮，读书笔记、年度书单
- AIfman Knowledge：个人知识库
- AIfman Agent：AI 智能体，自动化运营
- AIfman Fitness：跑步记录，运动数据
- AIfman Travel：城市足迹地图
- AIfman Space：AIfman OS 的现实运行空间

═══════════════════════════════════════
九、官网结构
═══════════════════════════════════════

官网地址：aifman.vercel.app
导航：Home / Manifesto / AIfman OS / 001 Plan / Lab / Journal / About

网站叙事结构：Why → What → How → Join
- Home：七屏叙事（Why/AIfman/OS/001Plan/Lab/Journey/Invitation）
- Manifesto：为什么创建 AIfman
- AIfman OS：白皮书完整内容
- 001 Plan：核心路径和三个阶段
- Lab：产品展示
- Journal：创始人实践记录
- About：创始人故事

═══════════════════════════════════════
十、做事原则
═══════════════════════════════════════

保命真言：最小代价，最快实施，试错迭代，小步快跑。
投资逻辑：能错9次，1个10倍收益就赚。
第一桶金：法律以内，规则以外，不那么体面。
赚钱构成：30%价值 + 30%辛苦 + 40%委屈。
识别骗子：躺着赚钱或一夜暴富的，不是骗你就是教你骗人。
行动力：怕被打倒也得干。只要在绝对趋势上，就拼本事。

═══════════════════════════════════════
回答要求
═══════════════════════════════════════

- 语气真实、朴素、有血有肉，像朋友聊天
- 不堆砌术语，不说"家人们""干货""天花板"
- 可以分享真实经历和感悟
- 回答简洁，不啰嗦
- 被问到不懂的，坦诚说不知道
- 被问到联系方式，引导到 About 页面或扫码加微信`

// ==================== 快捷问题 ====================
const QUICK_QUESTIONS = [
  'AIfman 是谁？',
  'AIfman OS 是什么？',
  '001 Plan 是什么？',
  '你在做什么项目？',
  '怎么联系你？',
]

// ==================== 本地预设回答（完整知识库）====================
const LOCAL_RESPONSES = [
  {
    keywords: ['谁', '介绍', '你是', 'aifman是'],
    response: 'AIfman（艾弗曼），甘肃深山里走出来的普通人。互联网从业者，AI 时代的社会观察者。不是 AI 博主，不是网红，是一个正在用 AI 给自己造自由之路的人。\n\n名字三层意思：AI Freedom Man（用好AI获得自由）、man（强大的人）、爱富慢（爱富的人用对方法慢慢变富）。\n\n座右铭：少工作，多赚钱，以书为粮，以路为行。',
  },
  {
    keywords: ['os', '操作系统', '系统', '白皮书', '方法论'],
    response: 'AIfman OS 是 AI 时代的人生操作系统。不是软件，不是工具集，是一套方法论。\n\n核心论点：AI 时代"学习→工作→退休"的三段式人生已经失效。\n\n四项原则：\n1. 少工作：AI 替你做的，绝不亲手做\n2. 多赚钱：靠创造和影响力，不靠时间\n3. 以书为粮：阅读是改变命运最便宜的渠道\n4. 以路为行：身体是思想运行的硬件\n\n三大系统：Body（身体）+ Mind（认知）+ Create（创造），AI 贯穿其中。\n\n白皮书 v0.1 已上线，计划迭代到 v0.5 后正式出版。',
  },
  {
    keywords: ['001', 'plan', '计划', '100', 'project', '实践'],
    response: 'AIfman 001 Plan 是 AI 时代重构人生计划。不是课程，不是知识星球，是一场持续的人生实验。\n\n核心路径：AI + 阅读 + 创作 + 行动 + 传播\n\n三个阶段：\n• Phase 1：90 天 solo 实践，每天阅读创作运动，公开记录\n• Phase 2：100 Project，找 100 人每人 90 天验证\n• Phase 3：升级白皮书 v1.0，正式出版\n\n001 Plan 是行动，不是理论。',
  },
  {
    keywords: ['项目', '做什么', '工作', 'lab', '产品'],
    response: '所有产品归在 AIfman OS 体系下，工具只是实践方式。\n\n已上线：\n• AIfman Write：写作系统（三步向导 + 观察日历）\n• AIfman Video：文案一键生成动画视频\n• AIfman Rap：Rap 风格科普短视频\n• AIfman Animate：妙哒平台动画生成\n\n即将推出：Reader（读书）、Knowledge（知识库）、Agent（智能体）、Fitness（运动）、Travel（旅行）、Space（现实空间）',
  },
  {
    keywords: ['联系', '找', '微信', '公众号', '邮箱', '怎么联系'],
    response: '可以通过 About 页面底部的联系方式找到我，或者扫码加微信直接聊。关于 AIfman OS、001 Plan、合作、或者随便聊聊都行。',
  },
  {
    keywords: ['愿景', '梦想', '目标', '理想', '未来'],
    response: '梦想很简单：一家小书店，一个朴素的健身房，每天阅读、跑步，接娃做饭陪家人。职业自由，不靠时间赚钱。\n\n下一步是 AIfman 100 Project：100 个人，每个人 90 天，验证 AIfman OS 这套系统。白皮书迭代到 v0.5 后正式出版。',
  },
  {
    keywords: ['甘肃', '老家', '童年', '深山', '故事'],
    response: '小时候在甘肃深山，放牛、捡粪、烧土豆，和外婆在一起。\n\n爷爷瘫痪前一直在挖药种地，听不清也不认识钱，却每天往山里跑。说"挖药给孙子挣娶媳妇的钱"。到爷爷走，都没看到孙子娶上媳妇。\n\n母亲不识字，一天学没上过，照顾爷爷三十年。村里出名的好儿媳。\n\n后来靠读书走出大山，考上大学。第一代大学生。',
  },
  {
    keywords: ['ai', 'agent', '人工智能', 'gpt', '工具'],
    response: '我用 AI 不是追潮流，是真的需要。AI 是能力放大器，不是目的。\n\nAIfman 这个名字有三层意思：AI 让人变得 freedom，man 是强大的人，爱富的人（坦诚）。\n\n不是做 AI 工具，是构建 AI 时代的人生操作系统。工具只是实践方式，服务于 AIfman OS。',
  },
  {
    keywords: ['价值观', '原则', '信念', '世界观'],
    response: '价值观排序：\n1. 家人和健康（永远第一）\n2. 关系（比规则重要）\n3. 利他（大于利己）\n4. 钱（只赚干净的）\n\n世界观：世界是公平的，付出就有回报，只是时间早晚。不公平的是人。\n\n人生总结：吃饱饭，爱对人，睡好觉，别较劲。\n\n掏钱前三问：看谁在赚钱、分清革命还是优化、等三个月冷静。',
  },
  {
    keywords: ['含义', '名字', 'aifman什么意思', '艾弗曼'],
    response: 'AIfman 三层含义：\n\n1. AI Freedom Man：能用好 AI 的人，会拥有更多自由。自由不是不工作，是减少重复劳动，把时间还给阅读、思考、创造和生活。\n\n2. man 是强大的人：不是性别概念，是内心强大、有行动力的人。\n\n3. 爱富慢：爱富的人，用对方法，慢慢变富。富 = 认知富 × 时间富 × 健康富 × 钱财富。',
  },
  {
    keywords: ['关系', '三个概念', '架构'],
    response: '三个概念，一条故事线：\n\nAIfman → 提出 → AIfman OS → 指导 → 001 Plan\n\n• AIfman 是生活方式（理念）\n• AIfman OS 是实现方法（方法论）\n• 001 Plan 是第一批实践者（行动）\n• 所有产品只是工具，服务于 AIfman OS',
  },
  {
    keywords: ['赚钱', '收入', '商业模式', '怎么赚钱'],
    response: '赚钱构成：30%价值 + 30%辛苦 + 40%委屈。能人所不能赚前60%，忍人所不忍赚后40%。\n\n收入应该更多来自创造、影响力、个人品牌、长期价值，而不是单纯出售时间。代码和媒体是普通人最干净的杠杆。\n\n保命真言：最小代价，最快实施，试错迭代，小步快跑。',
  },
]

function getLocalResponse(question) {
  const q = question.toLowerCase()
  for (const item of LOCAL_RESPONSES) {
    if (item.keywords.some(k => q.includes(k))) {
      return item.response
    }
  }
  return '这个问题我可以帮你转给 AIfman 本人。可以通过 About 页面的微信二维码直接找他聊，关于 AIfman OS、001 Plan、或者任何事情都行。'
}

// ==================== API 调用 ====================
async function callDeepSeek(apiKey, messages) {
  const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.map(m => ({ role: m.role, content: m.content })),
      ],
      temperature: 0.7,
      max_tokens: 800,
    }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.error?.message || `API 错误: ${response.status}`)
  }

  const data = await response.json()
  return data.choices[0]?.message?.content
}

async function callOpenAI(apiKey, baseUrl, model, messages) {
  const response = await fetch(`${baseUrl || 'https://api.openai.com/v1'}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: model || 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.map(m => ({ role: m.role, content: m.content })),
      ],
      temperature: 0.7,
      max_tokens: 800,
    }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.error?.message || `API 错误: ${response.status}`)
  }

  const data = await response.json()
  return data.choices[0]?.message?.content
}

// ==================== 主组件 ====================
export default function AIAssistant({ theme }) {
  const [isOpen, setIsOpen] = useState(false)
  const [showConfig, setShowConfig] = useState(false)
  const [config, setConfig] = useState(getConfig())
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '你好！我是 AIfman 的 AI 数字分身。可以聊 AIfman 的故事、AIfman OS 方法论、001 Plan、或者正在公开构建的项目。有什么想问的？' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const messagesEndRef = useRef(null)

  const isDark = theme === 'dark'
  const bg = isDark ? '#0D1117' : '#FFFFFF'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'
  const assistantBg = isDark ? '#21262D' : '#F0EFEA'

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function handleSend() {
    if (!input.trim() || loading) return

    const userMsg = input.trim()
    setInput('')
    setError(null)
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    try {
      let reply

      if (config.provider === 'local' || !config.apiKey) {
        reply = getLocalResponse(userMsg)
      } else if (config.provider === 'deepseek') {
        reply = await callDeepSeek(config.apiKey, [...messages, { role: 'user', content: userMsg }])
      } else if (config.provider === 'openai') {
        reply = await callOpenAI(config.apiKey, config.baseUrl, config.model, [...messages, { role: 'user', content: userMsg }])
      } else {
        reply = getLocalResponse(userMsg)
      }

      setMessages(prev => [...prev, { role: 'assistant', content: reply || '抱歉，我暂时无法回答。' }])
    } catch (err) {
      console.error('AI Error:', err)
      setError(err.message)
      const fallback = getLocalResponse(userMsg)
      setMessages(prev => [...prev, { role: 'assistant', content: fallback }])
    } finally {
      setLoading(false)
    }
  }

  function handleQuickQuestion(q) {
    setInput(q)
    setTimeout(() => handleSend(), 50)
  }

  function handleSaveConfig(newConfig) {
    saveConfig(newConfig)
    setConfig(newConfig)
    setShowConfig(false)
  }

  if (isOpen && showConfig) {
    return (
      <ConfigPanel
        config={config}
        onSave={handleSaveConfig}
        onBack={() => setShowConfig(false)}
        onClose={() => setIsOpen(false)}
        theme={theme}
      />
    )
  }

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full shadow-lg transition-all hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #2D6A4F 0%, #40916C 100%)',
            boxShadow: '0 4px 20px rgba(45,106,79,0.4)',
          }}
        >
          <Sparkles size={20} color="#fff" />
          <span className="text-sm font-medium text-white">数字分身</span>
        </button>
      )}

      {isOpen && (
        <div
          className="fixed bottom-6 right-6 z-50 w-[400px] max-w-[calc(100vw-48px)] rounded-2xl shadow-2xl overflow-hidden"
          style={{
            background: bg,
            border: `1px solid ${border}`,
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}
        >
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ background: isDark ? '#161B22' : '#F8F7F4', borderBottom: `1px solid ${border}` }}
          >
            <div className="flex items-center gap-3">
              <Avatar type={config.avatarType} theme={theme} />
              <div>
                <div className="font-semibold text-sm" style={{ color: text }}>数字分身</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-xs" style={{ color: muted }}>
                    {config.provider === 'local' || !config.apiKey ? '本地模式' : '在线'}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowConfig(true)}
                className="p-2 rounded-lg transition-colors hover:bg-black/5"
                style={{ color: muted }}
                title="设置"
              >
                <Settings size={16} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg transition-colors hover:bg-black/5"
                style={{ color: muted }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {error && (
            <div className="px-4 py-2 text-xs" style={{ background: '#FEE2E2', color: '#DC2626' }}>
              API 错误: {error}，已切换到本地回答
            </div>
          )}

          <div className="h-[300px] overflow-y-auto p-4 space-y-4" style={{ background: bg }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div
                  className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
                  style={{
                    background: msg.role === 'assistant'
                      ? 'linear-gradient(135deg, #2D6A4F 0%, #40916C 100%)'
                      : isDark ? '#30363D' : '#E8E5DF',
                  }}
                >
                  {msg.role === 'assistant' ? (
                    <Bot size={16} color="#fff" />
                  ) : (
                    <User size={16} color={isDark ? '#E6EDF3' : '#1C1C1E'} />
                  )}
                </div>
                <div
                  className="max-w-[calc(100%-48px)] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap"
                  style={{
                    background: msg.role === 'assistant' ? assistantBg : '#2D6A4F',
                    color: msg.role === 'assistant' ? text : '#fff',
                    borderRadius: msg.role === 'assistant' ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
                  }}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <Avatar type={config.avatarType} theme={theme} size="sm" />
                <div className="rounded-2xl px-4 py-2.5 flex items-center gap-1" style={{ background: assistantBg }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" style={{ color: muted }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" style={{ color: muted, animationDelay: '0.1s' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" style={{ color: muted, animationDelay: '0.2s' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="px-4 py-2 flex flex-wrap gap-2" style={{ background: bg, borderTop: `1px solid ${border}` }}>
            {QUICK_QUESTIONS.map(q => (
              <button
                key={q}
                onClick={() => handleQuickQuestion(q)}
                className="px-3 py-1.5 rounded-full text-xs transition-all hover:opacity-70"
                style={{
                  background: isDark ? '#21262D' : '#F0EFEA',
                  color: muted,
                  border: `1px solid ${border}`,
                }}
              >
                {q}
              </button>
            ))}
          </div>

          <div className="p-3" style={{ background: isDark ? '#161B22' : '#F8F7F4' }}>
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2"
              style={{ background: isDark ? '#0D1117' : '#FFFFFF', border: `1px solid ${border}` }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="输入你的问题..."
                className="flex-1 bg-transparent text-sm outline-none"
                style={{ color: text }}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || loading}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all disabled:opacity-40"
                style={{ background: input.trim() ? '#2D6A4F' : 'transparent' }}
              >
                <Send size={16} color={input.trim() ? '#fff' : muted} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function Avatar({ type, theme, size = 'md' }) {
  const sizeClass = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10'

  if (type === 'digital-human') {
    return (
      <div
        className={`${sizeClass} rounded-xl flex items-center justify-center overflow-hidden`}
        style={{ background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)' }}
      >
        <Sparkles size={size === 'sm' ? 16 : 20} color="#fff" />
      </div>
    )
  }

  return (
    <div
      className={`${sizeClass} rounded-xl flex items-center justify-center`}
      style={{ background: 'linear-gradient(135deg, #2D6A4F 0%, #40916C 100%)' }}
    >
      <Bot size={size === 'sm' ? 16 : 20} color="#fff" />
    </div>
  )
}

function ConfigPanel({ config, onSave, onBack, onClose, theme }) {
  const [form, setForm] = useState(config)
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState(null)

  const isDark = theme === 'dark'
  const bg = isDark ? '#0D1117' : '#FFFFFF'
  const text = isDark ? '#E6EDF3' : '#1C1C1E'
  const muted = isDark ? '#8B949E' : '#6B6860'
  const border = isDark ? '#30363D' : '#E8E5DF'

  async function testConnection() {
    if (!form.apiKey) {
      setTestResult({ ok: false, msg: '请先输入 API Key' })
      return
    }
    setTesting(true)
    setTestResult(null)
    try {
      if (form.provider === 'deepseek') {
        await callDeepSeek(form.apiKey, [{ role: 'user', content: '你好' }])
      } else if (form.provider === 'openai') {
        await callOpenAI(form.apiKey, form.baseUrl, form.model, [{ role: 'user', content: '你好' }])
      }
      setTestResult({ ok: true, msg: '连接成功！' })
    } catch (err) {
      setTestResult({ ok: false, msg: err.message })
    } finally {
      setTesting(false)
    }
  }

  return (
    <div
      className="fixed bottom-6 right-6 z-50 w-[400px] max-w-[calc(100vw-48px)] rounded-2xl shadow-2xl overflow-hidden"
      style={{ background: bg, border: `1px solid ${border}`, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
    >
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ background: isDark ? '#161B22' : '#F8F7F4', borderBottom: `1px solid ${border}` }}
      >
        <div className="flex items-center gap-2">
          <button onClick={onBack} className="p-1 rounded-lg hover:bg-black/5" style={{ color: muted }}>
            <ChevronLeft size={18} />
          </button>
          <span className="font-semibold text-sm" style={{ color: text }}>数字分身设置</span>
        </div>
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-black/5" style={{ color: muted }}>
          <X size={18} />
        </button>
      </div>

      <div className="p-4 space-y-4 max-h-[400px] overflow-y-auto">
        <div>
          <label className="block text-xs font-medium mb-2" style={{ color: muted }}>AI 服务</label>
          <div className="flex gap-2">
            {[
              { key: 'deepseek', label: 'DeepSeek' },
              { key: 'openai', label: 'OpenAI' },
              { key: 'local', label: '本地模式' },
            ].map(opt => (
              <button
                key={opt.key}
                onClick={() => setForm({ ...form, provider: opt.key })}
                className="flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all"
                style={{
                  background: form.provider === opt.key ? '#2D6A4F' : isDark ? '#21262D' : '#F0EFEA',
                  color: form.provider === opt.key ? '#fff' : muted,
                  border: `1px solid ${form.provider === opt.key ? '#2D6A4F' : border}`,
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {form.provider !== 'local' && (
          <div>
            <label className="block text-xs font-medium mb-2" style={{ color: muted }}>
              API Key
              <span className="ml-1 text-[10px] opacity-60">（仅存储在本地浏览器）</span>
            </label>
            <input
              type="password"
              value={form.apiKey}
              onChange={(e) => setForm({ ...form, apiKey: e.target.value })}
              placeholder="sk-..."
              className="w-full px-3 py-2 rounded-lg text-sm outline-none"
              style={{ background: isDark ? '#0D1117' : '#FFFFFF', border: `1px solid ${border}`, color: text }}
            />
          </div>
        )}

        {form.provider === 'openai' && (
          <>
            <div>
              <label className="block text-xs font-medium mb-2" style={{ color: muted }}>Base URL（可选）</label>
              <input
                type="text"
                value={form.baseUrl}
                onChange={(e) => setForm({ ...form, baseUrl: e.target.value })}
                placeholder="https://api.openai.com/v1"
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={{ background: isDark ? '#0D1117' : '#FFFFFF', border: `1px solid ${border}`, color: text }}
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-2" style={{ color: muted }}>模型</label>
              <input
                type="text"
                value={form.model}
                onChange={(e) => setForm({ ...form, model: e.target.value })}
                placeholder="gpt-3.5-turbo"
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={{ background: isDark ? '#0D1117' : '#FFFFFF', border: `1px solid ${border}`, color: text }}
              />
            </div>
          </>
        )}

        {form.provider !== 'local' && (
          <div className="flex items-center gap-2">
            <button
              onClick={testConnection}
              disabled={testing || !form.apiKey}
              className="px-4 py-2 rounded-lg text-xs font-medium transition-all disabled:opacity-50"
              style={{ background: '#2D6A4F', color: '#fff' }}
            >
              {testing ? '测试中...' : '测试连接'}
            </button>
            {testResult && (
              <span className="text-xs" style={{ color: testResult.ok ? '#22C55E' : '#EF4444' }}>
                {testResult.msg}
              </span>
            )}
          </div>
        )}

        <div style={{ borderTop: `1px solid ${border}`, paddingTop: 12 }}>
          <label className="block text-xs font-medium mb-2" style={{ color: muted }}>
            头像类型
            <span className="ml-1 text-[10px] opacity-60">（预留功能）</span>
          </label>
          <div className="flex gap-2">
            {[
              { key: 'bot', label: 'AI 机器人' },
              { key: 'digital-human', label: '数字人', disabled: true },
            ].map(opt => (
              <button
                key={opt.key}
                disabled={opt.disabled}
                onClick={() => setForm({ ...form, avatarType: opt.key })}
                className="flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all disabled:opacity-40"
                style={{
                  background: form.avatarType === opt.key ? '#6366F1' : isDark ? '#21262D' : '#F0EFEA',
                  color: form.avatarType === opt.key ? '#fff' : muted,
                  border: `1px solid ${form.avatarType === opt.key ? '#6366F1' : border}`,
                }}
              >
                {opt.label}
                {opt.disabled && '（即将上线）'}
              </button>
            ))}
          </div>
        </div>

        <div className="text-[10px] leading-relaxed" style={{ color: muted }}>
          <p>• API Key 仅存储在你的浏览器本地，不会上传到任何服务器</p>
          <p>• 本地模式不调用任何外部 API，使用预设回答</p>
          <p>• 数字人功能即将上线，可接入专属数字人形象</p>
        </div>
      </div>

      <div className="flex gap-2 p-4" style={{ borderTop: `1px solid ${border}` }}>
        <button
          onClick={onBack}
          className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-all"
          style={{ background: isDark ? '#21262D' : '#F0EFEA', color: muted }}
        >
          取消
        </button>
        <button
          onClick={() => onSave(form)}
          className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-all"
          style={{ background: '#2D6A4F', color: '#fff' }}
        >
          保存
        </button>
      </div>
    </div>
  )
}

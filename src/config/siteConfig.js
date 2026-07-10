// ==================== AIfman 网站配置中心 v4 ====================
// IA 重构 v6: 统一品牌架构，单一叙事线
// Home → Manifesto → OS → Lab → Journal → About

const DEFAULT_CONFIG = {
  // ===== Hero 区域配置 =====
  hero: {
    enabled: true,
    brandName: 'AIfman',
    tag: '甘肃深山 → AI 自由职业',
    name: 'AIfman',
    heroStatement: '重新设计 AI 时代的人生',
    osTagline: 'AIfman',
    osSubtitle: 'AI 时代的人生操作系统',
    btnPrimary: '阅读白皮书',
    btnSecondary: '探索 AIfman OS',
    btnTertiary: '进入 Lab',
    avatar: '/avatar.jpg',
  },

  // ===== 社交媒体配置 =====
  social: {
    enabled: true,
    platforms: [
      { name: '抖音', icon: '📱', fans: '1200', works: '45', color: '#000000', enabled: true },
      { name: '视频号', icon: '🎬', fans: '800', works: '32', color: '#07C160', enabled: true },
      { name: '快手', icon: '🎯', fans: '600', works: '28', color: '#FF4906', enabled: true },
      { name: '公众号', icon: '📝', fans: '350', works: '15', color: '#2D6A4F', enabled: true },
    ],
  },

  // ===== White Paper 白皮书配置 =====
  whitepaper: {
    enabled: true,
    version: 'v0.1',
    title: 'AIfman OS White Paper',
    subtitle: 'AI时代的人生操作系统',
  },

  // ===== Manifesto 宣言配置 =====
  manifesto: {
    enabled: true,
    title: 'Why AIfman?',
    subtitle: '因为 AI 时代，旧的人生公式已经失效了。',
    problemTitle: '工作越来越多，自由越来越少',
  },

  // ===== Dashboard 大盘配置 =====
  dashboard: {
    enabled: true,
    subtitle: 'AIfman OS 正在运行',
    outputs: 428,
    cities: 18,
    whitepaper: 'v0.1',
  },

  // ===== Lab 产品配置 =====
  lab: {
    enabled: true,
    title: 'AIfman Lab',
    subtitle: 'These applications are built to practice AIfman OS.',
    // 成熟产品（Featured）
    featured: [
      {
        id: 1,
        name: 'AIfman Write',
        desc: '帮助建立持续输出能力的写作系统。选题、金字塔、正文三步向导，AIfman 观察日历，每日内容推送闭环。',
        icon: '✍️',
        color: '#6366F1',
        url: 'https://content-studio-two-pink.vercel.app',
        external: true,
        enabled: true,
        features: ['React', 'Vite', 'AIfman 观察日历', '三步向导'],
        images: [
          'https://placehold.co/600x340/6366F1/ffffff?text=AIfman+Write',
          'https://placehold.co/600x340/4F46E5/ffffff?text=Content+Calendar',
        ],
      },
      {
        id: 2,
        name: 'AIfman Video',
        desc: '输入文案一键生成动画视频。多种视觉风格，Canvas 渲染 + AI 图片 + 双 TTS + 声音复刻 + MP4 导出。',
        icon: '🎬',
        color: '#d97706',
        url: 'https://content-to-video.vercel.app',
        external: true,
        enabled: true,
        features: ['Canvas渲染', 'AI图片', '双TTS', 'MP4导出'],
        images: [
          'https://placehold.co/600x340/d97706/ffffff?text=AIfman+Video',
          'https://placehold.co/600x340/b45309/ffffff?text=Visual+Styles',
        ],
      },
      {
        id: 3,
        name: 'AIfman Rap',
        desc: 'Rap 风格科普短视频生成系统。AI 作词 + Suno 生成 + 动画渲染，把知识用说唱的方式传播出去。',
        icon: '🎤',
        color: '#e11d48',
        url: 'https://rap-media.vercel.app',
        external: true,
        enabled: true,
        features: ['AI作词', 'Suno生成', '动画渲染', '竖屏9:16'],
        images: [
          'https://placehold.co/600x340/e11d48/ffffff?text=AIfman+Rap',
        ],
      },
      {
        id: 4,
        name: 'AIfman Animate',
        desc: '动画视频生成工具。妙哒平台驱动，输入文案自动生成动画短视频，多风格可选。',
        icon: '🎞️',
        color: '#8b5cf6',
        url: 'https://app-c3k52olzg7b5.appmiaoda.com',
        external: true,
        enabled: true,
        features: ['动画生成', '多风格', '妙哒平台', '一键导出'],
        images: [
          'https://placehold.co/600x340/8b5cf6/ffffff?text=AIfman+Animate',
        ],
      },
    ],
    // Coming Soon
    comingSoon: [
      { id: 10, name: 'AIfman Reader', desc: '以书为粮。读书笔记、摘录金句、年度书单、阅读轨迹。', icon: '📚', color: '#059669' },
      { id: 11, name: 'AIfman Knowledge', desc: '个人知识库。碎片灵感自动归档，AI 辅助关联检索。', icon: '🧠', color: '#7c3aed' },
      { id: 12, name: 'AIfman Agent', desc: 'AI 智能体。自动化运营，一个人 + AI = 一个小团队。', icon: '🤖', color: '#0891b2' },
      { id: 13, name: 'AIfman Fitness', desc: '朴素的健身房。跑步记录，运动数据可视化。', icon: '🏃', color: '#dc2626' },
      { id: 14, name: 'AIfman Travel', desc: '以路为行。城市足迹地图，旅记时间线。', icon: '🗺️', color: '#ca8a04' },
      { id: 15, name: 'AIfman Space', desc: 'AIfman OS 的现实运行空间。阅读、运动、创造、交流。', icon: '🏠', color: '#4f46e5' },
    ],
  },

  // ===== 读书模块配置（Journal 引用）=====
  reading: {
    enabled: true,
    title: '读书 · 以书为粮',
    subtitle: '读有所思，思有所得',
    overview: {
      enabled: true,
      target: 24,
      total: 12,
      pages: 3680,
      hours: 156,
      streak: 45,
    },
    current: {
      enabled: true,
      name: '纳瓦尔宝典',
      cover: '📚',
      progress: 68,
      summary: '财富是睡觉时也能赚钱的资产，代码和媒体是普通人的杠杆。',
    },
    records: [
      { id: 1, name: '穷查理宝典', cover: '📖', summary: '多元思维模型是理解世界的工具箱。', readAt: '2026-03-15', rating: 5, pages: 580 },
      { id: 2, name: '原则', cover: '📖', summary: '极度透明 + 极度求真 = 高效决策。', readAt: '2026-02-20', rating: 5, pages: 592 },
      { id: 3, name: '黑天鹅', cover: '📖', summary: '世界由极端、未知、小概率事件主导。', readAt: '2026-01-10', rating: 4, pages: 450 },
    ],
  },

  // ===== 跑步模块配置（Journal 引用）=====
  exercise: {
    enabled: true,
    title: '锻炼 · 以路为行',
    motto: '不是自律，是习惯',
    stats: {
      enabled: true,
      streak: 30,
      yearDistance: 200,
      weekDistance: 15,
    },
    trajectory: {
      enabled: true,
      title: '跑步轨迹全貌',
      subtitle: '📍 兰州 → 天水 → 西安',
      cities: [
        { name: '兰州', lng: 103.73, lat: 36.03 },
        { name: '天水', lng: 105.72, lat: 34.58 },
        { name: '西安', lng: 108.95, lat: 34.27 },
        { name: '成都', lng: 104.07, lat: 30.57 },
        { name: '重庆', lng: 106.55, lat: 29.57 },
        { name: '北京', lng: 116.40, lat: 39.90 },
        { name: '上海', lng: 121.47, lat: 31.23 },
      ],
    },
    records: [
      { id: 1, date: '2026-05-07', distance: 5.2, duration: '32:15', pace: '6\'12"', note: '晨跑，听了《纳瓦尔宝典》有声书。' },
      { id: 2, date: '2026-05-05', distance: 8.0, duration: '52:30', pace: '6\'33"', note: '傍晚跑，状态一般，但坚持下来了。' },
      { id: 3, date: '2026-05-02', distance: 10.0, duration: '65:00', pace: '6\'30"', note: '周末长距离，突破10公里。' },
    ],
  },

  // ===== About 配置 =====
  about: {
    enabled: true,
    title: 'About AIfman',
    subtitle: '为什么是你？',
    email: 'xiaofu@example.com',
    location: '中国 · 甘肃',
    copyright: '',
    qrcodes: {
      wechat: '/wechat-qrcode.png',
      wechatOfficial: '',
    },
    quickLinks: [
      { icon: 'feishu', label: '飞书知识库', url: '#' },
      { icon: 'twitter', label: 'X (Twitter)', url: 'https://twitter.com/xiaofu' },
      { icon: 'github', label: 'GitHub', url: 'https://github.com/xiaofu' },
      { icon: 'location', label: '中国 · 甘肃', url: null },
    ],
    contacts: [
      { name: 'GitHub', icon: 'github', url: 'https://github.com/xiaofu', enabled: true },
      { name: '推特', icon: 'twitter', url: 'https://twitter.com/xiaofu', enabled: true },
      { name: '抖音', icon: '📱', url: 'https://douyin.com/user/xiaofu', enabled: true },
      { name: '邮箱', icon: 'mail', url: 'mailto:xiaofu@example.com', enabled: true },
      { name: '微信', icon: 'message', url: '/wechat-qrcode.png', enabled: true },
    ],
  },

  // ===== 主题配置 =====
  theme: {
    primaryColor: '#2D6A4F',
    darkMode: 'auto',
  },
}

// ==================== 配置管理工具 ====================

// v8: add 001 Plan route + brand v2
const CONFIG_KEY = 'portfolio_config_v8' // v7: add Lab admin module + hide admin button

export function getConfig() {
  if (typeof window === 'undefined') return DEFAULT_CONFIG

  try {
    const saved = localStorage.getItem(CONFIG_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      const merged = deepMerge(DEFAULT_CONFIG, parsed)
      if (JSON.stringify(merged) !== JSON.stringify(parsed)) {
        localStorage.setItem(CONFIG_KEY, JSON.stringify(merged))
      }
      return merged
    }
  } catch (e) {
    console.error('Failed to load config:', e)
    try { localStorage.removeItem(CONFIG_KEY) } catch {}
  }

  const initial = JSON.parse(JSON.stringify(DEFAULT_CONFIG))
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(initial))
  } catch (e) {
    console.error('Failed to save default config:', e)
  }
  return initial
}

export function saveConfig(config) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
    window.dispatchEvent(new Event('configUpdated'))
    return true
  } catch (e) {
    console.error('Failed to save config:', e)
    return false
  }
}

export function resetConfig() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(CONFIG_KEY)
}

export function exportConfig() {
  const config = getConfig()
  const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `aifman-config-${new Date().toISOString().split('T')[0]}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function importConfig(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const config = JSON.parse(e.target.result)
        saveConfig(config)
        resolve(config)
      } catch (err) {
        reject(err)
      }
    }
    reader.onerror = reject
    reader.readAsText(file)
  })
}

function deepMerge(defaults, overrides) {
  const result = { ...defaults }
  for (const key in overrides) {
    if (overrides[key] !== null && typeof overrides[key] === 'object' && !Array.isArray(overrides[key])) {
      result[key] = deepMerge(defaults[key] || {}, overrides[key])
    } else {
      result[key] = overrides[key]
    }
  }
  return result
}

export function useSiteConfig() {
  const [config, setConfigState] = useState(() => getConfig())
  const setConfig = (newConfig) => {
    setConfigState(newConfig)
    saveConfig(newConfig)
  }
  const updateModule = (moduleName, moduleConfig) => {
    const updated = { ...config, [moduleName]: { ...config[moduleName], ...moduleConfig } }
    setConfig(updated)
  }
  return { config, setConfig, updateModule, reset: resetConfig }
}

export default DEFAULT_CONFIG

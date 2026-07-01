// ==================== 网站配置中心 ====================
// 所有模块的默认配置，支持 localStorage 覆盖

const DEFAULT_CONFIG = {
  // ===== Hero 区域配置 =====
  hero: {
    enabled: true,
    brandName: 'AIfman', // 左上角品牌名
    tag: '甘肃深山 → AI 自由职业',
    avatar: '🧑‍💻', // 可以是 emoji 或图片 URL
    name: 'AIfman',
    title: 'AIfman · 艾弗曼',
    subtitle: '思想开辟者 · 用 AI 给自己造一条自由的路',
    motto: '少工作，多赚钱，以书为粮，以路为行',
    // New Hero fields for six-module redesign
    heroStatement: '重新设计 AI 时代的人生',
    osTagline: 'AIfman OS',
    osSubtitle: 'AI 时代的人生操作系统',
    btnPrimary: '阅读白皮书',
    btnSecondary: '我的故事',
    btnTertiary: '开始体验',
    // 打字机效果
    typewriter: {
      enabled: true,
      texts: ['AI开发者', '自媒体作者', '终身学习者'],
      fixedText: '我是',
      fixedColor: '#D4A574',
      typingColor: '#2D6A4F',
      typingSpeed: 100,
      deleteSpeed: 50,
      pauseTime: 2000,
    },
    buttons: [
      { label: '阅读白皮书', link: '/whitepaper', icon: 'BookOpen', primary: true },
      { label: '我的故事', link: '/journey', icon: 'Zap', primary: false },
      { label: '开始体验', link: '/os', icon: 'Activity', primary: false },
    ],
  },

  // ===== 社交媒体配置 =====
  social: {
    enabled: true,
    title: '自媒体+AI实验',
    subtitle: '少工作多赚钱的路径：用AI放大个人产出，一个人干出一个小团队的量',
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
    problem: [
      'AI 本该让人更自由。但现实中，大多数人的工作时间并没有减少——只是换了一种方式忙碌。',
      '问题不在 AI。问题在于：我们还在用工业时代的思维方式，去使用信息时代的工具。',
      '旧公式：努力工作 → 升职加薪 → 财务自由。新现实：努力工作 → 更多工作 → 更少自由。',
    ],
    conclusion: 'AIfman 是答案。不是另一个「成功学」，而是一套正在运行的、可以被验证的人生操作系统。',
  },

  // ===== Dashboard 大盘配置 =====
  dashboard: {
    enabled: true,
    subtitle: 'AIfman OS 正在运行',
    outputs: 428,
    cities: 18,
    whitepaper: 'v0.1',
  },

  // ===== 作品展示配置 — Building in Public =====
  works: {
    enabled: true,
    title: 'Building in Public',
    subtitle: '所有产品都属于 AIfman OS —— AI 时代的人生操作系统，工具只是实践方式',
    showOnHero: true,
    // 项目分类
    categories: [
      { id: 'all', name: '全部', icon: 'grid', enabled: true },
      { id: 'writing-os', name: 'Writing OS', icon: 'pen', enabled: true },
      { id: 'video-os', name: 'Video OS', icon: 'zap', enabled: true },
      { id: 'os', name: 'AIfman OS', icon: 'brain', enabled: true },
      { id: 'reading-os', name: 'Reading OS', icon: 'book', enabled: true },
      { id: 'fitness-os', name: 'Fitness OS', icon: 'activity', enabled: true },
      { id: 'knowledge-os', name: 'Knowledge OS', icon: 'brain', enabled: true },
      { id: 'travel-os', name: 'Travel OS', icon: 'map', enabled: true },
    ],
    // 开放合作区域
    collaboration: {
      enabled: true,
      title: '开放合作中',
      subtitle: '寻求 AI 产品开发与出海合作',
      buttonText: '联系我',
      buttonLink: '/connect',
    },
    items: [
      {
        id: 1,
        name: 'Writing OS · 内容工坊',
        desc: '帮助建立持续输出能力的写作系统。选题→金字塔→正文三步向导，AIfman 观察日历，每日内容推送闭环。',
        icon: '✍️',
        color: '#6366F1',
        url: 'https://content-studio-two-pink.vercel.app',
        external: true,
        enabled: true,
        category: 'writing-os',
        features: ['React', 'Vite', 'AIfman 观察日历', '三步向导'],
        images: [
          'https://placehold.co/600x340/6366F1/ffffff?text=Writing+OS',
          'https://placehold.co/600x340/4F46E5/ffffff?text=Content+Calendar',
          'https://placehold.co/600x340/4338CA/ffffff?text=Three+Step+Wizard',
        ],
      },
      {
        id: 2,
        name: 'Video OS · Content2Video',
        desc: '输入文案一键生成动画视频。11种视觉风格(含3D猫/玄学/都市精英角色动画)，Canvas渲染+AI图片+双TTS+声音复刻+MP4导出。',
        icon: '🎬',
        color: '#d97706',
        url: 'https://content-to-video.vercel.app',
        external: true,
        enabled: true,
        category: 'video-os',
        features: ['Canvas渲染', 'AI图片', '双TTS', '声音复刻', 'MP4导出'],
        images: [
          'https://placehold.co/600x340/d97706/ffffff?text=Video+OS',
          'https://placehold.co/600x340/b45309/ffffff?text=11+Visual+Styles',
          'https://placehold.co/600x340/92400e/ffffff?text=Voice+Clone+MP4',
        ],
      },
      {
        id: 3,
        name: 'AIfman OS · 白皮书',
        desc: 'AI 时代的人生操作系统方法论。「学习→工作→退休」模型失效，重新配置人生维度。少工作、多赚钱、以书为粮、以路为行。',
        icon: '📄',
        color: '#2D6A4F',
        url: '/manifesto',
        external: false,
        enabled: true,
        category: 'os',
        features: ['方法论', '白皮书 v0.1', '开放框架'],
        images: [
          'https://placehold.co/600x340/2D6A4F/ffffff?text=AIfman+OS',
          'https://placehold.co/600x340/1B4332/ffffff?text=White+Paper+v0.1',
        ],
      },
      {
        id: 4,
        name: 'Rap OS · 科普短视频',
        desc: 'Rap 风格科普短视频生成系统。AI 作词 + Suno 生成 + 动画渲染，把知识用说唱的方式传播出去。',
        icon: '🎤',
        color: '#e11d48',
        url: 'https://content-to-video.vercel.app',
        external: true,
        enabled: true,
        category: 'video-os',
        features: ['AI作词', 'Suno生成', '动画渲染', '竖屏9:16'],
        images: [
          'https://placehold.co/600x340/e11d48/ffffff?text=Rap+OS',
          'https://placehold.co/600x340/be123c/ffffff?text=AI+Suno+Rap',
        ],
      },
      {
        id: 5,
        name: 'Reading OS · 读书系统',
        desc: '以书为粮。读书笔记、摘录金句、年度书单、阅读轨迹。用 AI 提炼每本书的核心认知，形成个人知识图谱。',
        icon: '📚',
        color: '#059669',
        enabled: false,
        category: 'reading-os',
        features: ['即将推出', '读书笔记', '知识图谱'],
        images: [
          'https://placehold.co/600x340/059669/ffffff?text=Reading+OS',
        ],
      },
      {
        id: 6,
        name: 'Fitness OS · 健身系统',
        desc: '朴素的健身房，跑步记录，运动数据可视化。以路为行，把锻炼变成生活节律的一部分。',
        icon: '🏃',
        color: '#dc2626',
        enabled: false,
        category: 'fitness-os',
        features: ['即将推出', '跑步地图', '运动日历'],
        images: [
          'https://placehold.co/600x340/dc2626/ffffff?text=Fitness+OS',
        ],
      },
      {
        id: 7,
        name: 'Knowledge OS · 知识系统',
        desc: '个人知识库。碎片灵感自动归档，AI 辅助关联检索，让每个想法都有迹可循。',
        icon: '🧠',
        color: '#7c3aed',
        enabled: false,
        category: 'knowledge-os',
        features: ['即将推出', '知识库', 'AI检索'],
        images: [
          'https://placehold.co/600x340/7c3aed/ffffff?text=Knowledge+OS',
        ],
      },
      {
        id: 8,
        name: 'Travel OS · 行旅系统',
        desc: '以路为行。城市足迹地图，旅记时间线，把每段旅程沉淀为人生叙事。',
        icon: '🗺️',
        color: '#0891b2',
        enabled: false,
        category: 'travel-os',
        features: ['即将推出', '足迹地图', '旅记时间线'],
        images: [
          'https://placehold.co/600x340/0891b2/ffffff?text=Travel+OS',
        ],
      },
    ],
  },

  // ===== 读书模块配置 =====
  reading: {
    enabled: true,
    title: '读书 · 以书为粮',
    subtitle: '读有所思，思有所得',
    overview: {
      enabled: true,
      image: 'https://placehold.co/800x400/6366F1/ffffff?text=Reading+Journey+2026',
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
      articleUrl: '/reading/naval-almanac',
    },
    records: [
      {
        id: 1,
        name: '穷查理宝典',
        cover: '📖',
        summary: '多元思维模型是理解世界的工具箱，掌握80-90个重要模型就能解决大部分问题。',
        note: '逆向思维、复利效应、能力圈边界',
        articleUrl: '/reading/poor-charlies-almanack',
        readAt: '2026-03-15',
        rating: 5,
        pages: 580,
        enabled: true,
        articleTopic: '',
        articleOutline: '',
        articleContent: '',
        articleUpdatedAt: '',
      },
      {
        id: 2,
        name: '原则',
        cover: '📖',
        summary: '极度透明 + 极度求真 = 高效决策。把决策过程系统化，避免重复犯错。',        note: '痛苦+反思=进步，可信度加权决策',
        articleUrl: '/reading/principles',
        readAt: '2026-02-20',
        rating: 5,
        pages: 592,
        enabled: true,
        articleTopic: '',
        articleOutline: '',
        articleContent: '',
        articleUpdatedAt: '',
      },
      {
        id: 3,
        name: '黑天鹅',
        cover: '📖',
        summary: '世界由极端、未知、小概率事件主导。不要预测，要构建抗脆弱性。',
        note: '极端斯坦、非线性、杠铃策略',
        articleUrl: '/reading/black-swan',
        readAt: '2026-01-10',
        rating: 4,
        pages: 450,
        enabled: true,
        articleTopic: '',
        articleOutline: '',
        articleContent: '',
        articleUpdatedAt: '',
      },
    ],
  },

  // ===== 跑步模块配置 =====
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
      image: 'https://placehold.co/800x400/2D6A4F/ffffff?text=Running+Trajectory+Map',
      title: '跑步轨迹全貌',
      subtitle: '📍 兰州 → 天水 → 西安',
      description: '从甘肃深山出发，一路向东。每一步都是向前的路，每一公里都是自由的积累。',
      cities: [
        { name: '兰州', lng: 103.73, lat: 36.03 },
        { name: '天水', lng: 105.72, lat: 34.58 },
        { name: '西安', lng: 108.95, lat: 34.27 },
        { name: '成都', lng: 104.07, lat: 30.57 },
        { name: '重庆', lng: 106.55, lat: 29.57 },
        { name: '北京', lng: 116.40, lat: 39.90 },
        { name: '上海', lng: 121.47, lat: 31.23 },
      ],
      routes: [
        { from: '兰州', to: '天水', date: '2025-09', distance: 340 },
        { from: '天水', to: '西安', date: '2025-12', distance: 400 },
      ],
    },
    records: [
      {
        id: 1,
        date: '2026-05-07',
        distance: 5.2,
        duration: '32:15',
        pace: '6\'12"',
        image: 'https://placehold.co/400x300/40916C/ffffff?text=Morning+Run',
        note: '晨跑，空气很好，听了《纳瓦尔宝典》的有声书。',
        articleUrl: '/exercise/morning-run-0507',
        enabled: true,
      },
      {
        id: 2,
        date: '2026-05-05',
        distance: 8.0,
        duration: '52:30',
        pace: '6\'33"',
        image: 'https://placehold.co/400x300/52B788/ffffff?text=Evening+Run',
        note: '傍晚跑，状态一般，但坚持下来了。跑步就是和自己的对话。',
        articleUrl: '/exercise/evening-run-0505',
        enabled: true,
      },
      {
        id: 3,
        date: '2026-05-02',
        distance: 10.0,
        duration: '65:00',
        pace: '6\'30"',
        image: 'https://placehold.co/400x300/74C69D/ffffff?text=Weekend+Long+Run',
        note: '周末长距离，突破10公里。最后一公里冲刺，感觉还能再跑。',
        articleUrl: '/exercise/weekend-longrun-0502',
        enabled: true,
      },
    ],
  },

  // ===== 关于我配置 =====
  about: {
    enabled: true,
    title: '联系 AIfman',
    subtitle: '选择你喜欢的方式，随时找我聊聊',
    
    // 主视觉背景图
    heroImage: '',
    
    // 二维码（base64 或 URL）
    qrcodes: {
      wechat: '',           // 个人微信二维码
      wechatOfficial: '',   // 公众号二维码
    },
    
    // 快捷链接（底部胶囊按钮）
    quickLinks: [
      { icon: 'feishu', label: '飞书知识库', url: '#' },
      { icon: 'twitter', label: 'X (Twitter)', url: 'https://twitter.com/xiaofu' },
      { icon: 'github', label: 'GitHub', url: 'https://github.com/xiaofu' },
      { icon: 'location', label: '中国 · 甘肃', url: null },
    ],
    
    // 联系方式
    email: 'xiaofu@example.com',
    location: '中国 · 甘肃',
    copyright: '',
    
    // 社交图标（底部圆形图标行）
    contacts: [
      { name: 'GitHub', icon: 'github', url: 'https://github.com/xiaofu', enabled: true },
      { name: '推特', icon: 'twitter', url: 'https://twitter.com/xiaofu', enabled: true },
      { name: '抖音', icon: '📱', url: 'https://douyin.com/user/xiaofu', enabled: true },
      { name: '邮箱', icon: 'mail', url: 'mailto:xiaofu@example.com', enabled: true },
    ],
  },

  // ===== 主题配置 =====
  theme: {
    primaryColor: '#2D6A4F',
    darkMode: 'auto', // 'light' | 'dark' | 'auto'
  },
}

// ==================== 配置管理工具 ====================

const CONFIG_KEY = 'portfolio_config_v3' // v3: 修复 id 重复导致渲染异常

export function getConfig() {
  if (typeof window === 'undefined') return DEFAULT_CONFIG
  
  try {
    const saved = localStorage.getItem(CONFIG_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      // 深度合并：用 DEFAULT_CONFIG 补全 parsed 中缺失的字段
      // 这样新增配置字段时，老用户的 localStorage 也能自动补全
      const merged = deepMerge(DEFAULT_CONFIG, parsed)
      // 如果合并后有变化（说明 DEFAULT_CONFIG 新增了字段），回写 localStorage
      if (JSON.stringify(merged) !== JSON.stringify(parsed)) {
        localStorage.setItem(CONFIG_KEY, JSON.stringify(merged))
      }
      return merged
    }
  } catch (e) {
    console.error('Failed to load config:', e)
    // 数据损坏时清空 localStorage，下次进入用默认值
    try { localStorage.removeItem(CONFIG_KEY) } catch {}
  }
  
  // 首次加载，或数据损坏，保存默认配置到 localStorage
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
    // 通知同标签页的页面更新配置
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
  a.download = `portfolio-config-${new Date().toISOString().split('T')[0]}.json`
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

// 深度合并工具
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

// Hook for React
export function useSiteConfig() {
  const [config, setConfigState] = useState(() => getConfig())
  
  const setConfig = (newConfig) => {
    setConfigState(newConfig)
    saveConfig(newConfig)
  }
  
  const updateModule = (moduleName, moduleConfig) => {
    const updated = {
      ...config,
      [moduleName]: { ...config[moduleName], ...moduleConfig },
    }
    setConfig(updated)
  }
  
  return { config, setConfig, updateModule, reset: resetConfig }
}

export default DEFAULT_CONFIG

import type { Dict } from "./en";

// 简体中文界面文本。结构必须与 en.ts 完全一致（由 Dict 类型校验）。
export const zh: Dict = {
  meta: {
    title: "Sammuel Apa · AI 集成工程师 & 全栈开发者",
    caseTitle: "{title} · 案例研究 · Sammuel Apa",
  },
  nav: {
    business: "企业服务",
    ai: "AI",
    services: "服务",
    work: "作品",
    experience: "经历",
    contact: "联系",
    resume: "简历",
    hire: "联系合作",
    menu: "菜单",
    toLight: "切换到浅色模式",
    toDark: "切换到深色模式",
    language: "语言",
  },
  hero: {
    status: "承接 AI 与全栈项目：远程合作，面向全球",
    h1Before: "我打造",
    h1Em: "AI 智能体与集成方案",
    h1After: "，让它们真正落地干活，运行在不能宕机的系统之上。",
    lede:
      "我是 {name}，AI 集成工程师、全栈开发者，拥有 {years}+ 年交付生产级软件的经验。我把 Claude 和 OpenAI 接入真实产品（带护栏的智能体、MCP 服务器、AI 编辑器、语音助手），而底层正是我为赌场、金融科技和实时体育数据打造的高并发、高风险实时系统。",
    ctaCall: "预约免费通话 →",
    ctaAi: "查看我的 AI 作品",
    badgeSub: "配合您的时区工作",
    statYears: "年生产级软件交付经验",
    statProjects: "个项目收录于本作品集",
    statAi: "个已上线的 AI 项目",
    statCountries: "个国家：菲律宾、柬埔寨、泰国、美国和澳大利亚的团队",
    workedWith: "合作过的企业",
  },
  business: {
    eyebrow: "专为小企业",
    title: "下班后，也不再错过任何咨询。",
    intro:
      "我为美国和澳大利亚的小企业搭建 AI 助手、在线预约和报价工具。每一条咨询都能立即得到回复，并直接进入您的日历或收件箱。大约一周即可完成并上线。",
    offers: [
      {
        ico: "✦",
        title: "AI 咨询助手",
        text: "根据您自己的资料，全天候解答关于服务、价格和档期的问题，收集客户联系方式，并通过邮件或短信把高意向客户交给您。",
      },
      {
        ico: "▦",
        title: "在线预约与信息登记",
        text: "客户自行选择时间，填写登记或报价信息（可上传照片），并立即收到确认。可对接 Google 或 Outlook 日历、Calendly，并尽可能对接 HealthEngine/Boulevard 这类工具。",
      },
      {
        ico: "⚡",
        title: "工作流程自动化",
        text: "咨询自动进入您的 CRM（如 HubSpot）、自动回复、发票与 QuickBooks 同步、提醒通知：重复繁琐的行政工作，交给软件完成。",
      },
    ],
    howTitle: "合作流程",
    steps: ["15 分钟通话", "固定报价", "约 7 天上线", "14 天免费调整"],
    packagesEyebrow: "固定价格套餐",
    packagesTitle: "选择适合您的起点",
    packages: {
      quickFix: {
        name: "快速修复",
        includes: ["修复失效的联系表单和按钮", "添加预约链接或报价表单", "自动回复邮件，让每条咨询都有回应"],
      },
      assistant: {
        name: "AI 咨询助手",
        includes: ["基于您的网站和常见问题训练的助手", "收集潜在客户：姓名、联系方式和需求", "通过邮件或短信转交给您", "14 天免费调整"],
      },
      booking: {
        name: "预约 + 自动化",
        includes: ["在线预约或信息登记流程", "对接日历或 CRM", "自动确认和提醒", "14 天免费调整"],
      },
    },
    popular: "最受欢迎",
    from: "{price} 起",
    terms: "固定价格 · 约 7 天",
    priceNote: "价格以 USD 计。开工前即确定您的价格，不再变动。",
    ctaTitle: "想看看这套方案用在您的生意上是什么样子？",
    ctaCall: "预约免费通话",
    ctaEmail: "发邮件至 {email}",
    trust: "工作时间与澳大利亚重叠；美国客户可安排晚间通话。",
  },
  industries: {
    back: "← 专为小企业",
    examplesTitle: "我能为您搭建什么",
    recommended: "推荐套餐",
    items: {
      "real-estate": {
        name: "房地产中介",
        title: "每一条房源咨询都有回应，哪怕是晚上 10 点。",
        intro:
          "买家、卖家和租客常在下班后和周末咨询，而最先回复的经纪人往往能拿下看房预约。AI 助手即时回复、安排看房，并把优质客户交给您。",
        examples: [
          { title: "全天候房源咨询", text: "根据您自己的数据解答关于房源、指导价和看房时间的问题，并收集姓名、电话和预算。" },
          { title: "看房预约", text: "买家自选开放看房或私人看房时段，自动同步到您的日历，并发送提醒。" },
          { title: "估价申请", text: "卖家提交房产信息申请估价，您会通过邮件或短信收到一条可以直接跟进的线索。" },
        ],
        package: "assistant",
      },
      clinics: {
        name: "诊所与医美机构",
        title: "前台下班了，预约照样排满。",
        intro:
          "患者常在晚上查找信息、预约就诊。为他们提供即时回复和在线登记，让您的团队每天一早面对的是已预约的咨询，而不是一堆语音留言。",
        examples: [
          { title: "新患者登记", text: "首次就诊前在线填写登记表，并直接发送给您的团队。" },
          { title: "咨询预约", text: "患者选择符合您排班的时间，并尽可能与您的日历或预约工具相连。" },
          { title: "下班后常见问题", text: "费用、报销、就诊前准备和交通路线，都根据您自己的资料解答；任何医疗问题都会转交给您的员工。" },
        ],
        package: "booking",
      },
      trades: {
        name: "技工与上门服务",
        title: "把未接来电变成已预约的订单。",
        intro:
          "您在干活时接不了电话，而联系不上您的客户就会打给下一家。自动接住每一条咨询和报价请求。",
        examples: [
          { title: "带照片的报价请求", text: "客户描述需求并上传照片，您在上门前就能报价。" },
          { title: "上门时间预约", text: "客户选择符合您日程的时间段，并收到短信或邮件提醒。" },
          { title: "紧急情况分流", text: "紧急活儿会被标记并立即发送到您的手机；常规需求则在收件箱里等您处理。" },
        ],
        package: "booking",
      },
    },
  },
  ai: {
    eyebrow: "✦ AI 工程",
    title: "在生产环境中安全地真正干活的 AI",
    intro:
      "大多数团队已经不再纠结要不要用 AI，而是在问：谁能把它上线又不把系统搞坏？以下是这个领域的发展方向，以及我针对每个趋势已经做出的成果。",
    toolbox: "AI 工具箱",
    trends: [
      {
        tag: "智能体",
        title: "智能体工作流",
        why: "模型不只是聊天，而是执行操作（分诊、审查、运行预设流程）。",
        proofs: [
          { text: "AI 人生规划平台：个人与企业智能体，可通过工具调用处理目标、预算、日历和文档", slug: "ai-operating-system" },
          { text: "chat-pilot：一个智能体工作台，分诊 GitHub、Slack 和 WhatsApp 消息，并运行 Claude Code 预设流程", slug: "chat-pilot" },
          { text: "voice-claude：基于 Claude Agent SDK 的助手，配备自定义工具和并行辅助智能体", slug: "voice-claude" },
          { text: "How It Works Studio：多智能体流水线，负责策划、搭建并渲染 3D 科普视频", slug: "how-it-works-studio" },
        ],
      },
      {
        tag: "MCP",
        title: "模型上下文协议（MCP）与工具调用",
        why: "将 AI 助手接入您自有系统和数据的新兴标准。",
        proofs: [
          { text: "mcp-hub：自托管 MCP 服务器，支持 OAuth，可在网页端和移动端作为 claude.ai 连接器使用", slug: "mcp-hub" },
          { text: "chat-pilot 的 MCP 服务器将其事件监听器开放给任意 Claude 会话", slug: "chat-pilot" },
        ],
      },
      {
        tag: "护栏",
        title: "人工审批与代码级安全",
        why: "企业需要的 AI 必须经过审批才能行动，并留有审计记录。",
        proofs: [
          { text: "AI 人生规划平台：经用户批准后才通过 Twilio 拨打电话", slug: "ai-operating-system" },
          { text: "审批队列绑定到确切的提交 SHA，并提供演练（dry-run）和暂停开关", slug: "chat-pilot" },
          { text: "“准备 → 确认”流程使用会过期的令牌，未经明确同意，什么都不会发送", slug: "mcp-hub" },
          { text: "通过 PreToolUse 钩子以语音确认写入操作", slug: "voice-claude" },
        ],
      },
      {
        tag: "产品 AI",
        title: "嵌入真实产品的 AI 功能",
        why: "用户期望 AI 融入工作流程，而不是生硬地外挂上去。",
        proofs: [
          { text: "基于 pgvector 的用户文档语义搜索", slug: "ai-operating-system" },
          { text: "AI 编辑器：先向用户提问，再设计出邀请函网站", slug: "devstudiolabs-invitations" },
          { text: "借助 Claude 视觉能力，从截图导入歌曲", slug: "easychords" },
          { text: "语义化邮件路由，取代脆弱的过滤规则", slug: "aifilter" },
          { text: "Twitch 直播聊天实时多语言翻译与回复", slug: "jabberwocky" },
        ],
      },
      {
        tag: "LLMOps",
        title: "成本、可靠性与评估",
        why: "从演示走向生产，意味着要做模型路由、预算控制和测试。",
        proofs: [
          { text: "Haiku / Sonnet / Opus 分级调用，逐次记录成本，并设每日预算硬上限", slug: "devstudiolabs-invitations" },
          { text: "Playwright 和集成测试套件把关每一次 AI 辅助的改动", slug: "card-custody" },
        ],
      },
      {
        tag: "多模态",
        title: "语音、视觉与本地模型",
        why: "语音、图像和端侧模型如今已是日常应用的一部分。",
        proofs: [
          { text: "纯 CPU 运行的 Whisper 语音转文字、Piper 语音合成、唤醒词与说话人验证", slug: "voice-claude" },
          { text: "由 AI 流水线驱动的本地神经网络 TTS 旁白与 Blender 渲染", slug: "how-it-works-studio" },
          { text: "在 Lihao International 的生产环境中使用 TensorFlow 和 PyTorch 实现机器学习功能" },
        ],
      },
    ],
  },
  services: {
    eyebrow: "我能做什么",
    title: "我如何助力您的业务",
    intro:
      "无论是请我做一整个产品，还是加强您现有的团队，您得到的都是一位能包揽全栈开发、部署上线，以及深夜“系统挂了”紧急电话的开发者。",
    items: [
      {
        ico: "✦",
        title: "AI 智能体与集成",
        text: "让 Claude 和 OpenAI 在您的产品与运营中发挥作用：能执行操作的智能体、用户可依赖的 AI 功能，以及确保安全、控制成本的护栏。",
        items: ["Claude API、Agent SDK 与 OpenAI", "MCP 服务器与工具调用", "审批流程、评估与成本控制"],
      },
      {
        ico: "⚡",
        title: "实时系统",
        text: "实时看板、记分牌、聊天和通知，毫秒级更新，网络中断后可自动恢复。",
        items: ["WebSockets / Socket.IO", "WebRTC 与实时视频", "硬件与设备集成"],
      },
      {
        ico: "▦",
        title: "业务平台与后台管理",
        text: "管理控制台、库存与审计追踪、基于角色的权限和报表：您的员工每天都在用的工具。",
        items: ["赌场与酒店运营", "钱包、账本与支付", "多语言（EN / 中文 / ខ្មែរ）"],
      },
      {
        ico: "◱",
        title: "Web 与移动应用",
        text: "面向客户和员工的快速、可安装应用，包括离线优先的 PWA，没有信号也能照常使用。",
        items: ["React、Next.js、Vue", "PWA、Ionic、React Native", "Chrome 扩展与 Electron"],
      },
    ],
  },
  work: {
    eyebrow: "精选作品",
    title: "我设计、开发并运维的系统",
    intro:
      "这里大部分是客户的私有代码，因此每个案例展示的都是在本地用演示数据运行的真实应用。欢迎预约通话，我可以带您详细了解其中任何一个。",
    all: "全部作品",
    readCase: "阅读案例详情 →",
    categories: {
      casino: "赌场与游戏",
      fintech: "金融科技与钱包",
      realtime: "实时与流媒体",
      web: "Web 应用与平台",
      ai: "AI 与开发者工具",
      mobile: "移动端与 PWA",
    },
  },
  caseStudy: {
    allWork: "← 全部作品",
    notFound: "未找到该项目",
    client: "客户",
    role: "角色",
    stack: "技术栈",
    industry: "行业",
    problem: "面临的问题",
    built: "我做了什么",
    highlights: "工程亮点",
    codebase: "代码库",
    private: "私有",
    public: "公开",
    links: "链接",
    similarTitle: "需要类似的系统？",
    similarText: "我可以为您讲解这个系统，也可以聊聊您的需求。",
    bookCall: "预约通话",
    defaultNote: "截图为真实应用在本地使用演示数据运行的画面，不含任何客户数据。",
    next: "下一个：{title} →",
  },
  archive: {
    eyebrow: "归档",
    title: "我做过的其他项目",
    intro: "小工具、代码库、实验项目以及早期的客户项目。",
    project: "项目",
    what: "简介",
    builtWith: "技术栈",
    showAll: "显示全部 {n} 项",
    showLess: "收起",
  },
  experience: {
    eyebrow: "工作经历",
    title: "我的工作经历",
    intro: "曾在菲律宾、柬埔寨、泰国、美国和澳大利亚的产品公司、外包机构及企业内部 IT 团队任职。",
  },
  testimonial: { eyebrow: "客户评价" },
  contact: {
    eyebrow: "期待与您合作",
    title: "有系统需要开发或抢救？",
    intro:
      "告诉我您在做什么：一个新产品、一个没人愿意碰的老旧系统，或是一个需要资深全栈开发者的团队。我通常会在一个工作日内回复。",
    calendly: "📅 在 Calendly 上预约 30 分钟通话",
    hours: "远程合作，可与美国、欧洲、澳大利亚及亚太地区的工作时间重叠",
    name: "您的姓名",
    email: "电子邮箱",
    message: "您在开发什么？",
    ok: "感谢您的留言，消息已发送，我会尽快回复您。",
    bad: "出错了，请直接给我发邮件。",
    sending: "发送中…",
    send: "发送消息 →",
  },
  footer: {
    built: "使用 React + Vite 构建。",
    note: "案例中的界面均使用演示数据，客户代码保持私有。",
  },
};

import type { Project } from '../types';

// ============================================================
// Web / Network Projects — 学生目录 & 校园网络系列
// ============================================================
export const webProjects: Project[] = [
  {
    id: 1,
    title: '学生目录 Student Directory',
    description: '搭建于校园网内网的学生文件服务：从 SMB 教师目录获得灵感，用 Apache 独立搭建的网站式学生目录。',
    role: '创始人 / 独立开发',
    year: '2024 - 2026',
    status: 'shipped',
    tech: ['Apache', 'HTML/CSS/JS', '校园网络', 'VPN'],
    highlights: [
      '文件上传 / 下载 / 教程查看',
      '校园 VPN 接入与状态查询',
      'Minecraft 服务器、留言簿、月度报告',
    ],
    link: '#',
    liveUrl: 'http://10.88.202.54',
    githubUrl: 'https://github.com/YuebiTTT/classroom-networking',
    imageUrl: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Student+Directory',
    galleryImages: [
      { src: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Student+Dir+Home' },
      { src: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=VPN+Status' },
      { src: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Shared+Files' },
    ],
    articleContent: `一个诞生于校园内网的学生文件服务。

学校里教师拥有基于 SMB 的教师目录，学生却没有对应的文件传输服务——易丢失的 U 盘和老化的 USB 接口严重制约了效率。于是我参考教师目录的思路，用 Apache 在班级电脑上搭建了一台 Web 服务器（10.88.202.54:80），为学生提供文件上传、下载与教程查看。

随着发展，它逐渐成为「学生目录团队」的服务矩阵：校园网络 VPN 接入服务、VPN 状态查询、共享目录、技术教程、留言簿、Minecraft 服务器、月度报告……项目未获得学校的直接支持，网站所有代码均由我一人独立完成，后来 Leo 加入团队负责服务器维护。

从 2024.10 的第一版计划，到 2025.07 的第二版总结，「学生目录计划」持续更新。`,
  },
  {
    id: 2,
    title: '校园 VPN 服务 Random VPN',
    description: '为全校同学提供的 OpenVPN 接入服务，含配置分发、密码管理与故障响应。',
    role: '运维 / 基础设施',
    year: '2024 - 2026',
    status: 'shipped',
    tech: ['OpenVPN', '服务器运维', 'gost', '端口转发'],
    highlights: [
      'OpenVPN 服务端部署与配置分发',
      '高三教学楼 AP 端口转发链路（Android 中转）',
      '服务器 IP 泄露应急迁移与公告体系',
    ],
    link: '#',
    imageUrl: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Random+VPN',
    galleryImages: [
      { src: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=OpenVPN+Tunnel' },
      { src: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=AP+Relay' },
    ],
    articleContent: `学生目录最重要的服务之一，也是风险最大的一个。

在校园内网为学生提供 OpenVPN 接入：服务器部署、配置文件分发、密码管理、故障响应都是日常工作。高三教学楼没有 AP 面板，我们利用教学电脑安卓系统的 AP 功能，通过 Android 端口转发（Fwd）+ PC 端 gost 构建了一条 VPN服务器 ←→ PC ←→ Android ←→ AP 的多跳链路，让手机也能接入。

服务器 IP 泄露过一次，当晚暂停服务并于次日迁移至新 IP 10.88.202.48，通过公告页通知全校用户修改配置。为了伪装应对管控，我们还开发了伪装界面的客户端。这条隧道在夹缝中存活了两年。`,
  },
  {
    id: 3,
    title: '高考倒计时 Countdown',
    description: 'fork 自 Gasolcloudteam/Countdown 并魔改的备考小工具：考试切换、点击波纹、双击加油。',
    role: '独立开发',
    year: '2025',
    status: 'shipped',
    tech: ['JavaScript', 'HTML/CSS', '前端交互'],
    highlights: [
      '精确重写的倒计时日期计算',
      '高考 / 最近考试一键切换',
      '点击波纹特效 + 双击加油模式',
    ],
    link: '#',
    liveUrl: 'https://yuebittt.github.io/Countdown/',
    githubUrl: 'https://github.com/YuebiTTT/Countdown',
    imageUrl: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Gaokao+Countdown',
    galleryImages: [
      { src: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Ripple+Effect' },
      { src: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Cheer+Mode' },
    ],
    articleContent: `高三的日子里每天刷题、背书、考试循环，某天突然想要一个能提醒我距高考还有多久、还能给我加油打气的小工具。

在 GitHub 上找到了 Gasolcloudteam/Countdown，功能很基础，于是 fork 过来改造：修正了倒计时的日期计算逻辑；加入考试类型切换（调研考、零模、一模、二模、高考）；给页面加上了点击波纹特效（随机大小与色相的 radial-gradient 波纹）；还有双击触发的加油模式——背景虚化，跳出「高考加油！！！！！ヾ(≧▽≦)」。

这个小工具陪我走完了整个高三，也是我学前端交互的一次有趣尝试。`,
  },
  {
    id: 4,
    title: '键盘记录器 2.0 Keylogger',
    description: 'C++ 编写的按键记录器升级版：自动筛选最新日志并通过 Alist API 上传服务器。',
    role: '独立开发',
    year: '2025',
    status: 'shipped',
    tech: ['C++', 'curl', 'json.hpp', 'Alist API'],
    highlights: [
      '日志按 ip_YYYYMMDD 命名自动轮转',
      'Alist token 获取 + 流式上传（PUT /api/fs/put）',
      '优先抓取 10.88 网段的 IP 规避多网卡问题',
    ],
    link: '#',
    githubUrl: 'https://github.com/YuebiTTT/Keylogger_server',
    imageUrl: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Keylogger+2.0',
    galleryImages: [
      { src: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Log+Upload' },
    ],
    articleContent: `1.0 版可以详细记录按键及所操作的窗口，但各班安装后要挨个去看日志实在太麻烦，于是有了 2.0：把日志自动上传到服务器。

没有自己写后端，而是直接复用 Alist 的 API：先用账号密码换取 48 小时有效的 token，再用 PUT /api/fs/put 流式上传。日志命名格式设计为 ip_YYYYMMDD.log，同时区分机器与日期，每次只上传日期最晚的那个文件，上传后创建新日志。

C++ 发请求用 curl，解析返回用 json.hpp。为了解决多网卡 IP 混乱的问题，代码里优先获取以 10.88 开头的 IP。还专门创建了一个只用于接收日志的 Alist 账号，不需要接收时直接停用。`,
  },
  {
    id: 5,
    title: 'NmapGuard',
    description: 'Windows 端口扫描检测与自动拦截工具，C++ 编写。',
    role: '独立开发',
    year: '2026',
    status: 'shipped',
    tech: ['C++', 'Windows', '网络安全'],
    highlights: [
      '检测针对本机的端口扫描行为',
      '自动拦截可疑来源',
    ],
    link: '#',
    githubUrl: 'https://github.com/YuebiTTT/NmapGuard',
    imageUrl: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=NmapGuard',
    galleryImages: [],
    articleContent: `一个用 C++ 写的 Windows 端口扫描检测与自动拦截工具。当有人（比如 nmap）扫描你的机器时自动发现并封锁来源，保护内网机器的隐蔽性。`,
  },
  {
    id: 6,
    title: '轻舟起始页 qingzhou',
    description: '一个极简美观的浏览器起始页。',
    role: '独立开发',
    year: '2026',
    status: 'shipped',
    tech: ['HTML/CSS/JS', '设计'],
    highlights: [
      '极简风格',
      '在线 Demo 可直接使用',
    ],
    link: '#',
    liveUrl: 'https://yuebittt.github.io/qingzhou/',
    githubUrl: 'https://github.com/YuebiTTT/qingzhou',
    imageUrl: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Qingzhou',
    galleryImages: [
      { src: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Start+Page' },
    ],
    articleContent: `轻舟——一个极简美观的浏览器起始页。就是每天打开浏览器第一眼看到的那块地方，值得认真对待。`,
  },
  {
    id: 7,
    title: 'Alist / OpenList 美化方案',
    description: '适用于内网无网环境的 Alist / OpenList 动态美化方案。',
    role: '独立开发',
    year: '2025 - 2026',
    status: 'shipped',
    tech: ['HTML/CSS', 'Alist', 'OpenList'],
    highlights: [
      '内网无外网环境可用',
      'Alist 与 OpenList 双版本',
    ],
    link: '#',
    githubUrl: 'https://github.com/YuebiTTT/openlist_beautification',
    imageUrl: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Alist+Theme',
    galleryImages: [
      { src: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=alist-beautification' },
    ],
    articleContent: `alist 动态美化方案，适用于内网无网环境——在校园内网里没有公网 CDN 可用，一切样式都要自己带。Alist 被收购风波后，同步维护了 OpenList 版本。仓库：YuebiTTT/alist-beautification 与 YuebiTTT/openlist_beautification。`,
  },
];

// ============================================================
// Game / Creative Projects
// ============================================================
export const gameProjects: Project[] = [];

// ============================================================
// Early / Learning Projects — 旧博客
// ============================================================
export const earlyProjects: Project[] = [
  {
    id: 8,
    title: '旧站：Yuebiの博客 (Hexo)',
    description: '2025 年用 Hexo + Butterfly 搭建的第一个博客，运行 359 天，写下 10 篇文章。',
    role: '站长',
    year: '2025',
    status: 'archived',
    tech: ['Hexo', 'Butterfly', 'GitHub Pages'],
    highlights: [
      '10 篇文章 / 1.5 万字',
      '1018 位访客 / 1371 次浏览',
    ],
    link: '#',
    liveUrl: 'https://yuebittt.github.io/',
    githubUrl: 'https://github.com/YuebiTTT/yuebittt.github.io',
    imageUrl: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Old+Blog',
    galleryImages: [
      { src: 'https://placehold.co/800x450/0d0d0d/b2f2bb?text=Hexo+Butterfly' },
    ],
    articleContent: `也许放不下昔日，但新的篇章总要开启。

这个用 Hexo 7.3.0 + Butterfly 5.4.2 搭建的博客陪我从学生目录计划写到高考结束。现在它已完成使命，归档于此——所有文章都已迁移到这个新站。`,
  },
];

export const learnProjects = earlyProjects;
export const workProjects = [...webProjects, ...gameProjects];

import type { ExperienceItem } from '../types';

// ============================================================
// Timeline — 从学生目录计划到高考，再到新篇章
// ============================================================
export const experienceData: ExperienceItem[] = [
  {
    id: 'student-directory-v1',
    type: 'work',
    duration: '2024.10',
    title: '学生目录计划 · 诞生',
    location: '校园内网',
    details: [
      '受 SMB 教师目录启发，为学生提供文件传输服务',
      '选定网站方案，Apache 部署于班级电脑 10.88.202.54',
      '文件上传 / 下载 / 教程查看，代码一人独立完成',
    ],
    alignment: 'right',
    galleryImages: [],
  },
  {
    id: 'student-directory-v2',
    type: 'work',
    duration: '2025.07',
    title: '学生目录计划 · 第二版',
    location: '校园内网',
    details: [
      '服务矩阵成型：VPN 接入、共享目录、留言簿、Minecraft 服务器',
      '新成员 Leo 加入，负责服务器维护',
      '校外服务：月度报告、VPN 日志分析',
    ],
    alignment: 'left',
    galleryImages: [],
  },
  {
    id: 'senior-three',
    type: 'education',
    duration: '2025.08 - 2026.06',
    title: '高三 · 在夹缝中生存',
    location: '高三教学楼',
    details: [
      '阴暗的教学楼、不制冷的空调、老旧的电教平台',
      '用 AP + 端口转发打通宿舍与教学楼的通信',
      '键盘记录器 2.0、高考倒计时、Keylogger 服务器',
      '服务器 IP 泄露应急迁移，VPN 服务在夹缝中存活',
    ],
    alignment: 'right',
    galleryImages: [],
  },
  {
    id: 'new-chapter',
    type: 'work',
    duration: '2026.07 - Now',
    title: '新篇章 · 开源与创作',
    location: '互联网',
    details: [
      'NmapGuard：Windows 端口扫描检测与自动拦截工具',
      '轻舟起始页、Alist/OpenList 美化方案等开源项目',
      '博客重制：从 Hexo 迁移到 Next.js 全新站点',
    ],
    alignment: 'left',
    galleryImages: [],
  },
];

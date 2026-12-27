import type { Skill, SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'network',
    name: 'NETWORK',
    skills: [
      { id: 'vpn', name: 'OpenVPN / VPN 搭建与运维', level: 8, relatedProjects: [1, 2], description: '校园 VPN 服务的部署、配置分发与应急迁移。' },
      { id: 'port-forward', name: '端口转发 / NAT 穿透', level: 7, relatedProjects: [2], description: 'gost、Fwd 多跳转发链路构建，打通高三教学楼。' },
      { id: 'troubleshoot', name: '网络排障（ARP / ICMP / NAT）', level: 7, relatedProjects: [2], description: '按 RFC 792 解读 ICMP 报文，定位同网段不可达真相。' },
      { id: 'wireshark', name: 'Wireshark 抓包分析', level: 6, relatedProjects: [2], description: '用抓包对比定位转发软件缺陷。' },
    ],
  },
  {
    id: 'frontend',
    name: 'FRONTEND',
    skills: [
      { id: 'html-css-js', name: 'HTML / CSS / JavaScript', level: 7, relatedProjects: [3, 6, 7], description: '起始页、倒计时、美化方案的核心技术。' },
      { id: 'interaction', name: '交互动效设计', level: 6, relatedProjects: [3], description: '点击波纹、加油模式等趣味交互。' },
      { id: 'blog', name: '博客搭建', level: 6, relatedProjects: [8], description: 'Hexo → Next.js，两代博客站长。' },
    ],
  },
  {
    id: 'languages',
    name: 'LANGUAGES',
    skills: [
      { id: 'cpp', name: 'C++', level: 6, relatedProjects: [4, 5], description: '键盘记录器、NmapGuard 等工具开发。' },
      { id: 'js', name: 'JavaScript / Node.js', level: 5, relatedProjects: [3, 6], description: '前端交互与服务器脚本。' },
      { id: 'python', name: 'Python', level: 4, relatedProjects: [], description: '脚本与自动化工具。' },
    ],
  },
  {
    id: 'general',
    name: 'GENERAL',
    skills: [
      { id: 'server', name: 'Apache / 服务器运维', level: 6, relatedProjects: [1], description: '校园内网 Web 服务器搭建与维护。' },
      { id: 'alist', name: 'Alist / OpenList', level: 6, relatedProjects: [4, 7], description: 'API 对接、美化方案、供应链事件研究。' },
      { id: 'git', name: 'Git / GitHub', level: 6, relatedProjects: [3, 5, 6], description: '版本控制与开源协作。' },
    ],
  },
];

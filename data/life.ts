import { BASE_PATH } from '../lib/assetPath';
import type { LifeItem } from '../types';

// ============================================================
// Games — Minecraft 与更多
// ============================================================
export const gameData: LifeItem[] = [
  {
    id: 'minecraft',
    title: 'Minecraft',
    description: '自己搭服务器，自己进服玩的那种。',
    tech: ['沙盒', '自己运维的服务器'],
    link: '#',
    imageUrl: `${BASE_PATH}/covers/life-minecraft.svg`,
    articleContent: `学生目录服务矩阵里最受欢迎的之一——校内 Minecraft 服务器。在校园内网里搭的多人服务器，下课之后和同学一起挖矿的日子，是高三夹缝生活里难得的放松。服务器运维（卡顿排查、存档备份）也是我自己在做。`,
    galleryImages: [
      { src: `${BASE_PATH}/covers/life-minecraft.svg` },
      { src: `${BASE_PATH}/covers/life-minecraft-detail.svg` },
    ],
  },
  {
    id: 'genshin',
    title: '原神',
    description: 'BetterGI 脚本贡献者的日常。',
    tech: ['开放世界', '工具党'],
    link: '#',
    imageUrl: `${BASE_PATH}/covers/life-genshin.svg`,
    articleContent: `玩原神，也是 BetterGI（更好的原神自动化工具）的用户与 fork 贡献者。全自动钓鱼、自动剧情这些自动化脚本和我的工具人属性意外契合 (¬‿¬)
顺便一提，仓库里那个 bettergi-script-web 也是顺手改的。`,
    galleryImages: [
      { src: `${BASE_PATH}/covers/life-genshin.svg` },
      { src: `${BASE_PATH}/covers/life-genshin-detail.svg` },
    ],
  },
];

// ============================================================
// Places — 高三教学楼，在夹缝中生存的第一线
// ============================================================
export const travelData: LifeItem[] = [
  {
    id: 'senior-building',
    title: '高三教学楼',
    description: '在夹缝中生存的第一线。',
    tech: ['校园'],
    link: '#',
    imageUrl: `${BASE_PATH}/covers/life-senior-building.svg`,
    articleContent: `在这栋阴暗的高三教学楼，你可以找到几乎不制冷的空调，老旧的电教平台，卡顿的键盘，还有没有 AP 面板的教室。

但是尽管环境艰苦，我们仍不得不在这「古色古香」的区域继续生存一年。就是在这里，我们发现了诡异的 NAT 网段、打通了 AP 转发链路、发布了网络通知——它是我整个「在夹缝中生存」系列故事的起点。`,
    galleryImages: [
      { src: `${BASE_PATH}/covers/life-senior-building.svg` },
      { src: `${BASE_PATH}/covers/life-senior-building-detail.svg` },
    ],
  },
];

// ============================================================
// Others — 日常
// ============================================================
export const otherData: LifeItem[] = [
  {
    id: 'netease-music',
    title: '网易云音乐',
    description: '听到喜欢的歌就想下载下来的那种听众。',
    tech: ['音乐', '工具党'],
    link: '#',
    imageUrl: `${BASE_PATH}/covers/life-music.svg`,
    articleContent: `日常听歌用网易云音乐，喜欢的歌想离线收藏，于是顺手写了个下载器（netease-music-downloader）。工具人的属性贯彻到底。`,
    galleryImages: [
      { src: `${BASE_PATH}/covers/life-music.svg` },
      { src: `${BASE_PATH}/covers/life-music-detail.svg` },
    ],
  },
];

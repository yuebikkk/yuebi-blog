export interface CategoryInfo {
  id: 'network' | 'system' | 'frontend' | 'life';
  label: string;
  color: string;
  rgb: string;
}

export const CATEGORY_MAP: Record<CategoryInfo['id'], CategoryInfo> = {
  network: { id: 'network', label: 'Network', color: '#7ee8d8', rgb: '126, 232, 216' },
  system: { id: 'system', label: 'System', color: '#f0c878', rgb: '240, 200, 120' },
  frontend: { id: 'frontend', label: 'Frontend', color: '#b2f2bb', rgb: '178, 242, 187' },
  life: { id: 'life', label: 'Life', color: '#d9a7f2', rgb: '217, 167, 242' },
};

export function getProjectCategory(project: { tech?: string[] }): CategoryInfo {
  const tech = (project.tech || []).join(' ').toLowerCase();
  if (/vpn|apache|网络|gost|转发|alist|openlist/.test(tech)) return CATEGORY_MAP.network;
  if (/c\+\+|windows|安全|脚本|python|auto|系统|按键/.test(tech)) return CATEGORY_MAP.system;
  if (/沙盒|开放世界|音乐|校园/.test(tech)) return CATEGORY_MAP.life;
  return CATEGORY_MAP.frontend;
}

import { getEffectiveExpiry } from './utils'

export const ALBUM_THEMES = [
  { key: 'aurora', label: '静谧海蓝', grad: 'linear-gradient(135deg, #1f3b68 0%, #3b69a8 55%, #74a3d8 100%)' },
  { key: 'sunset', label: '拉丝钛银', grad: 'linear-gradient(135deg, #4b5563 0%, #7d8999 55%, #b8c2cf 100%)' },
  { key: 'glacier', label: '深海冰晶', grad: 'linear-gradient(135deg, #1e4b75 0%, #3d82bd 55%, #8bc6e8 100%)' },
  { key: 'obsidian', label: '黑金典藏', grad: 'linear-gradient(135deg, #11151d 0%, #262e3d 55%, #4b586e 100%)' }
]

export function getAlbumTheme(key) {
  return ALBUM_THEMES.find(t => t.key === key) || ALBUM_THEMES[0]
}

export function computeAchievements(state, stats = {}) {
  const items = state.items || []
  const spaces = state.spaces || []
  const notes = state.notes || []
  const realItems = items.filter(i => !i.demo)
  const hasPhotoCard = items.some(i => i.hasPhoto)
  const hasSpacePin = spaces.some(s => s.hasPhoto && (s.pins || []).length > 0)
  const hasPao = items.some(i => i.opened && i.paoMonths > 0)
  const hasExpiryOrNote = items.some(i => getEffectiveExpiry(i).date) && notes.length > 0
  const has3d = (stats.meshCount || 0) > 0

  const defs = [
    {
      id: 'first-card',
      icon: '✦',
      title: '初入藏馆',
      desc: '拥有至少 1 件收藏物品',
      unlocked: items.length >= 1,
      progress: `${Math.min(items.length, 1)}/1`
    },
    {
      id: 'collector-10',
      icon: '💎',
      title: '闪卡藏家',
      desc: '收藏物品达到 10 件',
      unlocked: items.length >= 10,
      progress: `${Math.min(items.length, 10)}/10`
    },
    {
      id: 'photo-maker',
      icon: '📸',
      title: '实拍制卡师',
      desc: '使用真实照片制作收藏卡',
      unlocked: hasPhotoCard,
      progress: hasPhotoCard ? '已达成' : '未达成'
    },
    {
      id: 'space-architect',
      icon: '🏠',
      title: '空间规划师',
      desc: '建立 5 个以上空间并上传实景标注',
      unlocked: spaces.length >= 5 && hasSpacePin,
      progress: hasSpacePin ? '已达成' : `${spaces.length} 空间`
    },
    {
      id: 'pao-keeper',
      icon: '🧴',
      title: '开封期限管家',
      desc: '为物品启用 PAO 开封期限管理',
      unlocked: hasPao,
      progress: hasPao ? '已达成' : '未达成'
    },
    {
      id: 'time-master',
      icon: '⏰',
      title: '未雨绸缪',
      desc: '同时管理到期物品与备忘提醒',
      unlocked: hasExpiryOrNote,
      progress: hasExpiryOrNote ? '已达成' : '未达成'
    },
    {
      id: 'mesh-creator',
      icon: '🧊',
      title: '3D 造物师',
      desc: '通过本机 TripoSR 生成 3D 模型',
      unlocked: has3d,
      progress: has3d ? `${stats.meshCount} 个` : '未达成'
    },
    {
      id: 'real-collection',
      icon: '🌟',
      title: '生活图鉴',
      desc: '亲手录入 5 件自己的真实物品',
      unlocked: realItems.length >= 5,
      progress: `${Math.min(realItems.length, 5)}/5`
    }
  ]

  const unlockedCount = defs.filter(d => d.unlocked).length
  return { list: defs, unlockedCount, totalCount: defs.length }
}

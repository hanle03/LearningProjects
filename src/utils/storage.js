// 个人信息 KEY
const INFO_KEY = 'hm_shopping_info'
// 搜索历史 KEY
const SEARCH_KEY = 'hm_history_list'
// 区域树 KEY
const REGION_TREE_KEY = 'hm_region_tree'

// 获取个人信息
export const getInfo = () => {
  const result = localStorage.getItem(INFO_KEY)
  return result ? JSON.parse(result) : { userId: '', token: '' }
}

// 设置个人信息
export const setInfo = (info) => localStorage.setItem(INFO_KEY, JSON.stringify(info))

// 移除个人信息
export const removeInfo = () => localStorage.removeItem(INFO_KEY)

// 获取搜索历史
export const getHistory = () => {
  const result = localStorage.getItem(SEARCH_KEY)
  return result ? JSON.parse(result) : []
}

// 持久化搜索历史
export const setHistory = (history) => localStorage.setItem(SEARCH_KEY, JSON.stringify(history))

// 获取区域树
export const getRegionTree = () => {
  const result = localStorage.getItem(REGION_TREE_KEY)
  return result ? JSON.parse(result) : []
}

// 持久区域树
export const setRegionTree = (regionTree) => localStorage.setItem(REGION_TREE_KEY, JSON.stringify(regionTree))

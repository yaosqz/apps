/**
 * 存储 - 使用 uni storage API
 */
export const setStore = (name, content) => {
  if (!name) return
  if (typeof content !== 'string') {
    content = JSON.stringify(content)
  }
  uni.setStorageSync(name, content)
}

/**
 * 获取存储
 */
export const getStore = name => {
  if (!name) return
  return uni.getStorageSync(name)
}

/**
 * 删除存储
 */
export const removeStore = name => {
  if (!name) return
  uni.removeStorageSync(name)
}

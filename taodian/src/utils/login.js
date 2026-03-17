const loginMethods = {
  /**
   * 简化版token刷新 - 静态演示版本无需复杂逻辑
   */
  refreshToken: () => {
    // 静态演示版本不需要token刷新逻辑
    return Promise.resolve()
  },

  /**
   * 设置登录后的跳转地址
   */
  setRouteUrlAfterLogin: () => {
    const pages = getCurrentPages()
    // 登录后的回跳地址
    if (pages[pages.length - 1].route && pages[pages.length - 1].route.indexOf('user-login') === -1) {
      const fullPath = pages[pages.length - 1].$page?.fullPath || pages[pages.length - 1].route
      uni.setStorageSync('routeUrlAfterLogin', fullPath)
    }
  }
}

export default loginMethods

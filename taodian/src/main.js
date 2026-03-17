import {
  createSSRApp
} from 'vue'
import App from './App.vue'

export function createApp () {
  const app = createSSRApp(App)

  // Initialize globalData for uni-app compatibility
  if (typeof getApp === 'function') {
    const appInstance = getApp()
    if (appInstance) {
      // Ensure globalData exists
      if (!appInstance.globalData) {
        appInstance.globalData = {}
      }
      // Initialize cart count
      if (typeof appInstance.globalData.totalCartCount === 'undefined') {
        appInstance.globalData.totalCartCount = 0
      }
    }
  }

  return {
    app
  }
}

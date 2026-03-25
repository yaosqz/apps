<script>
import { App } from '@capacitor/app'

export default {
  onLaunch() {
    console.log('App Launch')
    this._initBackButtonHandler()
  },
  onShow() {
    console.log('App Show')
  },
  onHide() {
    console.log('App Hide')
  },
  methods: {
    _initBackButtonHandler() {
      // 仅在 Capacitor 原生环境下执行
      try {
        if (
          typeof window === 'undefined' ||
          !window.Capacitor ||
          !window.Capacitor.isNativePlatform()
        ) {
          return
        }
      } catch (_) {
        return
      }

      let lastBackTime = 0

      try {
        App.addListener('backButton', () => {
          const pages = getCurrentPages()
          const currentPage = pages[pages.length - 1]

          // 检查是否是 tabbar 页面或通过 pages.length 判断
          const tabPages = [
            'pages/msite/msite',
            'pages/search/search',
            'pages/order/order',
            'pages/profile/profile'
          ]
          
          const isTabPage = currentPage && tabPages.includes(currentPage.route)

          if (pages.length > 1 && !isTabPage) {
            // 非首页，正常回退
            uni.navigateBack()
          } else {
            // 首页，双击退出逻辑
            const now = Date.now()
            if (now - lastBackTime < 2000) {
              App.exitApp()
            } else {
              lastBackTime = now
              uni.showToast({ title: '再按一次退出应用', icon: 'none' })
            }
          }
        })
      } catch (err) {
        console.warn('Capacitor App plugin error:', err)
      }
    }
  }
}
</script>

<style lang="scss">
@import './style/common.scss';
</style>

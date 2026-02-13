<script>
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

      import('@capacitor/app')
        .then(({ App }) => {
          App.addListener('backButton', () => {
            const pages = getCurrentPages()

            if (pages.length > 1) {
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
        })
        .catch((err) => {
          console.warn('Capacitor App plugin not available:', err)
        })
    }
  }
}
</script>

<style lang="scss">
@import './style/common.scss';
</style>

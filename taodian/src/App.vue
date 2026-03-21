<script>
import { onLaunch } from '@dcloudio/uni-app'
import http from '@/utils/http.js'
import configReader from '@/utils/configReader.js'

export default {
  onLaunch() {
    // 加载并保存配置到全局存储
    this.loadConfig()
    // 初始化 Capacitor 返回键支持
    this.initCapacitorBackButton()
  },
  methods: {
    async loadConfig() {
      try {
        // 清除之前的自动登录标记
        uni.removeStorageSync('autoLoginProcessed')
        
        const config = await configReader.readConfig()
        
        if (config) {
          console.log('📱 App launched - Config loaded:', config)
          
          // 保存config到全局存储，供其他模块使用
          uni.setStorageSync('app_config', JSON.stringify(config))
          
          // 发送配置更新事件，通知其他页面配置已更新
          uni.$emit('configUpdated', config)
          console.log('Config update event emitted')
          
          // 处理自动登录逻辑
          await this.handleAutoLogin(config)
        } else {
          // 如果没有配置，默认自动登录
          const defaultConfig = {
            requireLogin: false,
            defaultUserId: 'mashu001'
          }
          console.log('No config loaded, using default auto-login config:', defaultConfig)
          uni.setStorageSync('app_config', JSON.stringify(defaultConfig))
          uni.$emit('configUpdated', defaultConfig)
          await this.handleAutoLogin(defaultConfig)
        }
        
        // 初始化购物车数量（登录后）
        http.getCartCount()
      } catch (error) {
        console.error('Failed to load config:', error)
        const fallbackConfig = {
          requireLogin: false,
          defaultUserId: 'mashu001'
        }
        console.log('Using fallback auto-login config after load failure:', fallbackConfig)
        uni.setStorageSync('app_config', JSON.stringify(fallbackConfig))
        uni.$emit('configUpdated', fallbackConfig)
        await this.handleAutoLogin(fallbackConfig)
        // 初始化购物车数量
        http.getCartCount()
      }
    },
    
    initCapacitorBackButton() {
      // 只在 Capacitor 原生环境中执行
      if (typeof window === 'undefined' || !window.Capacitor) {
        return
      }
      
      try {
        const { App: CapApp } = window.Capacitor.Plugins
        if (!CapApp) {
          console.warn('Capacitor App plugin not available')
          return
        }
        
        let lastBackPress = 0
        
        // 监听物理返回键
        CapApp.addListener('backButton', () => {
          // 获取当前页面栈
          const pages = getCurrentPages()
          const currentPage = pages[pages.length - 1]
          
          if (pages.length === 1) {
            // 在首页，实现双击退出应用
            const currentTime = Date.now()
            if (currentTime - lastBackPress < 2000) {
              // 2秒内第二次按下，退出应用
              CapApp.exitApp()
            } else {
              // 首次按下
              lastBackPress = currentTime
              uni.showToast({
                title: '再按一次退出应用',
                icon: 'none',
                duration: 2000
              })
            }
          } else {
            // 非首页，返回上一页
            uni.navigateBack({ delta: 1 })
          }
        })
      } catch (error) {
        console.error('Failed to initialize Capacitor back button:', error)
      }
    },
    
    async handleAutoLogin(config) {
      try {
        // 获取登录配置
        const requireLogin = config?.requireLogin !== false
        const defaultUserId = config?.defaultUserId || 'mashu001'
        
        console.log('============================================')
        console.log('🔐 Auto-login configuration:')
        console.log('   requireLogin:', requireLogin)
        console.log('   defaultUserId:', defaultUserId)
        console.log('============================================')
        
        // 如果不需要登录，清除之前的登录状态并执行自动登录
        if (!requireLogin) {
          console.log('🚀 Auto-login enabled, clearing old login data...')
          
          // 清除旧的登录信息
          uni.removeStorageSync('hadLogin')
          uni.removeStorageSync('Token')
          uni.removeStorageSync('loginResult')
          uni.removeStorageSync('expiresTimeStamp')
          
          console.log('🚀 Starting auto-login as:', defaultUserId)
          
          // 构造登录结果数据
          const loginResult = {
            accessToken: 'auto_login_token_' + Date.now(),
            expiresIn: 7200,
            userId: defaultUserId,
            userName: defaultUserId,
            nickname: defaultUserId
          }
          
          // 调用登录成功处理
          http.loginSuccess(loginResult, () => {
            console.log('✅ Auto-login completed successfully for user:', defaultUserId)
            // 验证登录状态
            const hadLogin = uni.getStorageSync('hadLogin')
            const token = uni.getStorageSync('Token')
            console.log('✅ Login verification:', { hadLogin, hasToken: !!token })
            
            // 标记自动登录已完成
            uni.setStorageSync('autoLoginProcessed', true)
            // 发送登录完成事件
            uni.$emit('autoLoginCompleted', { userId: defaultUserId })
          })
        } else {
          console.log('🔒 Login required, user must login manually')
          // 检查是否已经登录
          const hadLogin = uni.getStorageSync('hadLogin')
          const token = uni.getStorageSync('Token')
          
          if (hadLogin && token) {
            console.log('👤 User already logged in')
          }
          
          // 标记自动登录已处理（但不执行登录）
          uni.setStorageSync('autoLoginProcessed', true)
        }
      } catch (error) {
        console.error('❌ Failed to handle auto-login:', error)
        // 即使失败也标记已处理，避免无限等待
        uni.setStorageSync('autoLoginProcessed', true)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import "./app.css";
uni-page-head {
  z-index: 1002 !important;
}
/* 轮播图指示点 */
uni-swiper .uni-swiper-dots-horizontal {
  bottom: 20px !important;
}
</style>

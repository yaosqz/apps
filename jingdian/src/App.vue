<script>
import { onLaunch } from '@dcloudio/uni-app'
import http from '@/utils/http.js'
import configReader from '@/utils/configReader.js'

export default {
  onLaunch() {
    // 加载并保存配置到全局存储
    this.loadConfig()
    // 初始化 Capacitor 安卓物理返回键拦截
    this.initCapacitorBackButton()
  },
  methods: {
    /**
     * 初始化 Capacitor 安卓物理返回键拦截
     * - 常规页面：执行 uni.navigateBack() 返回上一页
     * - 首页：双击 2 秒内退出应用
     * - 仅在 Capacitor 原生环境下生效，纯浏览器 / 小程序环境自动跳过
     */
    initCapacitorBackButton() {
      try {
        // 环境隔离：仅在 Capacitor 原生壳中执行
        if (typeof window === 'undefined' || !window.Capacitor || !window.Capacitor.isNativePlatform()) {
          console.log('⏭️ Not in Capacitor native environment, skip back button listener')
          return
        }

        let lastBackTime = 0

        import('@capacitor/app').then(({ App: CapApp }) => {
          CapApp.addListener('backButton', () => {
            const pages = getCurrentPages()

            if (pages.length > 1) {
              // 非首页 —— 正常回退
              uni.navigateBack()
            } else {
              // 首页 —— 双击退出
              const now = Date.now()
              if (now - lastBackTime < 2000) {
                CapApp.exitApp()
              } else {
                lastBackTime = now
                uni.showToast({ title: '再按一次退出应用', icon: 'none' })
              }
            }
          })
          console.log('✅ Capacitor backButton listener registered')
        }).catch((err) => {
          console.warn('⚠️ Failed to load @capacitor/app:', err)
        })
      } catch (e) {
        console.warn('⚠️ Capacitor back button init skipped:', e)
      }
    },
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
/* 轮播图指示点 */
uni-swiper .uni-swiper-dots-horizontal {
  bottom: 20px !important;
}
</style>

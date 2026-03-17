<template>
  <view class="login-container">
    <!-- 顶部装饰图标 -->
    <!-- <view class="top-decoration">
      <image class="decoration-img" src="@/static/logo.png" mode="aspectFit" />
    </view>
     -->
    <!-- 用户头像和用户名 -->
    <view class="user-info" style="margin-top: 50px;">
      <view class="avatar-container">
        <image class="user-avatar" src="@/static/images/icon/head04.png" mode="aspectFill" />
      </view>
      <view class="username">mashu</view>
    </view>
    
    <!-- 登录方式切换 -->
    <view class="login-type-switch">
      <view 
        :class="['switch-item', { 'active': loginType === 'password' }]"
        @tap="switchLoginType('password')"
      >
        密码登录
      </view>
      <view 
        :class="['switch-item', { 'active': loginType === 'sms' }]"
        @tap="switchLoginType('sms')"
      >
        短信登录
      </view>
    </view>
    
    <!-- 密码登录输入框 -->
    <view v-if="loginType === 'password'" class="password-section">
      <view :class="['password-input-container', errorTips ? 'error' : '']">
        <input
          type="password"
          class="password-input"
          placeholder="请输入密码"
          placeholder-class="password-placeholder"
          v-model="credentials"
          @input="clearError"
        />
        <text class="forgot-password" @tap="handleForgotPassword">忘记密码</text>
      </view>
      <view v-if="errorTips" class="error-message">
        <text class="error-icon">!</text>
        {{ errorMessage }}
      </view>
    </view>
    
    <!-- 短信验证码登录输入框 -->
    <view v-if="loginType === 'sms'" class="sms-section">
      <view :class="['sms-input-container', errorTips ? 'error' : '']">
        <input
          type="number"
          class="phone-input"
          placeholder="请输入手机号"
          placeholder-class="phone-placeholder"
          v-model="phoneNumber"
          maxlength="11"
          @input="clearError"
        />
      </view>
      
      <view class="verification-row">
        <view :class="['verification-input-container', errorTips ? 'error' : '']">
          <input
            type="number"
            class="verification-input"
            placeholder="请输入验证码"
            placeholder-class="verification-placeholder"
            v-model="verificationCode"
            maxlength="6"
            @input="clearError"
          />
        </view>
        <button 
          :class="['send-code-btn', { 'disabled': countdown > 0 || !isValidPhone }]"
          @tap="sendVerificationCode"
          :disabled="countdown > 0 || !isValidPhone"
        >
          {{ countdown > 0 ? `${countdown}s后重发` : '获取验证码' }}
        </button>
      </view>
      
      <view v-if="errorTips" class="error-message">
        <text class="error-icon">!</text>
        {{ errorMessage }}
      </view>
    </view>
    
    <!-- 登录按钮 -->
    <view class="login-button-section">
      <button class="login-btn" @tap="login">
        同意协议并登录
      </button>
    </view>
    
    <!-- 协议条款 -->
    <view class="agreement-section">
      <label class="agreement-item" @tap="toggleAgreement">
        <checkbox-group @change="onAgreementChange">
          <checkbox :checked="agreedToTerms" color="#FF6B35" value="agree" />
        </checkbox-group>
        <text class="agreement-text">
          已阅读并同意《淘店平台服务协议》《隐私权政策》《支付服务协议》相关协议
        </text>
      </label>

    </view>
        
    <!-- 返回主页按钮 -->
    <view class="home-button-section">
      <button class="home-btn" @tap="toHome">
        返回主页
      </button>
    </view>
    
    <!-- 支付宝登录 -->
    <!-- <view class="alipay-login" @tap="handleAlipayLogin">
      <view class="alipay-icon">
        <text class="alipay-symbol">支</text>
      </view>
      <text class="alipay-text">支付宝登录</text>
    </view> -->
  </view>
</template>

<script setup>

/**
 * 生命周期函数--监听页面显示
 */
onShow(() => {
  // 头部导航标题
  uni.setNavigationBarTitle({
    title: '用户登录'
  })
})

// 登录相关状态
const loginType = ref('password') // 登录方式：password | sms
const credentials = ref('') // 密码
const phoneNumber = ref('13802138888') // 手机号，默认预填
const verificationCode = ref('') // 验证码
const sentVerificationCode = ref('') // 已发送的验证码
const countdown = ref(0) // 验证码倒计时
const errorTips = ref(false) // 错误提示
const errorMessage = ref('') // 错误信息
const agreedToTerms = ref(false) // 是否同意协议

// 验证手机号格式
const isValidPhone = computed(() => {
  const phoneRegex = /^1[3-9]\d{9}$/
  return phoneRegex.test(phoneNumber.value)
})

/**
 * 清除错误提示
 */
const clearError = () => {
  errorTips.value = false
  errorMessage.value = ''
}

/**
 * 切换登录方式
 */
const switchLoginType = (type) => {
  loginType.value = type
  clearError()
  // 清空输入内容和验证码状态
  if (type === 'password') {
    credentials.value = ''
  } else {
    verificationCode.value = ''
    sentVerificationCode.value = ''
    countdown.value = 0
  }
}

/**
 * 生成随机6位验证码
 */
const generateVerificationCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

/**
 * 发送验证码
 */
const sendVerificationCode = async () => {
  if (!isValidPhone.value) {
    errorTips.value = true
    errorMessage.value = '请输入正确的手机号'
    return
  }
  // 生成随机验证码
  const code = generateVerificationCode()
  sentVerificationCode.value = code
  
  // 开始倒计时
  countdown.value = 60
  const timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
  
  // 发送验证码到服务器
  uni.showLoading({
    title: '发送中...'
  })
  
  try {
    // 构建短信内容
    const smsMessage = `您的验证码是${code}，有效期10分钟，请勿泄露给他人。`
    
    let response = null
    if (phoneNumber.value === '13802138888') {
      response = await sendSMS({
        device: 'emulator-5554', // 默认设备ID，可根据需要调整
        sender: '+861234123',
        message: smsMessage
      }, 10000) // 10秒超时
    } else {
      response = {
        data: {
          result: true
        }
      }
    }
    uni.hideLoading()
    
    if (response.data && response.data.result) {
      uni.showToast({
        title: '验证码已发送',
        icon: 'success'
      })
      
      // 输出验证码到控制台（用于开发调试）
      console.log('============================================')
      console.log('📱 短信验证码已发送到服务器')
      console.log('📞 手机号:', phoneNumber.value)
      console.log('🔢 验证码:', code)
      console.log('📤 发送方:', 'Mall4Uni')
      console.log('📝 短信内容:', smsMessage)
      console.log('🌐 服务器响应:', response.data)
      console.log('⏰ 有效期: 60秒')
      console.log('============================================')
      
      uni.showModal({
        title: '验证码已发送',
        content: `验证码已通过短信发送到您的手机${phoneNumber.value}`,
        showCancel: false
      })
    } else {
      throw new Error('服务器响应异常')
    }
  } catch (error) {
    uni.hideLoading()
    console.error('发送验证码失败:', error)
    
    // 发送失败时重置倒计时
    countdown.value = 0
    
    // 根据错误类型显示不同的提示信息
    let errorMessage = '发送失败，请重试'
    if (error.message === 'REQUEST_TIMEOUT') {
      errorMessage = '网络超时，请重新获取验证码'
      console.log('============================================')
      console.log('⏰ 请求超时（10秒），已重置倒计时状态')
      console.log('📞 手机号:', phoneNumber.value)
      console.log('🔢 验证码:', code, '(仅用于调试)')
      console.log('⚠️ 用户可立即重新获取验证码')
      console.log('============================================')
    } else {
      // 即使发送失败，也输出验证码到控制台用于调试
      console.log('============================================')
      console.log('⚠️ 短信发送失败，但验证码已生成（仅用于调试）')
      console.log('📞 手机号:', phoneNumber.value)
      console.log('🔢 验证码:', code)
      console.log('❌ 错误信息:', error.message || error)
      console.log('============================================')
    }
    
    uni.showToast({
      title: errorMessage,
      icon: 'none'
    })
  }
}

/**
 * 协议改变事件
 */
const onAgreementChange = (e) => {
  console.log('Agreement change event:', e.detail.value)
  agreedToTerms.value = e.detail.value.includes('agree')
  console.log('Agreement status updated to:', agreedToTerms.value)
}

/**
 * 切换协议状态（点击文本时触发）
 */
const toggleAgreement = () => {
  agreedToTerms.value = !agreedToTerms.value
  console.log('Agreement toggled to:', agreedToTerms.value)
}

/**
 * 忘记密码
 */
const handleForgotPassword = () => {
  uni.showToast({
    title: '该功能暂未开放',
    icon: 'none'
  })
}

/**
 * 返回主页
 */
const toHome = () => {
  uni.switchTab({
    url: '/pages/unified-home/unified-home'
  })
}

/**
 * 支付宝登录
 */
const handleAlipayLogin = () => {
  uni.showToast({
    title: '该功能暂未开放',
    icon: 'none'
  })
}

/**
 * 登录
 */
const login = () => {
  console.log('Login attempt started')
  console.log('Login type:', loginType.value)
  console.log('Agreement agreed:', agreedToTerms.value)
  
  // 检查协议
  if (!agreedToTerms.value) {
    uni.showToast({
      title: '请先同意相关协议',
      icon: 'none'
    })
    return
  }
  
  // 根据登录方式进行验证
  if (loginType.value === 'password') {
    if (!credentials.value) {
      errorTips.value = true
      errorMessage.value = '请输入密码'
      return
    }
  } else if (loginType.value === 'sms') {
    if (!phoneNumber.value) {
      errorTips.value = true
      errorMessage.value = '请输入手机号'
      return
    }
    if (!isValidPhone.value) {
      errorTips.value = true
      errorMessage.value = '请输入正确的手机号'
      return
    }
    if (!verificationCode.value) {
      errorTips.value = true
      errorMessage.value = '请输入验证码'
      return
    }
    if (!sentVerificationCode.value) {
      errorTips.value = true
      errorMessage.value = '请先获取验证码'
      return
    }
    if (verificationCode.value !== sentVerificationCode.value) {
      errorTips.value = true
      errorMessage.value = '验证码错误'
      console.log('验证码验证失败:', {
        输入的验证码: verificationCode.value,
        正确的验证码: sentVerificationCode.value
      })
      return
    }
  }
  
  errorTips.value = false
  errorMessage.value = ''
  
  uni.showLoading({
    title: '登录中...'
  })
  
  // 根据登录方式构建请求参数
  let loginData = {}
  if (loginType.value === 'password') {
    loginData = {
      userName: 'mashu',
      passWord: credentials.value
    }
    console.log('Attempting password login with:', loginData)
  } else {
    loginData = {
      phone: phoneNumber.value,
      verificationCode: verificationCode.value
    }
    console.log('Attempting SMS login with:', loginData)
  }
  
  // 使用固定用户名mashu进行登录（演示版本）
  // 实际项目中应该根据登录方式调用不同的API
  const apiUrl = loginType.value === 'password' ? '/login' : '/loginBySms'
  
  http.request({
    url: apiUrl,
    method: 'post',
    data: loginData
  })
  .then(({ data }) => {
    console.log('============================================')
    console.log('✅ 登录成功!')
    console.log('🔑 登录方式:', loginType.value === 'password' ? '密码登录' : '短信登录')
    if (loginType.value === 'sms') {
      console.log('📞 手机号:', phoneNumber.value)
      console.log('🔢 验证码:', verificationCode.value)
    }
    console.log('📊 返回数据:', data)
    console.log('============================================')
    
    uni.hideLoading()
    
    http.loginSuccess(data, () => {
      uni.showToast({
        title: '登录成功',
        icon: 'success',
        complete: () => {
          setTimeout(() => {
            // 检查是否有登录后的跳转地址
            const routeAfterLogin = uni.getStorageSync('routeUrlAfterLogin')
            if (routeAfterLogin) {
              uni.removeStorageSync('routeUrlAfterLogin')
              // Use switchTab for all tab bar pages (including basket)
              uni.switchTab({
                url: routeAfterLogin
              })
            } else {
              uni.switchTab({
                url: '/pages/unified-home/unified-home'
              })
            }
          }, 1000)
        }
      })
    })
  })
  .catch((error) => {
    console.error('Login failed:', error)
    uni.hideLoading()
    errorTips.value = true
    
    // 根据错误类型显示不同的错误信息
    if (error.code === 'A00001') {
      if (loginType.value === 'password') {
        errorMessage.value = '用户名或密码错误'
      } else {
        errorMessage.value = '手机号或验证码错误'
      }
    } else {
      errorMessage.value = '登录失败，请重试'
    }
    
    uni.showToast({
      title: errorMessage.value,
      icon: 'none'
    })
  })
}
</script>

<style scoped lang="scss">
@import "./accountLogin.scss";
</style>

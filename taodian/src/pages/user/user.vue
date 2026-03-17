<template>
  <view class="container">
    <!-- 用户信息头部 -->
    <view class="user-header">
      <view class="header-bg">
        <view class="user-profile">
          <view class="user-avatar">
            <image
              :src="
                isAuthInfo && loginResult.pic
                  ?
                    (loginResult.pic.indexOf('http') === -1 ? picDomain + loginResult.pic : loginResult.pic)
                  :
                    '/static/images/icon/head05.jpeg'
              "
            />
          </view>
          <view class="user-info">
            <view class="user-name">
              {{ isAuthInfo ? (loginResult.nickName || "麻薯") : "未登录" }}
              <view v-if="isAuthInfo" class="vip-badge">VIP</view>
            </view>
            <view class="user-status">
              <text v-if="isAuthInfo" class="member-label">铂金会员</text>
              <text v-else class="login-tip" @tap="toLogin">点击登录</text>
              <!-- <text class="follow-shop">关注店铺</text> -->
            </view>
          </view>
          <view class="header-actions">
            <view class="action-item" @tap="toAddressList">
              <text class="emoji-icon">📍</text>
              <text>地址</text>
            </view>
            <!-- <view class="action-item">
              <text class="emoji-icon">⚙️</text>
              <text>设置</text>
            </view> -->
          </view>
        </view>
        
        <!-- 会员权益卡片 -->
        <view class="member-benefits">
          <view class="benefit-item">
            <text class="benefit-title">会员中心</text>
            <text class="benefit-desc" style="padding-left: 10px;">查收会员专属礼</text>
          </view>
          <view class="benefit-item vip-item">
            <text class="vip-title">VIP</text>
            <text class="vip-desc" style="padding-left: 10px;">限时领取</text>
          </view>
        </view>
        
        <!-- 资产信息 -->
        <!-- <view class="assets-info">
          <view class="asset-item">
            <text class="asset-value">¥131</text>
            <text class="asset-label">红包</text>
          </view>
          <view class="asset-item">
            <text class="asset-value">12张</text>
            <text class="asset-label">优惠券</text>
          </view>
          <view class="asset-item">
            <text class="asset-value">¥9.87</text>
            <text class="asset-label">淘金币抵</text>
          </view>
          <view class="asset-item">
            <text class="asset-value">10202</text>
            <text class="asset-label">天猫积分</text>
          </view>
          <view class="asset-item more-benefits">
            <text class="more-text">更多权益</text>
          </view>
        </view> -->
        
        <!-- 优惠券提示 -->
        <!-- <view v-if="isAuthInfo" class="coupon-reminder">
          <text class="emoji-icon">🎟️</text>
          <text>30元优惠券待使用，限指定商品可用</text>
          <button class="use-coupon-btn">去使用</button>
        </view> -->
      </view>
    </view>

    <!-- 订单状态 -->
    <view class="my-orders">
      <view class="section-header">
        <text class="section-title">我的订单</text>
        <view class="view-all" @tap="toOrderListPage" data-sts="0">
          <text>全部</text>
          <text class="arrow-right">›</text>
        </view>
      </view>
      <view class="order-status">
        <view class="status-item" @tap="toOrderListPage" data-sts="1">
          <view class="status-icon">
            <image src="@/static/images/icon/toPay.png" mode="aspectFit" />
            <text v-if="isAuthInfo && orderAmount.unPay > 0" class="status-badge">{{ orderAmount.unPay }}</text>
          </view>
          <text class="status-text">待付款</text>
        </view>
        <view class="status-item" @tap="toOrderListPage" data-sts="2">
          <view class="status-icon">
            <image src="@/static/images/icon/toDelivery.png" mode="aspectFit" />
            <text v-if="isAuthInfo && orderAmount.payed > 0" class="status-badge">{{ orderAmount.payed }}</text>
          </view>
          <text class="status-text">待发货</text>
        </view>
        <view class="status-item" @tap="toOrderListPage" data-sts="3">
          <view class="status-icon">
            <image src="@/static/images/icon/toTake.png" mode="aspectFit" />
            <text v-if="isAuthInfo && orderAmount.consignment > 0" class="status-badge">{{ orderAmount.consignment }}</text>
          </view>
          <text class="status-text">待收货</text>
        </view>
        <view class="status-item" @tap="toOrderListPage" data-sts="4">
          <view class="status-icon">
            <image src="@/static/images/icon/toComment.png" mode="aspectFit" />
            <text v-if="isAuthInfo && orderAmount.unComment > 0" class="status-badge">{{ orderAmount.unComment }}</text>
          </view>
          <text class="status-text">待评价</text>
        </view>
        <!-- <view class="status-item" @tap="toOrderListPage" data-sts="6">
          <view class="status-icon">
            <text class="emoji-icon">↩️</text>
          </view>
          <text class="status-text">退款/售后</text>
        </view> -->
      </view>
    </view>

    <!-- 快捷服务 -->
    <view class="quick-services">
      <view class="service-grid">
        <view class="service-item" @tap="handleTips">
          <view class="service-icon">
            <text class="emoji-icon">🚚</text>
          </view>
          <view class="service-info">
            <text class="service-title">快递</text>
            <text class="service-desc">{{ isAuthInfo ? '1件包裹' : '--' }}</text>
          </view>
          <text class="service-action">已签收</text>
        </view>
        <view class="service-item" @tap="myCollectionHandle">
          <view class="service-icon">
            <text class="emoji-icon">❤️</text>
          </view>
          <view class="service-info">
            <text class="service-title">收藏</text>
            <text class="service-desc">{{ isAuthInfo ? collectionCount + '件商品' : '--' }}</text>
          </view>
          <text class="service-action">逆选更多宝贝</text>
        </view>
        <view class="service-item" @tap="handleTips">
          <view class="service-icon">
            <text class="emoji-icon">👀</text>
          </view>
          <view class="service-info">
            <text class="service-title">关注店铺</text>
            <text class="service-desc">{{ isAuthInfo ? '49件新品' : '--' }}</text>
          </view>
        </view>
        <view class="service-item" @tap="handleTips">
          <view class="service-icon">
            <text class="emoji-icon">👣</text>
          </view>
          <view class="service-info">
            <text class="service-title">足迹</text>
            <text class="service-desc">{{ isAuthInfo ? '看过的内容' : '--' }}</text>
          </view>
          <text class="service-action">5000+人付款</text>
        </view>
      </view>
    </view>
    
    <!-- 领券中心 -->
    <!-- <view v-if="isAuthInfo" class="coupon-center">
      <view class="coupon-item">
        <text class="emoji-icon">🎨</text>
        <text class="coupon-title">领券中心</text>
        <text class="coupon-desc">20元探物进口券待领取</text>
        <button class="claim-btn">去领取</button>
      </view>
    </view> -->

    <!-- 应用服务 -->
    
    <!-- 推荐内容 -->

    
    <view class="content-sections">
      <!-- 传统菜单项 -->
      
      <!-- 退出登录 -->
      <view v-if="isAuthInfo" class="logout-section">
        <button class="logout-btn" @tap="logout">
          退出登录
        </button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import http from '@/utils/http.js'
import util from '@/utils/util.js'
import configReader from '@/utils/configReader.js'

const picDomain = import.meta.env.VITE_APP_RESOURCES_URL

const isAuthInfo = ref(false)
const loginResult = ref('')
const orderAmount = ref('')
/**
 * 生命周期函数--监听页面显示
 */
onShow(() => {
  checkAuthenticationAndRedirect()
})

/**
 * 检查认证状态并处理重定向
 */
const checkAuthenticationAndRedirect = async () => {
  loginResult.value = uni.getStorageSync('loginResult')
  const hadLogin = uni.getStorageSync('hadLogin')
  
  console.log('👤 User page - checking auth status:', { hasLoginResult: !!loginResult.value, hadLogin })
  
  // 检查是否已登录
  if (!loginResult.value || !hadLogin) {
    // 检查配置是否要求登录
    const loginConfig = await configReader.getLoginConfig()
    
    console.log('👤 User page - login config:', loginConfig)
    
    if (loginConfig.requireLogin) {
      // 需要登录，保存当前页面作为登录后的跳转地址
      uni.setStorageSync('routeUrlAfterLogin', '/pages/user/user')
      
      // 重定向到登录页面
      uni.redirectTo({
        url: '/pages/accountLogin/accountLogin'
      })
      return
    } else {
      // 不需要登录，等待自动登录完成
      console.log('👤 User page - waiting for auto-login...')
      await waitForAutoLogin()
      return
    }
  }
  
  isAuthInfo.value = !!loginResult.value
  
  // 加载用户数据
  if (isAuthInfo.value) {
    loadUserData()
  }
}

/**
 * 等待自动登录完成
 */
const waitForAutoLogin = async () => {
  // 最多等待3秒
  const maxAttempts = 15
  let attempts = 0
  
  const checkLogin = () => {
    attempts++
    loginResult.value = uni.getStorageSync('loginResult')
    const hadLogin = uni.getStorageSync('hadLogin')
    const autoLoginProcessed = uni.getStorageSync('autoLoginProcessed')
    
    console.log(`👤 Check attempt ${attempts}:`, { 
      hasLoginResult: !!loginResult.value, 
      hadLogin,
      autoLoginProcessed
    })
    
    if (loginResult.value && hadLogin) {
      // 登录成功
      console.log('✅ Auto-login detected, loading user data')
      isAuthInfo.value = true
      loadUserData()
    } else if (autoLoginProcessed && attempts >= 3) {
      // 自动登录已处理但仍未登录，可能配置有问题
      console.log('⚠️ Auto-login processed but not logged in')
      isAuthInfo.value = false
    } else if (attempts < maxAttempts) {
      // 继续等待
      setTimeout(checkLogin, 200)
    } else {
      // 超时
      console.log('⏱️ Auto-login timeout')
      isAuthInfo.value = false
    }
  }
  
  // 开始检查
  checkLogin()
  
  // 同时监听自动登录完成事件
  uni.$once('autoLoginCompleted', () => {
    console.log('🎉 Received autoLoginCompleted event')
    loginResult.value = uni.getStorageSync('loginResult')
    const hadLogin = uni.getStorageSync('hadLogin')
    if (loginResult.value && hadLogin) {
      isAuthInfo.value = true
      loadUserData()
    }
  })
}

/**
 * 加载用户数据
 */
const loadUserData = () => {
  uni.showLoading()
  http.request({
    url: '/p/myOrder/orderCount',
    method: 'GET',
    data: {}
  })
    .then(({ data }) => {
      uni.hideLoading()
      orderAmount.value = data
    })
  showCollectionCount()
}

const toDistCenter = () => {
  uni.showToast({
    icon: 'none',
    title: '该功能未开源'
  })
}
const toCouponCenter = () => {
  uni.showToast({
    icon: 'none',
    title: '该功能未开源'
  })
}
const toMyCouponPage = () => {
  uni.showToast({
    icon: 'none',
    title: '该功能未开源'
  })
}
const handleTips = () => {
  uni.showToast({
    icon: 'none',
    title: '该功能未开源'
  })
}
const toAddressList = () => {
  if (!isAuthInfo.value) {
    toLogin()
    return
  }
  uni.navigateTo({
    url: '/pages/delivery-address/delivery-address'
  })
}

const toOrderListPage = (e) => {
  if (!isAuthInfo.value) {
    toLogin()
    return
  }
  const sts = e.currentTarget.dataset.sts
  uni.navigateTo({
    url: '/pages/orderList/orderList?sts=' + sts
  })
}

const collectionCount = ref(0)
/**
 * 查询所有的收藏量
 */
const showCollectionCount = () => {
  uni.showLoading()
  http.request({
    url: '/p/user/collection/count',
    method: 'GET',
    data: {}
  })
    .then(({ data }) => {
      uni.hideLoading()
      collectionCount.value = data
    })
}

/**
 * 我的收藏跳转
 */
const myCollectionHandle = () => {
  if (!isAuthInfo.value) {
    toLogin()
    return
  }
  let url = '/pages/prod-classify/prod-classify?sts=5'
  const id = 0
  const title = '我的收藏商品'
  if (id) {
    url += '&tagid=' + id + '&title=' + title
  }
  uni.navigateTo({
    url
  })
}

/**
 * 去登陆
 */
const toLogin = () => {
  uni.navigateTo({
    url: '/pages/accountLogin/accountLogin'
  })
}

/**
 * 退出登录
 */
const logout = () => {
  http.request({
    url: '/logOut',
    method: 'post'
  })
    .then(() => {
      util.removeTabBadge()
      uni.removeStorageSync('loginResult')
      uni.removeStorageSync('token')
      uni.showToast({
        title: '退出成功',
        icon: 'none'
      })
      orderAmount.value = ''
      setTimeout(() => {
        uni.switchTab({
          url: '/pages/unified-home/unified-home'
        })
      }, 1000)
    })
}
</script>

<style scoped lang="scss">
@use './user.scss';
</style>

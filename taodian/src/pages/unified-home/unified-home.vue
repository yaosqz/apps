<template>
  <view class="unified-home-container" 
        @touchstart="onTouchStart" 
        @touchmove="onTouchMove" 
        @touchend="onTouchEnd"
  >
    <!-- Splash Ad -->
    <splash-ad
      v-if="showSplashAd"
      :visible="showSplashAd"
      :ad-config="splashAdConfig"
      @close="onAdClose"
    />
    
    <!-- Pull to Refresh Indicator -->
    <view 
      class="pull-refresh-indicator" 
      :class="{ 'refreshing': isRefreshing }"
      :style="{ transform: `translateY(${isPulling ? pullDistance - 60 : -60}px)` }"
    >
      <view class="refresh-icon" :class="{ 'spinning': isRefreshing }">
        <text v-if="!isRefreshing">↓</text>
        <text v-else>⟳</text>
      </view>
      <text class="refresh-text">
        {{ isRefreshing ? '刷新中...' : (pullDistance > 60 ? '释放刷新' : '下拉刷新') }}
      </text>
    </view>
    <!-- Top Navigation Tabs (Shared) -->
    <view class="top-nav-tabs">
      <scroll-view scroll-x class="nav-scroll">
        <view class="nav-item" :class="{ active: activeTabIndex === 0 }" @tap="switchToTab(0)">
          <text class="nav-text" :class="{ 'active-tab': activeTabIndex === 0 }">推荐</text>
        </view>
        <!-- <view class="nav-item" :class="{ active: activeTabIndex === 1 }" @tap="switchToTab(1)">
          <text class="nav-text" :class="{ 'active-tab': activeTabIndex === 1 }">闪购</text>
        </view> -->

      </scroll-view>
    </view>

    <!-- Search Bar (Shared) -->
    <view class="search-container">
      <view class="search-bar">
        <view class="search-input-area" @tap="toSearchPage">
          <text class="camera-icon">📷</text>
          <text class="search-placeholder">搜索</text>
        </view>
        <view class="search-btn" @tap="toSearchPage">
          <text class="search-text">搜索</text>
        </view>
      </view>
    </view>

    <!-- Content Area with Swipe Support -->
    <swiper 
      class="content-swiper" 
      :current="activeTabIndex" 
      @change="onSwiperChange"
      :duration="300"
      :disable-touch="false"
      :indicator-dots="false"
      :autoplay="false"
    >
      <!-- Homepage Content -->
      <swiper-item class="swiper-item">
        <scroll-view 
          class="scroll-content"
          scroll-y
          @scroll="onScroll"
          :scroll-top="activeTabIndex === 0 ? scrollTop : 0"
        >
          <home-content @switchToFlashSale="handleSwitchToFlashSale" />
        </scroll-view>
      </swiper-item>
      
      <!-- Flash Sale Content -->
      <swiper-item class="swiper-item">
        <scroll-view 
          class="scroll-content"
          scroll-y
          @scroll="onScroll"
          :scroll-top="activeTabIndex === 1 ? scrollTop : 0"
        >
          <flash-sale-content />
        </scroll-view>
      </swiper-item>
    </swiper>
  </view>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import HomeContent from './components/home-content.vue'
import FlashSaleContent from './components/flash-sale-content.vue'
import SplashAd from '@/components/splash-ad/splash-ad.vue'

const activeTabIndex = ref(0)
const touchStartX = ref(0)
const touchStartY = ref(0)
const scrollTop = ref(0)
const isAtTop = ref(true)
const isPulling = ref(false)
const pullDistance = ref(0)
const isRefreshing = ref(false)

// Splash Ad related
const showSplashAd = ref(false)
const splashAdConfig = ref({
  title: '赚现金',
  subtitle: '提现秒到账',
  amount: '66',
  brand: 'Mall4Uni商城',
  image: null
})

/**
 * Switch to specific tab
 */
const switchToTab = (index) => {
  activeTabIndex.value = index
}

/**
 * Handle swiper change event
 */
const onSwiperChange = (e) => {
  activeTabIndex.value = e.detail.current
}

/**
 * Handle scroll event to track position
 */
const onScroll = (e) => {
  scrollTop.value = e.detail.scrollTop
  isAtTop.value = scrollTop.value <= 10 // Allow small tolerance for "at top"
}

/**
 * Touch start event for gesture detection and pull-to-refresh
 */
const onTouchStart = (e) => {
  touchStartX.value = e.touches[0].clientX
  touchStartY.value = e.touches[0].clientY
  
  if (isAtTop.value && !isRefreshing.value) {
    isPulling.value = true
    pullDistance.value = 0
  }
}

/**
 * Touch move event for pull-to-refresh
 */
const onTouchMove = (e) => {
  if (!isPulling.value || !isAtTop.value || isRefreshing.value) return
  
  const touchY = e.touches[0].clientY
  const deltaY = touchY - touchStartY.value
  
  if (deltaY > 0) {
    // Pulling down
    pullDistance.value = Math.min(deltaY * 0.5, 100) // Limit pull distance and add resistance
    e.preventDefault()
  } else {
    // Not pulling down, cancel pull
    isPulling.value = false
    pullDistance.value = 0
  }
}

/**
 * Touch end event for pull-to-refresh
 */
const onTouchEnd = (e) => {
  if (!isPulling.value || isRefreshing.value) {
    isPulling.value = false
    pullDistance.value = 0
    return
  }
  
  const touchEndX = e.changedTouches[0].clientX
  const touchEndY = e.changedTouches[0].clientY
  const deltaX = touchEndX - touchStartX.value
  const deltaY = touchEndY - touchStartY.value
  
  // Check if this was a pull-to-refresh gesture
  if (pullDistance.value > 60 && isAtTop.value) {
    // Trigger refresh
    triggerRefresh()
  } else if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
    // Handle horizontal swipe for tab switching
    if (deltaX < 0 && activeTabIndex.value === 0) {
      switchToTab(1)
    } else if (deltaX > 0 && activeTabIndex.value === 1) {
      switchToTab(0)
    }
  }
  
  // Reset pull state
  isPulling.value = false
  pullDistance.value = 0
}

/**
 * Trigger refresh animation and logic
 */
const triggerRefresh = () => {
  if (isRefreshing.value) return
  
  isRefreshing.value = true
  
  // Simulate refresh
  setTimeout(() => {
    isRefreshing.value = false
    uni.showToast({
      title: '刷新完成',
      icon: 'success',
      duration: 1500
    })
  }, 1500)
}

/**
 * Navigate to search page
 */
const toSearchPage = () => {
  uni.navigateTo({
    url: '/pages/search-page/search-page'
  })
}

/**
 * Handle flash sale switch event from home content
 */
const handleSwitchToFlashSale = () => {
  switchToTab(1)
}

/**
 * Close splash ad
 */
const onAdClose = () => {
  showSplashAd.value = false
}

/**
 * Load splash ad config
 */
const loadSplashAdConfig = async () => {
  try {
    // 先从 storage 读取配置
    let config = null
    const configStr = uni.getStorageSync('app_config')
    if (configStr) {
      config = JSON.parse(configStr)
    }
    
    // 如果 storage 中没有，多次重试等待（App.vue 可能还在加载）
    if (!config) {
      for (let i = 0; i < 3; i++) {
        await new Promise(resolve => setTimeout(resolve, 200))
        const retryConfigStr = uni.getStorageSync('app_config')
        if (retryConfigStr) {
          config = JSON.parse(retryConfigStr)
          break
        }
      }
    }
    
    if (config) {
      console.log('Splash ad config loaded:', config.showSplashAd)
      
      // 检查是否启用开屏广告
      if (config.showSplashAd === true || config.enableSplashAd === true) {
        showSplashAd.value = true
        
        // 如果有自定义广告配置
        if (config.splashAd) {
          splashAdConfig.value = {
            ...splashAdConfig.value,
            ...config.splashAd
          }
        }
        
        console.log('Splash ad enabled, showing ad')
      } else {
        console.log('Splash ad disabled in config')
      }
    } else {
      console.log('No config found in storage')
    }
  } catch (error) {
    console.error('Failed to load splash ad config:', error)
  }
}

/**
 * Handle config update event
 */
const handleConfigUpdate = () => {
  console.log('Config update event received, reloading splash ad config')
  loadSplashAdConfig()
}

// Event listeners
onMounted(() => {
  // Listen for switch to flash sale event
  uni.$on('switchToFlashSale', handleSwitchToFlashSale)
  
  // Listen for config update event
  uni.$on('configUpdated', handleConfigUpdate)
  
  // Load splash ad config
  loadSplashAdConfig()
})

onUnmounted(() => {
  // Clean up event listeners
  uni.$off('switchToFlashSale', handleSwitchToFlashSale)
  uni.$off('configUpdated', handleConfigUpdate)
})

onShow(() => {
  // Reset to home tab when showing
  activeTabIndex.value = 0
  scrollTop.value = 0
  isAtTop.value = true
  isPulling.value = false
  pullDistance.value = 0
  isRefreshing.value = false
  
  // Reload splash ad config when page shows (in case config was updated)
  loadSplashAdConfig()
})
</script>

<style scoped lang="scss">
@use './unified-home.scss';
</style>
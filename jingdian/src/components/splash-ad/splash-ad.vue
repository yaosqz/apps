<template>
  <view
    v-if="show"
    class="splash-ad-container"
    @tap="handleAdClick"
  >
    <view class="splash-ad-mask" />
    <view
      class="splash-ad-content"
      @tap="handleAdClick"
    >
      <!-- 关闭按钮 -->
      <view
        class="close-btn"
        @tap.stop="closeAd"
      >
        <view class="close-icon">×</view>
      </view>
      
      <!-- 广告内容 -->
      <view class="ad-body" @tap="handleAdClick">
        <image
          v-if="adConfig.image"
          :src="adConfig.image"
          class="ad-image"
          mode="aspectFit"
          @tap="handleAdClick"
        />
        <view
          v-else
          class="ad-default"
          @tap="handleAdClick"
        >
          <text class="ad-title">{{ adConfig.title || '赚现金' }}</text>
          
          <!-- 金额显示 -->
          <view class="amount-container">
            <text class="amount">{{ adConfig.amount || '66' }}</text>
            <text class="unit">元</text>
          </view>
          
          <text class="ad-subtitle">{{ adConfig.subtitle || '提现秒到账' }}</text>
          
          <!-- 领取按钮 -->
          <view class="receive-btn" @tap="handleAdClick">
            <text class="receive-text">领</text>
          </view>
          
          <!-- 底部logo/品牌 -->
          <view class="brand-logo">
            <text class="brand-text">{{ adConfig.brand || 'Mall4Uni商城' }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  // 广告配置
  adConfig: {
    type: Object,
    default: () => ({
      title: '欢迎来到Mall4Uni商城',
      subtitle: '精选好物，优惠多多',
      image: null
    })
  },
  // 是否显示
  visible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const show = ref(false)

// 监听 visible 属性的变化
watch(() => props.visible, (newVal) => {
  show.value = newVal
}, { immediate: true })

// 关闭广告
const closeAd = () => {
  show.value = false
  emit('close')
}

// 生成随机商品ID (1-100之间，字符串格式)
const getRandomProductId = () => {
  const randomNum = Math.floor(Math.random() * 100) + 1
  return String(randomNum)
}

// 点击广告内容（跳转到随机商品页面）
const handleAdClick = () => {
  const randomProdId = getRandomProductId()
  console.log('Ad clicked, navigating to product:', randomProdId)
  
  // 先关闭弹窗
  show.value = false
  emit('close')
  
  // 跳转到商品详情页（注意参数名是 prodid 小写）
  uni.navigateTo({
    url: `/pages/prod/prod?prodid=${randomProdId}`
  })
}

// 暴露方法供父组件调用
defineExpose({
  show: () => {
    show.value = true
  },
  hide: closeAd
})
</script>

<style scoped lang="scss">
.splash-ad-container {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}

.splash-ad-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
}

.splash-ad-content {
  position: relative;
  width: 70%;
  max-width: 550rpx;
  background: linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%);
  border-radius: 24rpx;
  overflow: visible;
  z-index: 1;
  box-shadow: 0 20rpx 60rpx rgba(255, 107, 107, 0.4);
}

.close-btn {
  position: absolute;
  top: -80rpx;
  right: 50%;
  transform: translateX(50%);
  width: 64rpx;
  height: 64rpx;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  border: 2rpx solid rgba(255, 255, 255, 0.5);
}

.close-icon {
  font-size: 48rpx;
  color: #fff;
  line-height: 1;
  font-weight: 300;
}

.ad-body {
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ad-image {
  width: 100%;
  height: 100%;
  max-height: 600rpx;
  border-radius: 24rpx;
}

.ad-default {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80rpx 50rpx 100rpx;
  width: 100%;
  position: relative;
}

.ad-title {
  font-size: 38rpx;
  font-weight: 500;
  color: #fff;
  text-align: center;
  margin-bottom: 50rpx;
  letter-spacing: 4rpx;
}

.amount-container {
  display: flex;
  align-items: baseline;
  justify-content: center;
  margin-bottom: 30rpx;
}

.amount {
  font-size: 160rpx;
  font-weight: bold;
  color: #fff;
  line-height: 1;
  text-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.2);
}

.unit {
  font-size: 48rpx;
  color: #fff;
  margin-left: 10rpx;
  font-weight: 500;
}

.ad-subtitle {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.95);
  text-align: center;
  margin-bottom: 60rpx;
  letter-spacing: 2rpx;
}

.receive-btn {
  width: 140rpx;
  height: 140rpx;
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 30rpx rgba(0, 0, 0, 0.2);
  margin-bottom: 50rpx;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: -6rpx;
    left: -6rpx;
    right: -6rpx;
    bottom: -6rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 100%);
    z-index: -1;
  }
}

.receive-text {
  font-size: 64rpx;
  font-weight: bold;
  color: #ff6b6b;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.1);
}

.brand-logo {
  position: absolute;
  bottom: 30rpx;
  left: 50%;
  transform: translateX(-50%);
}

.brand-text {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  letter-spacing: 1rpx;
}
</style>


<template>
  <view class="loading_container">
    <view class="loader">
      <view class="dot"></view>
      <view class="dot"></view>
      <view class="dot"></view>
    </view>
  </view>
</template>

<script>
export default {}
</script>

<style lang="scss" scoped>
.loading_container {
  display: flex;
  justify-content: center;
  padding: 40rpx 0;
}
.loader {
  display: flex;
}
.dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
  background: #3190e8;
  margin: 0 8rpx;
  animation: bounce 1.4s infinite ease-in-out both;
  &:nth-child(1) { animation-delay: -0.32s; }
  &:nth-child(2) { animation-delay: -0.16s; }
}
@keyframes bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1.0); }
}
</style>

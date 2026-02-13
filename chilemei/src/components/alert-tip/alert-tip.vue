<template>
  <view class="alert_container" v-if="showAlert">
    <view class="alert_mask" @tap="closeTip"></view>
    <view class="alert_content">
      <text class="alert_title" v-if="alertTitle">{{alertTitle}}</text>
      <text class="alert_text">{{alertText}}</text>
      <view class="alert_btn" @tap="closeTip">
        <text class="alert_btn_text">确认</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    showAlert: { type: Boolean, default: true },
    alertText: { type: String, default: '' },
    alertTitle: { type: String, default: '' },
  },
  emits: ['closeTip'],
  methods: {
    closeTip() {
      this.$emit('closeTip')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.alert_container {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  z-index: 999;
}
.alert_mask {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,.5);
}
.alert_content {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  min-width: 60%;
  max-width: 80%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.alert_title {
  font-size: 34rpx;
  color: #333;
  margin-bottom: 20rpx;
}
.alert_text {
  font-size: 30rpx;
  color: #666;
  line-height: 44rpx;
  margin-bottom: 30rpx;
  text-align: center;
}
.alert_btn {
  background: $blue;
  padding: 14rpx 30rpx;
  border-radius: 10rpx;
}
.alert_btn_text {
  font-size: 32rpx;
  color: #fff;
}
</style>

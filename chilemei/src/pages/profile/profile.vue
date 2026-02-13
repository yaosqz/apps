<template>
  <view class="profile_page">
    <!-- 用户信息卡 -->
    <view class="user_card">
      <view class="avatar_placeholder">
        <text class="avatar_text">{{userInfo.username.charAt(0)}}</text>
      </view>
      <view class="user_info">
        <text class="username">{{userInfo.username}}</text>
        <text class="user_phone">{{userInfo.mobile}}</text>
      </view>
      <text class="vip_badge" v-if="userInfo.is_vip">VIP</text>
    </view>

    <!-- 资产信息 -->
    <view class="asset_section">
      <view class="asset_item" @tap="showTip('余额功能')">
        <text class="asset_value">¥{{userInfo.balance}}</text>
        <text class="asset_label">余额</text>
      </view>
      <view class="asset_item" @tap="showTip('积分功能')">
        <text class="asset_value">{{userInfo.point}}</text>
        <text class="asset_label">积分</text>
      </view>
      <view class="asset_item" @tap="showTip('优惠功能')">
        <text class="asset_value">3</text>
        <text class="asset_label">优惠券</text>
      </view>
    </view>

    <!-- 菜单 -->
    <view class="menu_section">
      <view class="menu_item" @tap="goOrder">
        <text class="menu_icon">📋</text>
        <text class="menu_text">我的订单</text>
        <text class="menu_arrow">›</text>
      </view>
      <view class="menu_item" @tap="goAddress">
        <text class="menu_icon">📍</text>
        <text class="menu_text">收货地址</text>
        <text class="menu_arrow">›</text>
      </view>
    </view>

    <view class="menu_section">
      <view class="menu_item" @tap="showTip('客服功能')">
        <text class="menu_icon">💬</text>
        <text class="menu_text">联系客服</text>
        <text class="menu_arrow">›</text>
      </view>
      <view class="menu_item" @tap="showTip('关于我们')">
        <text class="menu_icon">ℹ️</text>
        <text class="menu_text">关于我们</text>
        <text class="menu_arrow">›</text>
      </view>
      <view class="menu_item" @tap="showHookSettings = true">
        <text class="menu_icon">🔗</text>
        <text class="menu_text">外部Hook设置</text>
        <text class="menu_arrow">›</text>
      </view>
    </view>

    <text class="version_text">演示版 v1.0.0 (UniApp)</text>

    <!-- Hook设置弹窗 -->
    <view class="hook_mask" v-if="showHookSettings" @tap="showHookSettings = false"></view>
    <view class="hook_modal" v-if="showHookSettings">
      <text class="modal_title">外部通知 Hook 设置</text>
      <text class="modal_desc">订单支付完成后，会向下方地址发送通知</text>
      <view class="form_row">
        <text class="form_label">API地址</text>
        <input v-model="hookUrl" placeholder="https://example.com/api/notify" class="form_input" />
      </view>
      <view class="form_row">
        <text class="form_label">HTTP方法</text>
        <view class="method_options">
          <text class="method_opt" :class="{'active': hookMethod === 'POST'}" @tap="hookMethod = 'POST'">POST</text>
          <text class="method_opt" :class="{'active': hookMethod === 'PUT'}" @tap="hookMethod = 'PUT'">PUT</text>
        </view>
      </view>
      <view class="modal_actions">
        <view class="modal_btn cancel" @tap="showHookSettings = false">
          <text>取消</text>
        </view>
        <view class="modal_btn confirm" @tap="saveHookSettings">
          <text style="color:#fff">保存</text>
        </view>
      </view>
    </view>

    <alert-tip v-if="showAlert" :alert-text="alertText" @closeTip="showAlert = false"></alert-tip>
  </view>
</template>

<script>
import { mapState } from 'vuex'
import { getHookConfig, updateHookConfig } from '@/config/orderHook'

export default {
  data() {
    return {
      showAlert: false,
      alertText: '',
      showHookSettings: false,
      hookUrl: '',
      hookMethod: 'POST',
    }
  },
  computed: {
    ...mapState(['userInfo']),
  },
  onShow() {
    const config = getHookConfig()
    this.hookUrl = config.apiUrl || ''
    this.hookMethod = config.method || 'POST'
  },
  methods: {
    showTip(feature) {
      this.alertText = `${feature}为演示功能，暂不可用`
      this.showAlert = true
    },
    saveHookSettings() {
      updateHookConfig({ apiUrl: this.hookUrl, method: this.hookMethod })
      this.showHookSettings = false
      this.alertText = 'Hook设置已保存'
      this.showAlert = true
    },
    goOrder() {
      uni.switchTab({ url: '/pages/order/order' })
    },
    goAddress() {
      uni.navigateTo({ url: '/pages/chooseAddress/chooseAddress' })
    },
  },
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.profile_page {
  background: #f5f5f5;
  min-height: 100vh;
}
.user_card {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #3190e8, #56b4f9);
  padding: 40rpx 24rpx;
  .avatar_placeholder {
    @include wh(100rpx, 100rpx);
    border-radius: 50%;
    background: rgba(255,255,255,.3);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 24rpx;
  }
  .avatar_text {
    font-size: 40rpx;
    color: #fff;
    font-weight: bold;
  }
  .user_info {
    flex: 1;
    display: flex;
    flex-direction: column;
    .username {
      font-size: 34rpx;
      color: #fff;
      font-weight: bold;
    }
    .user_phone {
      font-size: 24rpx;
      color: rgba(255,255,255,.8);
      margin-top: 6rpx;
    }
  }
  .vip_badge {
    background: #ffd700;
    color: #8b6914;
    font-size: 20rpx;
    padding: 4rpx 12rpx;
    border-radius: 8rpx;
    font-weight: bold;
  }
}
.asset_section {
  display: flex;
  background: #fff;
  padding: 24rpx 0;
  margin-bottom: 20rpx;
  .asset_item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    border-right: 1rpx solid #f1f1f1;
    &:last-child { border-right: none; }
    .asset_value {
      font-size: 34rpx;
      color: #333;
      font-weight: bold;
    }
    .asset_label {
      font-size: 22rpx;
      color: #999;
      margin-top: 6rpx;
    }
  }
}
.menu_section {
  background: #fff;
  margin-bottom: 20rpx;
}
.menu_item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  border-bottom: 1rpx solid #f8f8f8;
  &:last-child { border-bottom: none; }
  .menu_icon {
    font-size: 34rpx;
    margin-right: 20rpx;
  }
  .menu_text {
    flex: 1;
    font-size: 28rpx;
    color: #333;
  }
  .menu_arrow {
    font-size: 34rpx;
    color: #ccc;
  }
}
.version_text {
  display: block;
  text-align: center;
  font-size: 22rpx;
  color: #ccc;
  margin-top: 40rpx;
  padding-bottom: 40rpx;
}

/* Hook弹窗 */
.hook_mask {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,.4);
  z-index: 200;
}
.hook_modal {
  position: fixed;
  bottom: 0; left: 0; right: 0;
  background: #fff;
  z-index: 201;
  border-radius: 20rpx 20rpx 0 0;
  padding: 30rpx 24rpx;
  /* 为 tabBar 和安全区域留出空间 */
  padding-bottom: calc(env(safe-area-inset-bottom) + 120rpx);
  max-height: 80vh;
  overflow-y: auto;
}
.modal_title {
  display: block;
  font-size: 32rpx;
  color: #333;
  text-align: center;
  margin-bottom: 10rpx;
}
.modal_desc {
  display: block;
  font-size: 22rpx;
  color: #999;
  text-align: center;
  margin-bottom: 24rpx;
}
.form_row {
  margin-bottom: 20rpx;
  .form_label {
    display: block;
    font-size: 24rpx;
    color: #666;
    margin-bottom: 8rpx;
  }
  .form_input {
    width: 100%;
    border: 1rpx solid #ddd;
    border-radius: 8rpx;
    padding: 14rpx;
    font-size: 24rpx;
    box-sizing: border-box;
  }
}
.method_options {
  display: flex;
}
.method_opt {
  padding: 12rpx 30rpx;
  border: 1rpx solid #ddd;
  border-radius: 8rpx;
  font-size: 24rpx;
  color: #666;
  margin-right: 14rpx;
  &.active {
    border-color: $blue;
    color: $blue;
    background: #f0f7ff;
  }
}
.modal_actions {
  display: flex;
  margin-top: 30rpx;
  .modal_btn {
    flex: 1;
    text-align: center;
    padding: 16rpx;
    border-radius: 10rpx;
    font-size: 28rpx;
    margin: 0 8rpx;
    &.cancel { background: #f5f5f5; }
    &.confirm { background: $blue; }
  }
}
</style>

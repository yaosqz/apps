<template>
  <view class="order_detail_page">
    <view class="status_card" :class="statusClass">
      <text class="status_icon">{{statusIcon}}</text>
      <text class="status_text">{{statusText}}</text>
      <text class="status_desc">{{statusDesc}}</text>
    </view>

    <!-- 配送信息 -->
    <view class="section_card">
      <text class="section_title">配送信息</text>
      <view class="info_row">
        <text class="label">送达时间</text>
        <text class="value">约{{order.delivery_time || 35}}分钟</text>
      </view>
      <view class="info_row">
        <text class="label">收货地址</text>
        <text class="value">{{order.address || ''}}</text>
      </view>
      <view class="info_row">
        <text class="label">联系人</text>
        <text class="value">{{order.contact_name || ''}} {{order.phone || ''}}</text>
      </view>
    </view>

    <!-- 商品列表 -->
    <view class="section_card">
      <text class="section_title">{{order.shop_name || '商家'}}</text>
      <view class="food_row" v-for="food in (order.foods || [])" :key="food.food_id">
        <text class="food_name ellipsis">{{food.name}}</text>
        <text class="food_qty">x{{food.num}}</text>
        <text class="food_price">¥{{(food.price * food.num).toFixed(2)}}</text>
      </view>
      <view class="summary_row">
        <text class="sum_label">配送费</text>
        <text class="sum_val">¥{{(order.delivery_fee || 0).toFixed(2)}}</text>
      </view>
      <view class="summary_row">
        <text class="sum_label">餐盒费</text>
        <text class="sum_val">¥{{(order.packing_fee || 0).toFixed(2)}}</text>
      </view>
      <view class="total_row">
        <text class="total_label">实付</text>
        <text class="total_val">¥{{(order.total_price || 0).toFixed(2)}}</text>
      </view>
    </view>

    <!-- 订单信息 -->
    <view class="section_card">
      <text class="section_title">订单信息</text>
      <view class="info_row">
        <text class="label">订单号</text>
        <text class="value">{{order.id || orderId}}</text>
      </view>
      <view class="info_row" v-if="order.created_at">
        <text class="label">下单时间</text>
        <text class="value">{{order.created_at}}</text>
      </view>
      <view class="info_row" v-if="order.remark">
        <text class="label">订单备注</text>
        <text class="value">{{order.remark}}</text>
      </view>
      <view class="info_row" v-if="order.invoice && order.invoice !== '不开发票'">
        <text class="label">发票</text>
        <text class="value">{{order.invoice}}</text>
      </view>
    </view>

    <view class="bottom_actions">
      <view class="action_btn" @tap="goHome">
        <text class="action_text">返回首页</text>
      </view>
      <view class="action_btn primary" @tap="reorder" v-if="order.shop_id">
        <text class="action_text_primary">再来一单</text>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState } from 'vuex'
import { getOrderDetail } from '@/service/getData'

export default {
  data() {
    return {
      orderId: '',
      order: {},
    }
  },
  computed: {
    ...mapState(['orderData']),
    statusClass() {
      const s = this.order.status || 'pending'
      if (s === 'pending') return 'status_pending'
      if (s === 'paid') return 'status_paid'
      if (s === 'delivering') return 'status_delivering'
      return 'status_done'
    },
    statusIcon() {
      const s = this.order.status || 'pending'
      if (s === 'pending') return '⏳'
      if (s === 'paid') return '💰'
      if (s === 'delivering') return '🚴'
      return '✓'
    },
    statusText() {
      const s = this.order.status || 'pending'
      if (s === 'pending') return '待支付'
      if (s === 'paid') return '已支付'
      if (s === 'delivering') return '配送中'
      return '已完成'
    },
    statusDesc() {
      const s = this.order.status || 'pending'
      if (s === 'pending') return '请尽快完成支付'
      if (s === 'paid') return '商家正在准备您的订单'
      if (s === 'delivering') return '骑手正在飞速配送中'
      return '感谢您的使用，期待再次光临'
    },
  },
  async onLoad(options) {
    this.orderId = options.orderId || options.id || ''
    // 优先从存储中读取最新订单状态
    if (this.orderId) {
      const storedOrder = await getOrderDetail(this.orderId)
      if (storedOrder) {
        this.order = { ...storedOrder }
        return
      }
    }
    // 回退：使用 vuex 传入的 orderData
    if (this.orderData) {
      this.order = { ...this.orderData }
    }
  },
  methods: {
    goHome() {
      uni.switchTab({ url: '/pages/msite/msite' })
    },
    reorder() {
      uni.navigateTo({ url: `/pages/shop/shop?id=${this.order.shop_id}` })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.order_detail_page { background: #f5f5f5; min-height: 100vh; padding-bottom: 120rpx; }

.status_card { padding: 50rpx 24rpx; text-align: center; color: #fff;
  &.status_pending { background: #ff6000; }
  &.status_paid { background: #3190e8; }
  &.status_delivering { background: #ff6000; }
  &.status_done { background: #4cd964; }
  .status_icon { display: block; font-size: 70rpx; margin-bottom: 14rpx; }
  .status_text { display: block; font-size: 36rpx; font-weight: bold; margin-bottom: 10rpx; }
  .status_desc { display: block; font-size: 24rpx; opacity: .9; }
}

.section_card { background: #fff; padding: 24rpx; margin-bottom: 20rpx;
  .section_title { display: block; font-size: 30rpx; color: #333; font-weight: bold; margin-bottom: 18rpx; }
}

.info_row { @include fj; align-items: flex-start; padding: 10rpx 0;
  .label { font-size: 24rpx; color: #999; width: 140rpx; min-width: 140rpx; }
  .value { font-size: 24rpx; color: #666; flex: 1; text-align: right; }
}

.food_row { @include fj; align-items: center; padding: 12rpx 0; border-bottom: 1rpx solid #f8f8f8;
  .food_name { font-size: 26rpx; color: #333; flex: 1; }
  .food_qty { font-size: 24rpx; color: #999; margin: 0 24rpx; }
  .food_price { font-size: 26rpx; color: #333; }
}
.summary_row { @include fj; padding: 8rpx 0;
  .sum_label { font-size: 24rpx; color: #999; }
  .sum_val { font-size: 24rpx; color: #666; }
}
.total_row { @include fj; align-items: center; border-top: 1rpx solid #f1f1f1; padding-top: 14rpx; margin-top: 10rpx;
  .total_label { font-size: 28rpx; color: #333; }
  .total_val { font-size: 34rpx; color: #ff6000; font-weight: bold; }
}

.bottom_actions { position: fixed; bottom: 0; left: 0; right: 0; display: flex; background: #fff; padding: 20rpx 24rpx; padding-bottom: calc(20rpx + constant(safe-area-inset-bottom)); padding-bottom: calc(20rpx + env(safe-area-inset-bottom)); gap: 20rpx; box-shadow: 0 -2rpx 10rpx rgba(0,0,0,.05);
  .action_btn { flex: 1; text-align: center; padding: 22rpx; border-radius: 10rpx; border: 1rpx solid #ddd;
    .action_text { font-size: 28rpx; color: #666; }
    &.primary { background: $blue; border-color: $blue;
      .action_text_primary { font-size: 28rpx; color: #fff; }
    }
  }
}
</style>

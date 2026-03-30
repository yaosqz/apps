<template>
  <view class="payment_page">
    <view class="order_amount_card">
      <text class="amount_label">订单金额</text>
      <text class="amount_value">¥{{orderAmount.toFixed(2)}}</text>
    </view>

    <view class="section">
      <text class="section_title">选择支付方式</text>
      <view class="pay_option" v-for="(opt, idx) in payMethods" :key="idx"
            :class="{'active': selectedMethod === idx}" @tap="selectedMethod = idx">
        <image :src="opt.icon" class="pay_icon_img" mode="aspectFit"></image>
        <text class="pay_name">{{opt.name}}</text>
        <text class="pay_check" v-if="selectedMethod === idx">✓</text>
      </view>
    </view>

    <view class="pay_btn" @tap="handlePay">
      <text class="pay_btn_text">确认支付 ¥{{orderAmount.toFixed(2)}}</text>
    </view>

    <!-- 支付成功弹窗 -->
    <view class="success_mask" v-if="showSuccess" @tap="goOrderList">
      <view class="success_modal" @tap.stop="">
        <text class="success_icon">✓</text>
        <text class="success_title">支付成功</text>
        <text class="success_desc">订单将尽快送达</text>
        <view class="success_btn" @tap="goOrderDetail">
          <text class="btn_text">查看订单</text>
        </view>
        <view class="success_btn_outline" @tap="goHome">
          <text class="btn_text_outline">返回首页</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import { updateOrderStatus, getOrderDetail } from '@/service/getData'
import { notifyOrderComplete } from '@/config/orderHook'
import { CLEAR_CART } from '@/store/mutation-types'

export default {
  data() {
    return {
      orderId: '',
      orderAmount: 0,
      selectedMethod: 0,
      showSuccess: false,
      payMethods: [
        { icon: '/static/pay/card.png', name: '在线支付' },
        { icon: '/static/pay/wechat.png', name: '微信支付' },
        { icon: '/static/pay/alipay.png', name: '支付宝' },
      ]
    }
  },
  computed: {
    ...mapState(['shopid', 'orderData']),
  },
  onLoad(options) {
    this.orderId = options.orderId || ''
    if (this.orderData && this.orderData.total_price) {
      this.orderAmount = this.orderData.total_price
    } else {
      this.orderAmount = parseFloat(options.amount) || 0
    }
  },
  methods: {
    ...mapMutations([CLEAR_CART]),
    handlePay() {
      uni.showLoading({ title: '支付中...' })
      const methodName = this.payMethods[this.selectedMethod].name
      setTimeout(async () => {
        uni.hideLoading()
        // 更新订单状态为已支付
        if (this.orderId) {
          await updateOrderStatus(this.orderId, 'paid', methodName)
          // 执行外部通知 Hook
          const orderDetail = await getOrderDetail(this.orderId)
          if (orderDetail) {
            notifyOrderComplete({
              orderId: orderDetail.id,
              totalPrice: orderDetail.total_price,
              foods: orderDetail.foods,
              address: orderDetail.address,
              shopName: orderDetail.shop_name,
              shopId: orderDetail.shop_id,
              remark: orderDetail.remark,
              contactName: orderDetail.contact_name,
              phone: orderDetail.phone,
              paymentMethod: methodName,
              timestamp: orderDetail.timestamp,
              createdAt: orderDetail.created_at,
              status: orderDetail.status,
              deliveryFee: orderDetail.delivery_fee,
              packingFee: orderDetail.packing_fee,
              invoice: orderDetail.invoice,
              addressId: orderDetail.address_id,
            })
          }
        }
        this[CLEAR_CART](this.shopid)
        this.showSuccess = true
      }, 1500)
    },
    goOrderDetail() {
      this.showSuccess = false
      uni.navigateTo({ url: `/pages/orderDetail/orderDetail?orderId=${this.orderId}` })
    },
    goOrderList() {
      this.showSuccess = false
      uni.switchTab({ url: '/pages/order/order' })
    },
    goHome() {
      this.showSuccess = false
      uni.switchTab({ url: '/pages/msite/msite' })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.payment_page { background: #f5f5f5; min-height: 100vh; }

.order_amount_card { background: #fff; padding: 40rpx 24rpx; text-align: center; margin-bottom: 20rpx;
  .amount_label { display: block; font-size: 26rpx; color: #999; margin-bottom: 14rpx; }
  .amount_value { display: block; font-size: 60rpx; color: #333; font-weight: bold; }
}

.section { background: #fff; padding: 24rpx; margin-bottom: 20rpx;
  .section_title { display: block; font-size: 30rpx; color: #333; font-weight: bold; margin-bottom: 18rpx; }
}

.pay_option { display: flex; align-items: center; padding: 24rpx 0; border-bottom: 1rpx solid #f1f1f1;
  .pay_icon_img { width: 56rpx; height: 56rpx; margin-right: 20rpx; }
  .pay_name { flex: 1; font-size: 30rpx; color: #333; }
  .pay_check { font-size: 36rpx; color: $blue; }
  &.active { background: #fafbff; }
}

.pay_btn { margin: 40rpx 24rpx; background: #4cd964; text-align: center; padding: 26rpx; border-radius: 10rpx;
  .pay_btn_text { font-size: 34rpx; color: #fff; font-weight: bold; }
}

/* 支付成功弹窗 */
.success_mask { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,.5); z-index: 200; display: flex; align-items: center; justify-content: center; }
.success_modal { background: #fff; width: 520rpx; border-radius: 20rpx; padding: 50rpx 40rpx; text-align: center;
  .success_icon { display: flex; align-items: center; justify-content: center; width: 100rpx; height: 100rpx; background: #4cd964; color: #fff; font-size: 50rpx; border-radius: 50%; margin: 0 auto 24rpx; }
  .success_title { display: block; font-size: 36rpx; color: #333; font-weight: bold; margin-bottom: 14rpx; }
  .success_desc { display: block; font-size: 26rpx; color: #999; margin-bottom: 40rpx; }
}
.success_btn { background: $blue; padding: 22rpx; border-radius: 10rpx; margin-bottom: 14rpx;
  .btn_text { font-size: 30rpx; color: #fff; }
}
.success_btn_outline { border: 1rpx solid #ddd; padding: 22rpx; border-radius: 10rpx;
  .btn_text_outline { font-size: 30rpx; color: #666; }
}
</style>

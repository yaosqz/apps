<template>
  <view class="confirm_order_page">
    <!-- 收货地址 -->
    <view class="section_card" @tap="goChooseAddress">
      <view class="address_section" v-if="chosenAddress">
        <view class="address_info">
          <view class="address_top">
            <text class="address_name">{{chosenAddress.name}}</text>
            <text class="address_phone">{{chosenAddress.phone}}</text>
            <text class="address_tag" v-if="chosenAddress.tag">{{chosenAddress.tag}}</text>
          </view>
          <text class="address_detail">{{chosenAddress.address}}</text>
        </view>
        <text class="arrow">›</text>
      </view>
      <view class="no_address" v-else>
        <text class="no_address_text">请选择收货地址</text>
        <text class="arrow">›</text>
      </view>
    </view>

    <!-- 送达时间 -->
    <view class="section_card">
      <view class="delivery_time">
        <text class="label">送达时间</text>
        <text class="value">尽快送达 (约{{deliveryTime}}分钟)</text>
      </view>
    </view>

    <!-- 商品列表 -->
    <view class="section_card">
      <view class="section_title" v-if="shopDetail">
        <image :src="shopDetail.image_path" class="shop_tiny_logo" mode="aspectFill"></image>
        <text>{{shopDetail.name}}</text>
      </view>
      <view class="food_list">
        <view class="food_row" v-for="item in cartFoodList" :key="item.food_id">
          <text class="food_name ellipsis">{{item.name}}</text>
          <text class="food_qty">x{{item.num}}</text>
          <text class="food_total">¥{{(item.price * item.num).toFixed(2)}}</text>
        </view>
        <view class="food_row packing_row">
          <text class="food_name">餐盒费</text>
          <text class="food_total">¥{{packingFee.toFixed(2)}}</text>
        </view>
        <view class="food_row delivery_row">
          <text class="food_name">配送费</text>
          <text class="food_total">¥{{deliveryFee.toFixed(2)}}</text>
        </view>
      </view>
    </view>

    <!-- 备注 & 发票 -->
    <view class="section_card">
      <view class="option_row" @tap="goRemark">
        <text class="label">订单备注</text>
        <text class="value">{{remarkText || '口味、偏好等'}}</text>
        <text class="arrow">›</text>
      </view>
      <view class="option_row" @tap="goInvoice">
        <text class="label">发票信息</text>
        <text class="value">{{invoiceText || '不开发票'}}</text>
        <text class="arrow">›</text>
      </view>
    </view>

    <!-- 支付方式 -->
    <view class="section_card">
      <view class="option_row">
        <text class="label">支付方式</text>
        <text class="value payment_method">在线支付</text>
      </view>
    </view>

    <!-- 底部结算 -->
    <view class="bottom_bar">
      <view class="total_info">
        <text class="total_label">待支付 </text>
        <text class="total_amount">¥{{totalAmount.toFixed(2)}}</text>
      </view>
      <view class="submit_btn" @tap="handleSubmit">
        <text class="submit_btn_text">提交订单</text>
      </view>
    </view>

    <alert-tip v-if="showAlert" :alert-text="alertText" @closeTip="showAlert = false"></alert-tip>
  </view>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import { checkout, placeOrders } from '@/service/getData'
import { SAVE_ORDER } from '@/store/mutation-types'

export default {
  data() {
    return {
      showAlert: false,
      alertText: '',
    }
  },
  computed: {
    ...mapState(['cartList', 'shopid', 'shopDetail', 'choosedAddress']),
    shopCart() {
      return this.cartList[this.shopid] || {}
    },
    cartFoodList() {
      const list = []
      const shop = this.shopCart
      for (let catId in shop) {
        if (!shop[catId]) continue
        for (let itemId in shop[catId]) {
          if (!shop[catId][itemId]) continue
          for (let foodId in shop[catId][itemId]) {
            const food = shop[catId][itemId][foodId]
            if (food && food.num > 0) {
              list.push({ ...food, category_id: catId, item_id: itemId, food_id: foodId })
            }
          }
        }
      }
      return list
    },
    foodTotalPrice() {
      return this.cartFoodList.reduce((sum, f) => sum + f.price * f.num, 0)
    },
    packingFee() {
      return this.cartFoodList.reduce((sum, f) => sum + (f.packing_fee || 0) * f.num, 0)
    },
    deliveryFee() {
      return this.shopDetail ? (this.shopDetail.float_delivery_fee || 3) : 3
    },
    deliveryTime() {
      if (this.shopDetail && this.shopDetail.order_lead_time) {
        return parseInt(this.shopDetail.order_lead_time) || 35
      }
      return 35
    },
    totalAmount() {
      return this.foodTotalPrice + this.packingFee + this.deliveryFee
    },
    chosenAddress() {
      return this.choosedAddress
    },
    remarkText() {
      return this.$store.state.remarkText || ''
    },
    invoiceText() {
      return this.$store.state.invoiceText || ''
    },
  },
  methods: {
    ...mapMutations([SAVE_ORDER]),
    goChooseAddress() {
      uni.navigateTo({ url: '/pages/chooseAddress/chooseAddress' })
    },
    goRemark() {
      uni.navigateTo({ url: '/pages/remark/remark' })
    },
    goInvoice() {
      uni.navigateTo({ url: '/pages/invoice/invoice' })
    },
    async handleSubmit() {
      if (!this.chosenAddress) {
        this.alertText = '请先选择收货地址'
        this.showAlert = true
        return
      }
      if (this.cartFoodList.length === 0) {
        this.alertText = '购物车为空，请先选购商品'
        this.showAlert = true
        return
      }

      const cartId = await checkout(this.shopid)
      const orderData = await placeOrders({
        cart_id: cartId,
        address_id: this.chosenAddress.id,
        shop_id: this.shopid,
        shop_name: this.shopDetail ? this.shopDetail.name : '',
        foods: this.cartFoodList.map(f => ({
          name: f.name, price: f.price, num: f.num, food_id: f.food_id,
        })),
        total_price: this.totalAmount,
        delivery_fee: this.deliveryFee,
        packing_fee: this.packingFee,
        remark: this.remarkText || '',
        invoice: this.invoiceText || '',
        address: this.chosenAddress.address,
        phone: this.chosenAddress.phone,
        contact_name: this.chosenAddress.name,
      })

      this[SAVE_ORDER](orderData)
      uni.navigateTo({ url: `/pages/payment/payment?orderId=${orderData.id}` })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.confirm_order_page { background: #f5f5f5; min-height: 100vh; padding-bottom: 120rpx; }

.section_card { background: #fff; margin-bottom: 20rpx; padding: 20rpx 24rpx; }
.address_section { display: flex; align-items: center;
  .address_info { flex: 1; }
  .address_top { margin-bottom: 8rpx;
    .address_name { font-size: 30rpx; color: #333; font-weight: bold; margin-right: 14rpx; }
    .address_phone { font-size: 26rpx; color: #666; margin-right: 10rpx; }
    .address_tag { font-size: 20rpx; color: $blue; border: 1rpx solid $blue; padding: 2rpx 8rpx; border-radius: 6rpx; }
  }
  .address_detail { font-size: 24rpx; color: #999; }
}
.no_address { @include fj; align-items: center; padding: 14rpx 0;
  .no_address_text { font-size: 30rpx; color: $blue; }
}
.arrow { font-size: 40rpx; color: #ccc; }
.delivery_time { @include fj; align-items: center;
  .label { font-size: 28rpx; color: #333; }
  .value { font-size: 24rpx; color: #999; }
}
.section_title { font-size: 30rpx; color: #333; display: flex; align-items: center; margin-bottom: 14rpx;
  .shop_tiny_logo { @include wh(50rpx, 50rpx); border-radius: 6rpx; margin-right: 10rpx; }
}
.food_row { @include fj; align-items: center; padding: 12rpx 0;
  .food_name { flex: 1; font-size: 26rpx; color: #333; }
  .food_qty { font-size: 24rpx; color: #999; margin: 0 24rpx; }
  .food_total { font-size: 26rpx; color: #333; min-width: 100rpx; text-align: right; }
  &.packing_row, &.delivery_row { border-top: 1rpx solid #f8f8f8;
    .food_name { color: #999; }
  }
}
.option_row { @include fj; align-items: center; padding: 18rpx 0; border-bottom: 1rpx solid #f8f8f8;
  &:last-child { border-bottom: none; }
  .label { font-size: 28rpx; color: #333; min-width: 150rpx; }
  .value { flex: 1; text-align: right; font-size: 24rpx; color: #999; margin-right: 10rpx;
    &.payment_method { color: $blue; }
  }
}
.bottom_bar { position: fixed; bottom: 0; left: 0; right: 0; height: 100rpx; background: #3d3d3f; display: flex; align-items: center; z-index: 90; padding-bottom: constant(safe-area-inset-bottom); padding-bottom: env(safe-area-inset-bottom);
  .total_info { flex: 1; padding-left: 24rpx;
    .total_label { font-size: 24rpx; color: #999; }
    .total_amount { font-size: 38rpx; color: #fff; font-weight: bold; }
  }
  .submit_btn { width: 240rpx; height: 100%; background: #4cd964; display: flex; align-items: center; justify-content: center;
    .submit_btn_text { font-size: 32rpx; color: #fff; }
  }
}
</style>

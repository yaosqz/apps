<template>
  <view class="order_page">
    <!-- 筛选tabs -->
    <view class="order_tabs">
      <text class="tab" :class="{'active': currentTab === 'all'}" @tap="currentTab = 'all'">全部</text>
      <text class="tab" :class="{'active': currentTab === 'pending'}" @tap="currentTab = 'pending'">待支付</text>
      <text class="tab" :class="{'active': currentTab === 'paid'}" @tap="currentTab = 'paid'">已支付</text>
    </view>

    <view class="order_list" v-if="filteredOrders.length > 0">
      <view class="order_card" v-for="order in filteredOrders" :key="order.id" @tap="goDetail(order.id)">
        <view class="order_header">
          <text class="shop_name ellipsis">{{order.shop_name}}</text>
          <text class="order_status" :class="order.status">{{statusText(order.status)}}</text>
        </view>
        <view class="order_foods">
          <view class="food_row" v-for="(food, i) in order.foods.slice(0, 3)" :key="i">
            <text class="food_name ellipsis">{{food.name}}</text>
            <text class="food_qty">x{{food.num}}</text>
            <text class="food_price">¥{{(food.price * food.num).toFixed(2)}}</text>
          </view>
          <text class="more_foods" v-if="order.foods.length > 3">...共{{order.foods.length}}件商品</text>
        </view>
        <view class="order_footer">
          <text class="order_time">{{order.created_at}}</text>
          <text class="order_total">合计 ¥{{order.total_price.toFixed(2)}}</text>
        </view>
        <view class="order_actions" v-if="order.status === 'pending'">
          <view class="action_btn pay_btn" @tap.stop="goPayment(order)">
            <text class="action_btn_text">去支付</text>
          </view>
        </view>
      </view>
    </view>
    <view class="empty_orders" v-else>
      <text class="empty_icon">📋</text>
      <text class="empty_text">暂无订单</text>
    </view>
  </view>
</template>

<script>
import { getOrderList } from '@/service/getData'

export default {
  data() {
    return {
      orderList: [],
      currentTab: 'all',
    }
  },
  computed: {
    filteredOrders() {
      if (this.currentTab === 'all') return this.orderList
      return this.orderList.filter(o => o.status === this.currentTab)
    }
  },
  onShow() {
    this.loadOrders()
  },
  methods: {
    async loadOrders() {
      this.orderList = await getOrderList()
      this.orderList.sort((a, b) => b.id - a.id)
    },
    statusText(status) {
      const map = { pending: '待支付', paid: '已支付', delivered: '已完成', cancelled: '已取消' }
      return map[status] || status
    },
    goDetail(id) {
      uni.navigateTo({ url: `/pages/orderDetail/orderDetail?id=${id}` })
    },
    goPayment(order) {
      uni.navigateTo({ url: `/pages/payment/payment?orderId=${order.id}` })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.order_page {
  background: #f5f5f5;
  min-height: 100vh;
}
.order_tabs {
  display: flex;
  background: #fff;
  margin-bottom: 14rpx;
  .tab {
    flex: 1;
    text-align: center;
    padding: 20rpx 0;
    font-size: 28rpx;
    color: #666;
    &.active {
      color: $blue;
      font-weight: bold;
    }
  }
}
.order_card {
  background: #fff;
  margin: 14rpx;
  border-radius: 10rpx;
  padding: 20rpx 24rpx;
}
.order_header {
  @include fj;
  align-items: center;
  padding-bottom: 14rpx;
  border-bottom: 1rpx solid #f1f1f1;
  .shop_name {
    font-size: 30rpx;
    color: #333;
    font-weight: bold;
    flex: 1;
  }
  .order_status {
    font-size: 24rpx;
    color: #999;
    &.pending { color: #ff6000; }
    &.paid { color: $blue; }
    &.delivered { color: $green; }
  }
}
.order_foods { padding: 14rpx 0; }
.food_row {
  display: flex;
  align-items: center;
  padding: 6rpx 0;
  .food_name {
    flex: 1;
    font-size: 26rpx;
    color: #333;
  }
  .food_qty {
    font-size: 22rpx;
    color: #999;
    margin: 0 14rpx;
  }
  .food_price {
    font-size: 26rpx;
    color: #333;
    min-width: 100rpx;
    text-align: right;
  }
}
.more_foods {
  font-size: 22rpx;
  color: #999;
  margin-top: 6rpx;
}
.order_footer {
  @include fj;
  align-items: center;
  padding-top: 14rpx;
  border-top: 1rpx solid #f8f8f8;
  .order_time {
    font-size: 22rpx;
    color: #ccc;
  }
  .order_total {
    font-size: 28rpx;
    color: #ff6000;
    font-weight: bold;
  }
}
.order_actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 14rpx;
  .action_btn {
    padding: 10rpx 30rpx;
    border-radius: 24rpx;
  }
  .pay_btn { background: $blue; }
  .action_btn_text {
    font-size: 24rpx;
    color: #fff;
  }
}
.empty_orders {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 200rpx;
  .empty_icon {
    font-size: 80rpx;
    margin-bottom: 24rpx;
  }
  .empty_text {
    font-size: 30rpx;
    color: #999;
  }
}
</style>

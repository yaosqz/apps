<template>
  <view class="buy_cart_container">
    <view class="cart_reduce" v-if="showReduce" @tap.stop="removeCart">
      <text class="iconfont reduce_icon">－</text>
    </view>
    <text class="cart_num" v-if="showReduce">{{foodNum}}</text>
    <view class="cart_add" @tap.stop="addCart">
      <text class="iconfont add_icon">＋</text>
    </view>
  </view>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import { ADD_CART, REDUCE_CART } from '@/store/mutation-types'

export default {
  props: ['shopId', 'foodId', 'foodItem', 'categoryId', 'itemId'],
  computed: {
    ...mapState(['cartList']),
    foodNum() {
      const shop = this.cartList[this.shopId]
      if (!shop) return 0
      const category = shop[this.categoryId]
      if (!category) return 0
      const item = category[this.itemId]
      if (!item) return 0
      const food = item[this.foodId]
      if (!food) return 0
      return food.num || 0
    },
    showReduce() {
      return this.foodNum > 0
    }
  },
  methods: {
    ...mapMutations([ADD_CART, REDUCE_CART]),
    addCart() {
      this[ADD_CART]({
        shopid: this.shopId,
        category_id: this.categoryId,
        item_id: this.itemId,
        food_id: this.foodId,
        name: this.foodItem.name,
        price: this.foodItem.price,
        specs: this.foodItem.specs || '',
        packing_fee: this.foodItem.packing_fee || 0,
        sku_id: this.foodItem.sku_id || this.foodId,
        stock: this.foodItem.stock || 99,
      })
    },
    removeCart() {
      this[REDUCE_CART]({
        shopid: this.shopId,
        category_id: this.categoryId,
        item_id: this.itemId,
        food_id: this.foodId,
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.buy_cart_container {
  display: flex;
  align-items: center;
}
.cart_reduce, .cart_add {
  @include wh(44rpx, 44rpx);
  display: flex;
  align-items: center;
  justify-content: center;
}
.reduce_icon {
  font-size: 40rpx;
  color: $blue;
}
.add_icon {
  font-size: 40rpx;
  color: $blue;
}
.cart_num {
  font-size: 28rpx;
  color: #666;
  min-width: 40rpx;
  text-align: center;
}
</style>

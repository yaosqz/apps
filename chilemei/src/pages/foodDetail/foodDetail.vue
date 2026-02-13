<template>
  <view class="food_detail_page" v-if="food">
    <image :src="food.image_path" class="food_banner" mode="aspectFill"></image>
    <view class="food_info_card">
      <text class="food_name">{{food.name}}</text>
      <text class="food_desc" v-if="food.description">{{food.description}}</text>
      <view class="sales_row">
        <text class="sales_text">月售{{food.month_sales}}份</text>
        <text class="rating_text">好评率{{(food.rating * 20).toFixed(0)}}%</text>
      </view>
      <view class="price_row">
        <text class="food_price">¥{{food.price}}</text>
        <buy-cart
          :shop-id="shopId"
          :food-id="food.food_id"
          :food-item="food"
          :category-id="categoryId"
          :item-id="food.item_id">
        </buy-cart>
      </view>
    </view>

    <view class="tips_card" v-if="food.tips">
      <text class="tips_title">食品信息</text>
      <text class="tips_content">{{food.tips}}</text>
    </view>

    <view class="ingredients_card" v-if="food.attributes && food.attributes.length">
      <text class="tips_title">配料信息</text>
      <view class="attr_item" v-for="(attr, idx) in food.attributes" :key="idx">
        <text class="attr_name">{{attr.key || attr.name}}</text>
        <text class="attr_value">{{attr.value}}</text>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState } from 'vuex'

export default {
  data() {
    return {
      food: null,
      shopId: '',
      categoryId: '',
    }
  },
  computed: {
    ...mapState(['shopid']),
  },
  onLoad(options) {
    this.shopId = options.shopId || this.shopid
    this.categoryId = options.categoryId || ''
    const foodData = options.foodData
    if (foodData) {
      try {
        this.food = JSON.parse(decodeURIComponent(foodData))
      } catch (e) {
        this.food = null
      }
    }
    if (!this.food) {
      this.food = {
        name: '食品详情',
        description: '暂无信息',
        price: 0,
        month_sales: 0,
        rating: 5,
        food_id: 0,
        item_id: 0,
      }
    }
    uni.setNavigationBarTitle({ title: this.food.name || '食品详情' })
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.food_detail_page { background: #f5f5f5; min-height: 100vh; }
.food_banner { width: 100%; height: 380rpx; }
.food_info_card { background: #fff; padding: 24rpx; margin-bottom: 20rpx;
  .food_name { display: block; font-size: 36rpx; color: #333; font-weight: bold; margin-bottom: 10rpx; }
  .food_desc { display: block; font-size: 24rpx; color: #999; margin-bottom: 14rpx; line-height: 38rpx; }
}
.sales_row { margin-bottom: 20rpx;
  .sales_text, .rating_text { font-size: 22rpx; color: #999; margin-right: 24rpx; }
}
.price_row { @include fj; align-items: center;
  .food_price { font-size: 38rpx; color: #ff6000; font-weight: bold; }
}

.tips_card, .ingredients_card { background: #fff; padding: 24rpx; margin-bottom: 20rpx;
  .tips_title { display: block; font-size: 28rpx; color: #333; font-weight: bold; margin-bottom: 14rpx; }
  .tips_content { display: block; font-size: 24rpx; color: #666; line-height: 40rpx; }
}
.attr_item { @include fj; padding: 10rpx 0; border-bottom: 1rpx solid #f8f8f8;
  .attr_name { font-size: 24rpx; color: #999; }
  .attr_value { font-size: 24rpx; color: #666; }
}
</style>

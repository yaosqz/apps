<template>
  <view class="shoplist_container">
    <view v-if="shopListArr.length">
      <view class="shop_li" v-for="item in shopListArr" :key="item.id" @tap="goShop(item.id)">
        <image :src="item.image_path" class="shop_img" mode="aspectFill"></image>
        <view class="shop_right">
          <view class="shop_detail_header">
            <text :class="item.is_premium ? 'premium' : ''" class="shop_title ellipsis">{{item.name}}</text>
            <view class="shop_detail_ul">
              <text v-for="(sup, idx) in item.supports" :key="idx" class="supports">{{sup.icon_name}}</text>
            </view>
          </view>
          <view class="rating_order_num">
            <view class="rating_order_num_left">
              <view class="rating_section">
                <rating-star :rating="item.rating"></rating-star>
                <text class="rating_num">{{item.rating}}</text>
              </view>
              <text class="order_section">月售{{item.recent_order_num}}单</text>
            </view>
            <view class="rating_order_num_right">
              <text class="delivery_style delivery_left" v-if="item.delivery_mode">{{item.delivery_mode.text}}</text>
              <text class="delivery_style delivery_right" v-if="zhunshi(item.supports)">准时达</text>
            </view>
          </view>
          <view class="fee_distance">
            <text class="fee">¥{{item.float_minimum_order_amount}}起送 | {{item.piecewise_agent_fee.tips}}</text>
            <text class="distance_time">{{item.distance}} | <text class="order_time">{{item.order_lead_time}}</text></text>
          </view>
        </view>
      </view>
    </view>
    <view v-else class="placeholder_list">
      <view class="list_back_li" v-for="item in 6" :key="item">
        <view class="placeholder_block"></view>
      </view>
    </view>
    <text v-if="touchend" class="empty_data">没有更多了</text>
    <loading v-if="showLoading"></loading>
  </view>
</template>

<script>
import { mapState } from 'vuex'
import { shopList } from '@/service/getData'

export default {
  data() {
    return {
      offset: 0,
      shopListArr: [],
      preventRepeatReuqest: false,
      showLoading: true,
      touchend: false,
    }
  },
  mounted() {
    this.initData()
  },
  props: ['restaurantCategoryId', 'restaurantCategoryIds', 'sortByType', 'deliveryMode', 'supportIds', 'confirmSelect', 'geohash'],
  computed: {
    ...mapState(['latitude', 'longitude']),
  },
  methods: {
    async initData() {
      let resResponse = await shopList(this.latitude, this.longitude, this.offset, this.restaurantCategoryId)
      let res = resResponse.records
      this.shopListArr = [...res]
      if (res.length < 20) {
        this.touchend = true
      }
      this.showLoading = false
    },
    async loadMore() {
      if (this.touchend || this.preventRepeatReuqest) return
      this.showLoading = true
      this.preventRepeatReuqest = true
      this.offset += 20
      let resResponse = await shopList(this.latitude, this.longitude, this.offset, this.restaurantCategoryId)
      let res = resResponse.records
      this.showLoading = false
      this.shopListArr = [...this.shopListArr, ...res]
      if (res.length < 20) {
        this.touchend = true
        return
      }
      this.preventRepeatReuqest = false
    },
    goShop(id) {
      uni.navigateTo({
        url: `/pages/shop/shop?id=${id}`
      })
    },
    zhunshi(supports) {
      if ((supports instanceof Array) && supports.length) {
        return supports.some(item => item.icon_name === '准')
      }
      return false
    },
  },
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.shoplist_container {
  background-color: #fff;
  margin-bottom: 20rpx;
}
.shop_li {
  display: flex;
  border-bottom: 1rpx solid #f1f1f1;
  padding: 24rpx 20rpx;
}
.shop_img {
  @include wh(128rpx, 128rpx);
  margin-right: 20rpx;
  border-radius: 8rpx;
}
.placeholder_list { padding: 0 20rpx; }
.list_back_li {
  height: 150rpx;
  margin-bottom: 10rpx;
  .placeholder_block {
    @include wh(100%, 100%);
    background: #f0f0f0;
    border-radius: 8rpx;
  }
}
.shop_right {
  flex: 1;
  overflow: hidden;
  .shop_detail_header {
    @include fj;
    align-items: center;
    .shop_title {
      width: 400rpx;
      color: #333;
      font-size: 30rpx;
      font-weight: 700;
    }
    .premium {
      &::before {
        content: '品牌';
        display: inline;
        font-size: 20rpx;
        color: #333;
        background-color: #ffd930;
        padding: 0 4rpx;
        border-radius: 4rpx;
        margin-right: 6rpx;
      }
    }
    .shop_detail_ul {
      display: flex;
      .supports {
        font-size: 20rpx;
        color: #999;
        border: 1rpx solid #f1f1f1;
        padding: 0 4rpx;
        border-radius: 4rpx;
        margin-left: 4rpx;
      }
    }
  }
  .rating_order_num {
    @include fj(space-between);
    align-items: center;
    margin-top: 16rpx;
    .rating_order_num_left {
      display: flex;
      align-items: center;
      .rating_section {
        display: flex;
        align-items: center;
        .rating_num {
          font-size: 20rpx;
          color: #ff6000;
          margin: 0 8rpx;
        }
      }
      .order_section {
        font-size: 20rpx;
        color: #666;
      }
    }
    .rating_order_num_right {
      display: flex;
      align-items: center;
      .delivery_style {
        font-size: 18rpx;
        padding: 2rpx 6rpx;
        border-radius: 4rpx;
        margin-left: 4rpx;
      }
      .delivery_left {
        color: #fff;
        background-color: $blue;
      }
      .delivery_right {
        color: $blue;
        border: 1rpx solid $blue;
      }
    }
  }
  .fee_distance {
    margin-top: 16rpx;
    @include fj;
    .fee {
      font-size: 22rpx;
      color: #666;
    }
    .distance_time {
      font-size: 22rpx;
      color: #999;
      .order_time {
        color: $blue;
      }
    }
  }
}
.empty_data {
  text-align: center;
  font-size: 26rpx;
  color: #999;
  padding: 24rpx 0;
  display: block;
}
</style>

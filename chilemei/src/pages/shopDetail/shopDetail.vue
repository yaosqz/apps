<template>
  <view class="shop_detail_page" v-if="shopDetailData">
    <view class="detail_card">
      <image :src="shopDetailData.image_path" class="shop_banner" mode="aspectFill"></image>
      <view class="detail_info">
        <text class="shop_name">{{shopDetailData.name}}</text>
        <view class="rating_row">
          <rating-star :rating="shopDetailData.rating"></rating-star>
          <text class="rating_val">{{shopDetailData.rating}}</text>
          <text class="order_count">月售{{shopDetailData.recent_order_num}}单</text>
        </view>

        <view class="info_row" v-if="shopDetailData.delivery_mode">
          <text class="tag_label">{{shopDetailData.delivery_mode.text}}</text>
          <text class="info_text">{{shopDetailData.piecewise_agent_fee.tips}}</text>
        </view>

        <view class="info_row">
          <text class="info_label">公告</text>
          <text class="info_text">{{shopDetailData.promotion_info || '暂无公告'}}</text>
        </view>

        <view class="info_row">
          <text class="info_label">营业时间</text>
          <text class="info_text" v-for="(t, i) in (shopDetailData.opening_hours || [])" :key="i">{{t}}</text>
        </view>

        <view class="info_row">
          <text class="info_label">配送费</text>
          <text class="info_text">¥{{shopDetailData.float_delivery_fee || 0}}</text>
        </view>

        <view class="info_row">
          <text class="info_label">起送价</text>
          <text class="info_text">¥{{shopDetailData.float_minimum_order_amount || 0}}</text>
        </view>

        <view class="info_row">
          <text class="info_label">地址</text>
          <text class="info_text">{{shopDetailData.address || '未知'}}</text>
        </view>

        <view class="info_row">
          <text class="info_label">电话</text>
          <text class="info_text phone_text" @tap="callPhone">{{shopDetailData.phone || '暂无'}}</text>
        </view>
      </view>
    </view>

    <!-- 活动 -->
    <view class="activities_card" v-if="shopDetailData.activities && shopDetailData.activities.length">
      <text class="section_head">优惠活动</text>
      <view class="act_item" v-for="act in shopDetailData.activities" :key="act.id">
        <text class="act_icon" :style="{backgroundColor: '#' + act.icon_color}">{{act.icon_name}}</text>
        <text class="act_desc">{{act.description}}</text>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState } from 'vuex'
import { shopDetails } from '@/service/getData'

export default {
  data() {
    return {
      shopDetailData: null,
    }
  },
  computed: {
    ...mapState(['shopDetail']),
  },
  async onLoad(options) {
    const id = options.id || this.$store.state.shopid
    if (this.shopDetail && this.shopDetail.id == id) {
      this.shopDetailData = this.shopDetail
    } else {
      const detail = await shopDetails(id)
      this.shopDetailData = detail
    }
    uni.setNavigationBarTitle({ title: this.shopDetailData.name || '商家详情' })
  },
  methods: {
    callPhone() {
      if (this.shopDetailData.phone) {
        uni.makePhoneCall({ phoneNumber: this.shopDetailData.phone })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.shop_detail_page { background: #f5f5f5; min-height: 100vh; }

.detail_card { background: #fff; margin-bottom: 20rpx; }
.shop_banner { width: 100%; height: 300rpx; }
.detail_info { padding: 24rpx;
  .shop_name { display: block; font-size: 36rpx; color: #333; font-weight: bold; margin-bottom: 14rpx; }
}
.rating_row { display: flex; align-items: center; margin-bottom: 20rpx;
  .rating_val { font-size: 24rpx; color: #ff6000; margin: 0 10rpx; }
  .order_count { font-size: 22rpx; color: #999; }
}
.info_row { display: flex; align-items: flex-start; margin-bottom: 18rpx;
  .info_label { font-size: 24rpx; color: #999; width: 130rpx; min-width: 130rpx; }
  .info_text { font-size: 24rpx; color: #666; flex: 1; }
  .tag_label { font-size: 20rpx; color: #fff; background: $blue; padding: 2rpx 10rpx; border-radius: 6rpx; margin-right: 10rpx; }
  .phone_text { color: $blue; }
}

.activities_card { background: #fff; padding: 24rpx; }
.section_head { display: block; font-size: 30rpx; color: #333; font-weight: bold; margin-bottom: 18rpx; }
.act_item { display: flex; align-items: center; margin-bottom: 14rpx;
  .act_icon { font-size: 20rpx; color: #fff; padding: 2rpx 8rpx; border-radius: 4rpx; margin-right: 10rpx; }
  .act_desc { font-size: 24rpx; color: #666; }
}
</style>

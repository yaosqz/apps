<template>
  <view class="msite_page">
    <!-- 食品分类 -->
    <view class="msite_nav">
      <swiper class="swiper_container" v-if="foodTypes.length" :current="currentPage" @change="swiperChange">
        <swiper-item v-for="(page, pageIndex) in foodPages" :key="pageIndex">
          <view class="swiper_page">
            <view class="food_type_item" v-for="item in page" :key="item.id">
              <text class="food_icon">{{item.icon}}</text>
              <text class="food_name">{{item.name}}</text>
            </view>
          </view>
        </swiper-item>
      </swiper>
      <view class="swiper_dots">
        <view v-for="(page, i) in foodPages" :key="i" class="dot" :class="{'active': currentPage === i}" @tap="currentPage = i"></view>
      </view>
    </view>

    <!-- 附近商家标题 -->
    <view class="shop_list_title">
      <text class="title_icon">📍</text>
      <text class="title_text">附近商家</text>
    </view>

    <!-- 商铺列表 -->
    <shop-list :geohash="geohash"></shop-list>
  </view>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import { cityGuess, msiteFoodTypes } from '@/service/getData'
import { RECORD_ADDRESS, SAVE_GEOHASH, INIT_BUYCART } from '@/store/mutation-types'

export default {
  data() {
    return {
      msiteTitle: '正在定位...',
      foodTypes: [],
      geohash: '',
      currentPage: 0,
    }
  },
  computed: {
    ...mapState(['latitude', 'longitude']),
    foodPages() {
      const pages = []
      for (let i = 0; i < this.foodTypes.length; i += 8) {
        pages.push(this.foodTypes.slice(i, i + 8))
      }
      return pages
    },
  },
  async onLoad() {
    this[INIT_BUYCART]()
    const cityInfo = await cityGuess()
    this.msiteTitle = cityInfo.name
    uni.setNavigationBarTitle({ title: cityInfo.name + ' - 外卖' })
    this.geohash = cityInfo.latitude + ',' + cityInfo.longitude
    this[RECORD_ADDRESS]({ latitude: cityInfo.latitude, longitude: cityInfo.longitude })
    this[SAVE_GEOHASH](this.geohash)
    const types = await msiteFoodTypes(this.geohash)
    this.foodTypes = types
  },
  methods: {
    ...mapMutations([RECORD_ADDRESS, SAVE_GEOHASH, INIT_BUYCART]),
    swiperChange(e) {
      this.currentPage = e.detail.current
    },
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.msite_page {
  min-height: 100vh;
  background: #f5f5f5;
}
.msite_nav {
  background: #fff;
  padding: 14rpx;
  margin-bottom: 20rpx;
}
.swiper_container {
  height: 300rpx;
}
.swiper_page {
  display: flex;
  flex-wrap: wrap;
  padding: 10rpx 0;
}
.food_type_item {
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 14rpx 0;
  .food_icon {
    font-size: 50rpx;
    margin-bottom: 8rpx;
  }
  .food_name {
    font-size: 24rpx;
    color: #666;
    text-align: center;
  }
}
.swiper_dots {
  display: flex;
  justify-content: center;
  padding: 10rpx 0;
  .dot {
    @include wh(14rpx, 14rpx);
    border-radius: 50%;
    background: #ddd;
    margin: 0 6rpx;
    &.active { background: $blue; }
  }
}
.shop_list_title {
  display: flex;
  align-items: center;
  padding: 24rpx 20rpx 14rpx;
  background: #fff;
  border-bottom: 1rpx solid #f1f1f1;
  .title_icon {
    font-size: 30rpx;
    margin-right: 10rpx;
  }
  .title_text {
    font-size: 28rpx;
    color: #999;
  }
}
</style>

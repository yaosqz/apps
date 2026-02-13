<template>
  <view class="search_page">
    <!-- 搜索框 -->
    <view class="search_bar">
      <input class="search_input" v-model="keyword" placeholder="搜索商家或商品"
             confirm-type="search" @confirm="doSearch" />
      <view class="search_btn" @tap="doSearch">
        <text class="search_btn_text">搜索</text>
      </view>
    </view>

    <!-- 热门搜索 -->
    <view class="hot_section" v-if="!hasSearched">
      <text class="section_title">热门搜索</text>
      <view class="hot_tags">
        <text class="hot_tag" v-for="(tag, i) in hotKeywords" :key="i"
              @tap="keyword = tag; doSearch()">{{tag}}</text>
      </view>
    </view>

    <!-- 搜索历史 -->
    <view class="history_section" v-if="!hasSearched && searchHistory.length > 0">
      <view class="section_header">
        <text class="section_title">搜索历史</text>
        <text class="clear_btn" @tap="clearHistory">清空</text>
      </view>
      <view class="history_list">
        <text class="history_item" v-for="(h, i) in searchHistory" :key="i"
              @tap="keyword = h; doSearch()">{{h}}</text>
      </view>
    </view>

    <!-- 搜索结果 -->
    <view class="result_section" v-if="hasSearched">
      <!-- Tab 切换 -->
      <view class="result_tabs">
        <view class="result_tab" :class="{ active: activeTab === 'shop' }" @tap="activeTab = 'shop'">
          <text>商家({{shopResults.length}})</text>
        </view>
        <view class="result_tab" :class="{ active: activeTab === 'goods' }" @tap="activeTab = 'goods'">
          <text>商品({{goodsResults.length}})</text>
        </view>
      </view>

      <!-- 商家结果 -->
      <view v-if="activeTab === 'shop'">
        <view v-if="shopResults.length > 0">
          <view class="result_item" v-for="shop in shopResults" :key="shop.id" @tap="goShop(shop.id)">
            <image :src="shop.image_path" class="result_img" mode="aspectFill"></image>
            <view class="result_info">
              <text class="result_name">{{shop.name}}</text>
              <view class="result_detail">
                <rating-star :rating="shop.rating"></rating-star>
                <text class="result_rating">{{shop.rating}}</text>
                <text>月售{{shop.recent_order_num}}单</text>
              </view>
              <view class="result_fee">
                <text>¥{{shop.float_minimum_order_amount}}起送</text>
                <text class="sep"> | </text>
                <text>配送费¥{{shop.float_delivery_fee}}</text>
              </view>
            </view>
          </view>
        </view>
        <view class="no_result" v-else>
          <text>没有找到相关商家</text>
        </view>
      </view>

      <!-- 商品结果 -->
      <view v-if="activeTab === 'goods'">
        <view v-if="goodsResults.length > 0">
          <view class="goods_result_item" v-for="food in goodsResults" :key="food.item_id" @tap="goFood(food)">
            <image :src="food.image_path" class="goods_img" mode="aspectFill"></image>
            <view class="goods_info">
              <text class="goods_name">{{food.name}}</text>
              <text class="goods_desc" v-if="food.description">{{food.description}}</text>
              <view class="goods_meta">
                <text class="goods_price">¥{{food.price}}</text>
                <text class="goods_sales">月售{{food.month_sales}}份</text>
              </view>
              <view class="goods_shop_row">
                <text class="goods_shop_name">{{food.shop_name}}</text>
              </view>
            </view>
          </view>
        </view>
        <view class="no_result" v-else>
          <text>没有找到相关商品</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { searchRestaurant, searchGoods } from '@/service/getData'

export default {
  data() {
    return {
      keyword: '',
      shopResults: [],
      goodsResults: [],
      hasSearched: false,
      activeTab: 'goods',
      hotKeywords: ['中餐', '寿司', '汉堡', '奶茶', '麻辣烫', '面食'],
      searchHistory: [],
    }
  },
  onShow() {
    const history = uni.getStorageSync('demo_search_history')
    if (history) {
      this.searchHistory = JSON.parse(history)
    }
  },
  methods: {
    async doSearch() {
      const kw = this.keyword.trim()
      if (!kw) return
      const [shops, goods] = await Promise.all([
        searchRestaurant(kw),
        searchGoods(kw)
      ])
      this.shopResults = shops
      this.goodsResults = goods
      // 默认展示有结果的 tab，优先商品
      this.activeTab = goods.length > 0 ? 'goods' : 'shop'
      this.hasSearched = true
      const idx = this.searchHistory.indexOf(kw)
      if (idx >= 0) this.searchHistory.splice(idx, 1)
      this.searchHistory.unshift(kw)
      if (this.searchHistory.length > 10) this.searchHistory.pop()
      uni.setStorageSync('demo_search_history', JSON.stringify(this.searchHistory))
    },
    clearHistory() {
      this.searchHistory = []
      uni.removeStorageSync('demo_search_history')
    },
    goShop(id) {
      uni.navigateTo({ url: `/pages/shop/shop?id=${id}` })
    },
    goFood(food) {
      const foodData = encodeURIComponent(JSON.stringify(food))
      uni.navigateTo({
        url: `/pages/foodDetail/foodDetail?shopId=${food.shop_id}&categoryId=${food.category_id}&foodData=${foodData}`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.search_page {
  padding: 14rpx 20rpx;
  padding-bottom: 40rpx;
  background: #f5f5f5;
  min-height: 100vh;
}
.search_bar {
  display: flex;
  margin-bottom: 24rpx;
  .search_input {
    flex: 1;
    border: 1rpx solid #ddd;
    border-radius: 10rpx 0 0 10rpx;
    padding: 14rpx 20rpx;
    font-size: 28rpx;
    background: #fff;
  }
  .search_btn {
    background: $blue;
    padding: 14rpx 30rpx;
    border-radius: 0 10rpx 10rpx 0;
    display: flex;
    align-items: center;
  }
  .search_btn_text {
    font-size: 28rpx;
    color: #fff;
  }
}
.section_title {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 14rpx;
}
.hot_tags {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 24rpx;
}
.hot_tag {
  font-size: 24rpx;
  color: #666;
  padding: 10rpx 24rpx;
  background: #fff;
  border-radius: 24rpx;
  border: 1rpx solid #eee;
  margin: 0 14rpx 14rpx 0;
}
.section_header {
  @include fj;
  align-items: center;
  margin-bottom: 14rpx;
  .clear_btn {
    font-size: 22rpx;
    color: #999;
  }
}
.history_list {
  display: flex;
  flex-wrap: wrap;
}
.history_item {
  font-size: 24rpx;
  color: #666;
  padding: 8rpx 20rpx;
  background: #fff;
  border-radius: 14rpx;
  margin: 0 10rpx 10rpx 0;
}
.result_tabs {
  display: flex;
  margin-bottom: 20rpx;
  background: #fff;
  border-radius: 8rpx;
  overflow: hidden;
  .result_tab {
    flex: 1;
    text-align: center;
    padding: 16rpx 0;
    font-size: 28rpx;
    color: #666;
    position: relative;
    &.active {
      color: $blue;
      font-weight: bold;
      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 30%;
        width: 40%;
        height: 4rpx;
        background: $blue;
        border-radius: 2rpx;
      }
    }
  }
}
.result_item {
  display: flex;
  background: #fff;
  padding: 20rpx;
  border-radius: 8rpx;
  margin-bottom: 14rpx;
  .result_img {
    @include wh(120rpx, 120rpx);
    border-radius: 8rpx;
    margin-right: 20rpx;
  }
  .result_info {
    flex: 1;
    .result_name {
      font-size: 30rpx;
      color: #333;
      margin-bottom: 8rpx;
    }
    .result_detail {
      display: flex;
      align-items: center;
      margin-bottom: 6rpx;
      .result_rating {
        font-size: 22rpx;
        color: #ff6000;
        margin: 0 10rpx;
      }
    }
    .result_fee {
      font-size: 22rpx;
      color: #999;
      .sep { margin: 0 6rpx; }
    }
  }
}
.goods_result_item {
  display: flex;
  background: #fff;
  padding: 20rpx;
  border-radius: 8rpx;
  margin-bottom: 14rpx;
  .goods_img {
    @include wh(120rpx, 120rpx);
    border-radius: 8rpx;
    margin-right: 20rpx;
    flex-shrink: 0;
  }
  .goods_info {
    flex: 1;
    overflow: hidden;
    .goods_name {
      display: block;
      font-size: 30rpx;
      color: #333;
      margin-bottom: 6rpx;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .goods_desc {
      display: block;
      font-size: 22rpx;
      color: #999;
      margin-bottom: 8rpx;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .goods_meta {
      display: flex;
      align-items: center;
      margin-bottom: 6rpx;
      .goods_price {
        font-size: 32rpx;
        color: #ff6000;
        font-weight: bold;
        margin-right: 16rpx;
      }
      .goods_sales {
        font-size: 22rpx;
        color: #999;
      }
    }
    .goods_shop_row {
      .goods_shop_name {
        font-size: 22rpx;
        color: #666;
      }
    }
  }
}
.no_result {
  text-align: center;
  padding: 120rpx 0;
  font-size: 28rpx;
  color: #999;
}
</style>

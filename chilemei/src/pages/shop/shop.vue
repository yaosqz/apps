<template>
  <view class="shop_page">
    <!-- 商铺信息 -->
    <view class="shop_info" v-if="shopDetailData">
      <view class="shop_info_header">
        <image :src="shopDetailData.image_path" class="shop_logo" mode="aspectFill"></image>
        <view class="shop_info_text">
          <text class="shop_name ellipsis">{{shopDetailData.name}}</text>
          <view class="shop_rating">
            <rating-star :rating="shopDetailData.rating"></rating-star>
            <text class="rating_num">{{shopDetailData.rating}}</text>
            <text class="order_num">月售{{shopDetailData.recent_order_num}}单</text>
          </view>
          <view class="shop_delivery" v-if="shopDetailData.delivery_mode">
            <text class="delivery_tag">{{shopDetailData.delivery_mode.text}}</text>
            <text class="delivery_fee">{{shopDetailData.piecewise_agent_fee.tips}}</text>
            <text class="min_amount">¥{{shopDetailData.float_minimum_order_amount}}起送</text>
          </view>
        </view>
      </view>
      <!-- 活动 -->
      <view class="shop_activities" v-if="shopDetailData.activities && shopDetailData.activities.length">
        <view class="activity_item" v-for="act in shopDetailData.activities" :key="act.id">
          <text class="activity_icon" :style="{backgroundColor: '#' + act.icon_color}">{{act.icon_name}}</text>
          <text class="activity_text">{{act.description}}</text>
        </view>
      </view>
    </view>

    <!-- Tab切换 -->
    <view class="shop_tabs">
      <text class="tab_item" :class="{'active': currentTab === 'menu'}" @tap="currentTab = 'menu'">商品</text>
      <text class="tab_item" :class="{'active': currentTab === 'rating'}" @tap="currentTab = 'rating'">评价</text>
    </view>

    <!-- 商品列表 -->
    <view class="menu_container" v-if="currentTab === 'menu'">
      <scroll-view scroll-y class="menu_left">
        <view v-for="(cat, index) in menuList" :key="cat.id"
              class="menu_category"
              :class="{'active': currentCategory === index}"
              @tap="selectCategory(index)">
          <text class="category_name">{{cat.name}}</text>
          <text class="category_badge" v-if="getCategoryCount(cat) > 0">{{getCategoryCount(cat)}}</text>
        </view>
      </scroll-view>
      <scroll-view scroll-y class="menu_right" :scroll-into-view="scrollToId">
        <view v-for="(cat, catIndex) in menuList" :key="cat.id" :id="'cat_' + catIndex">
          <text class="category_title">{{cat.name}}</text>
          <view class="food_item" v-for="food in cat.foods" :key="food.food_id">
            <image :src="food.image_path" class="food_img" mode="aspectFill"></image>
            <view class="food_info">
              <text class="food_name">{{food.name}}</text>
              <text class="food_desc ellipsis">{{food.description}}</text>
              <text class="food_sales">月售{{food.month_sales}} 好评率{{food.rating * 20}}%</text>
              <view class="food_price_row">
                <text class="food_price">¥{{food.price}}</text>
                <view class="food_specs_hint" v-if="food.specs && food.specs.length > 0" @tap="openSpecsModal(food, cat)">
                  <text class="specs_hint_text">选规格</text>
                </view>
                <buy-cart v-else
                  :shop-id="shopId"
                  :food-id="food.food_id"
                  :food-item="food"
                  :category-id="cat.id"
                  :item-id="food.item_id">
                </buy-cart>
              </view>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 评价列表 -->
    <view class="rating_container" v-if="currentTab === 'rating'">
      <view class="rating_scores" v-if="ratingScoresData">
        <view class="score_overall">
          <text class="score_num">{{ratingScoresData.overall_score}}</text>
          <text class="score_label">综合评分</text>
          <text class="score_compare">高于周边商家{{ratingScoresData.compare_rating}}%</text>
        </view>
        <view class="score_details">
          <view class="score_row">
            <text>食物评分</text>
            <view class="score_bar"><view class="bar_fill" :style="{width: ratingScoresData.food_score / 5 * 100 + '%'}"></view></view>
            <text>{{ratingScoresData.food_score}}</text>
          </view>
          <view class="score_row">
            <text>服务评分</text>
            <view class="score_bar"><view class="bar_fill" :style="{width: ratingScoresData.order_score / 5 * 100 + '%'}"></view></view>
            <text>{{ratingScoresData.order_score}}</text>
          </view>
        </view>
      </view>
      <view class="rating_list">
        <view class="rating_item" v-for="(item, index) in ratingList" :key="index">
          <view class="rating_user">
            <view class="user_avatar_placeholder">
              <text>{{item.username.charAt(0)}}</text>
            </view>
            <view class="user_info">
              <text class="username_text">{{item.username}}</text>
              <text class="rating_time">{{item.rated_at}}</text>
            </view>
            <rating-star :rating="item.rating_star"></rating-star>
          </view>
          <text class="rating_text">{{item.rating_text}}</text>
        </view>
      </view>
    </view>

    <!-- 购物车底栏 -->
    <view class="cart_bar" v-if="currentTab === 'menu'">
      <view class="cart_icon_wrap" @tap="toggleCartDrawer">
        <text class="cart_icon_text" :class="{'has_items': totalNum > 0}">🛒</text>
        <text class="cart_badge" v-if="totalNum > 0">{{totalNum}}</text>
      </view>
      <view class="cart_price_info">
        <view v-if="totalPrice > 0">
          <text class="total_price">¥{{totalPrice.toFixed(2)}}</text>
          <text class="delivery_fee_text">另需配送费¥{{deliveryFee}}</text>
        </view>
        <text v-else class="empty_cart_text">未选购商品</text>
      </view>
      <view class="cart_submit_btn" :class="{'active': canSubmit}" @tap="submitOrder">
        <text class="submit_btn_text">{{canSubmit ? '去结算' : ('¥' + minAmount + '起送')}}</text>
      </view>
    </view>

    <!-- 购物车抽屉 -->
    <view class="cart_drawer_mask" v-if="showCartDrawer" @tap="showCartDrawer = false"></view>
    <view class="cart_drawer" v-if="showCartDrawer">
      <view class="drawer_header">
        <text class="drawer_title">购物车</text>
        <view class="drawer_clear" @tap="clearCartAction">
          <text class="drawer_clear_text">🗑 清空购物车</text>
        </view>
      </view>
      <scroll-view scroll-y class="drawer_list">
        <view class="drawer_item" v-for="item in cartFoodList" :key="item.food_id">
          <text class="item_name ellipsis">{{item.name}}</text>
          <view class="item_right">
            <text class="item_price">¥{{(item.price * item.num).toFixed(2)}}</text>
            <buy-cart
              :shop-id="shopId"
              :food-id="item.food_id"
              :food-item="item"
              :category-id="item.category_id"
              :item-id="item.item_id">
            </buy-cart>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 规格选择弹窗 -->
    <view class="specs_modal_mask" v-if="showSpecsModal" @tap="showSpecsModal = false"></view>
    <view class="specs_modal" v-if="showSpecsModal">
      <text class="specs_title">{{specFood.name}} - 选择规格</text>
      <view class="specs_list">
        <view class="spec_item" v-for="(spec, idx) in specFood.specs" :key="idx"
             :class="{'active': selectedSpec === idx}"
             @tap="selectedSpec = idx">
          <text>{{spec.name}}</text>
          <text>¥{{spec.price}}</text>
        </view>
      </view>
      <view class="specs_confirm" @tap="addSpecFood">
        <text style="color:#fff">加入购物车</text>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import { shopDetails, foodMenu, getRatingList, ratingScores } from '@/service/getData'
import { RECORD_SHOPDETAIL, SAVE_SHOPID, ADD_CART, CLEAR_CART, INIT_BUYCART } from '@/store/mutation-types'

export default {
  data() {
    return {
      shopId: null,
      shopName: '',
      shopDetailData: null,
      menuList: [],
      currentTab: 'menu',
      currentCategory: 0,
      scrollToId: '',
      ratingScoresData: null,
      ratingList: [],
      showCartDrawer: false,
      showSpecsModal: false,
      specFood: null,
      specCategory: null,
      selectedSpec: 0,
    }
  },
  computed: {
    ...mapState(['cartList', 'latitude', 'longitude']),
    shopCart() {
      return this.cartList[this.shopId] || {}
    },
    totalNum() {
      let num = 0
      const shop = this.shopCart
      for (let catId in shop) {
        if (!shop[catId]) continue
        for (let itemId in shop[catId]) {
          if (!shop[catId][itemId]) continue
          for (let foodId in shop[catId][itemId]) {
            if (shop[catId][itemId][foodId]) {
              num += shop[catId][itemId][foodId].num || 0
            }
          }
        }
      }
      return num
    },
    totalPrice() {
      let price = 0
      const shop = this.shopCart
      for (let catId in shop) {
        if (!shop[catId]) continue
        for (let itemId in shop[catId]) {
          if (!shop[catId][itemId]) continue
          for (let foodId in shop[catId][itemId]) {
            const food = shop[catId][itemId][foodId]
            if (food) {
              price += (food.price || 0) * (food.num || 0)
            }
          }
        }
      }
      return price
    },
    deliveryFee() {
      return this.shopDetailData ? (this.shopDetailData.float_delivery_fee || 3) : 3
    },
    minAmount() {
      return this.shopDetailData ? this.shopDetailData.float_minimum_order_amount : 20
    },
    canSubmit() {
      return this.totalPrice >= this.minAmount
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
  },
  async onLoad(options) {
    this[INIT_BUYCART]()
    this.shopId = options.id || 1
    this[SAVE_SHOPID](this.shopId)

    const detail = await shopDetails(this.shopId)
    this.shopDetailData = detail
    this.shopName = detail.name
    uni.setNavigationBarTitle({ title: detail.name })
    this[RECORD_SHOPDETAIL](detail)

    const menu = await foodMenu(this.shopId)
    this.menuList = menu

    const scores = await ratingScores(this.shopId)
    this.ratingScoresData = scores

    const ratings = await getRatingList(this.shopId, 0)
    this.ratingList = ratings
  },
  methods: {
    ...mapMutations([RECORD_SHOPDETAIL, SAVE_SHOPID, ADD_CART, CLEAR_CART, INIT_BUYCART]),
    selectCategory(index) {
      this.currentCategory = index
      this.scrollToId = 'cat_' + index
    },
    getCategoryCount(cat) {
      let count = 0
      const shop = this.shopCart
      const catData = shop[cat.id]
      if (!catData) return 0
      for (let itemId in catData) {
        if (!catData[itemId]) continue
        for (let foodId in catData[itemId]) {
          if (catData[itemId][foodId]) {
            count += catData[itemId][foodId].num || 0
          }
        }
      }
      return count
    },
    toggleCartDrawer() {
      if (this.totalNum > 0) {
        this.showCartDrawer = !this.showCartDrawer
      }
    },
    clearCartAction() {
      this[CLEAR_CART](this.shopId)
      this.showCartDrawer = false
    },
    submitOrder() {
      if (!this.canSubmit) return
      this.showCartDrawer = false
      uni.navigateTo({
        url: `/pages/confirmOrder/confirmOrder?shopId=${this.shopId}`
      })
    },
    openSpecsModal(food, cat) {
      this.specFood = food
      this.specCategory = cat
      this.selectedSpec = 0
      this.showSpecsModal = true
    },
    addSpecFood() {
      const spec = this.specFood.specs[this.selectedSpec]
      this[ADD_CART]({
        shopid: this.shopId,
        category_id: this.specCategory.id,
        item_id: this.specFood.item_id,
        food_id: this.specFood.food_id,
        name: this.specFood.name + '(' + spec.name + ')',
        price: spec.price,
        specs: spec.name,
        packing_fee: this.specFood.packing_fee || 0,
        sku_id: this.specFood.sku_id,
        stock: this.specFood.stock || 99,
      })
      this.showSpecsModal = false
    },
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.shop_page { background: #f5f5f5; min-height: 100vh; padding-bottom: 110rpx; }

.shop_info { background: #fff; padding: 24rpx; margin-bottom: 20rpx; }
.shop_info_header { display: flex; }
.shop_logo { @include wh(120rpx, 120rpx); border-radius: 8rpx; margin-right: 24rpx; }
.shop_info_text {
  flex: 1; overflow: hidden;
  .shop_name { font-size: 34rpx; color: #333; font-weight: bold; margin-bottom: 10rpx; }
  .shop_rating { display: flex; align-items: center; margin-bottom: 10rpx;
    .rating_num { font-size: 22rpx; color: #ff6000; margin: 0 10rpx; }
    .order_num { font-size: 22rpx; color: #999; }
  }
  .shop_delivery { display: flex; align-items: center;
    .delivery_tag { background: $blue; color: #fff; padding: 2rpx 8rpx; border-radius: 6rpx; margin-right: 10rpx; font-size: 20rpx; }
    .delivery_fee { font-size: 22rpx; color: #999; margin-right: 10rpx; }
    .min_amount { font-size: 22rpx; color: #999; }
  }
}
.shop_activities { margin-top: 14rpx; padding-top: 14rpx; border-top: 1rpx solid #f1f1f1;
  .activity_item { display: flex; align-items: center; margin-bottom: 8rpx;
    .activity_icon { font-size: 20rpx; color: #fff; padding: 2rpx 8rpx; border-radius: 4rpx; margin-right: 10rpx; min-width: 36rpx; text-align: center; }
    .activity_text { font-size: 22rpx; color: #666; }
  }
}

.shop_tabs { display: flex; background: #fff; border-bottom: 1rpx solid #f1f1f1;
  .tab_item { flex: 1; text-align: center; padding: 20rpx 0; font-size: 28rpx; color: #666;
    &.active { color: $blue; font-weight: bold; }
  }
}

.menu_container { display: flex; background: #fff; height: calc(100vh - 440rpx); }
.menu_left { width: 170rpx; min-width: 170rpx; background: #f8f8f8; height: 100%;
  .menu_category { padding: 24rpx 14rpx; font-size: 24rpx; color: #666; display: flex; justify-content: space-between; align-items: center; border-left: 6rpx solid transparent;
    &.active { background: #fff; color: #333; font-weight: bold; border-left-color: $blue; }
    .category_badge { display: inline-flex; min-width: 30rpx; height: 30rpx; align-items: center; justify-content: center; background: $blue; color: #fff; border-radius: 15rpx; font-size: 20rpx; padding: 0 6rpx; }
  }
}
.menu_right { flex: 1; height: 100%; padding: 0 14rpx;
  .category_title { font-size: 26rpx; color: #999; padding: 20rpx 0 10rpx; border-bottom: 1rpx solid #f1f1f1; }
}
.food_item { display: flex; padding: 20rpx 0; border-bottom: 1rpx solid #f8f8f8; }
.food_img { @include wh(110rpx, 110rpx); border-radius: 6rpx; margin-right: 14rpx; }
.food_info { flex: 1; overflow: hidden;
  .food_name { font-size: 28rpx; color: #333; margin-bottom: 6rpx; }
  .food_desc { font-size: 22rpx; color: #999; margin-bottom: 6rpx; }
  .food_sales { font-size: 20rpx; color: #999; margin-bottom: 10rpx; }
  .food_price_row { display: flex; justify-content: space-between; align-items: center;
    .food_price { font-size: 30rpx; color: #ff6000; font-weight: bold; }
    .food_specs_hint { border: 1rpx solid $blue; padding: 4rpx 14rpx; border-radius: 8rpx;
      .specs_hint_text { font-size: 22rpx; color: $blue; }
    }
  }
}

/* 评价 */
.rating_container { background: #fff; padding: 20rpx; }
.rating_scores { display: flex; padding: 24rpx 0; border-bottom: 1rpx solid #f1f1f1; margin-bottom: 24rpx; }
.score_overall { width: 200rpx; display: flex; flex-direction: column; align-items: center;
  .score_num { font-size: 60rpx; color: #ff6000; font-weight: bold; }
  .score_label { font-size: 22rpx; color: #999; margin-top: 6rpx; }
  .score_compare { font-size: 18rpx; color: #999; margin-top: 6rpx; }
}
.score_details { flex: 1; display: flex; flex-direction: column; justify-content: center; padding-left: 24rpx;
  .score_row { display: flex; align-items: center; margin: 6rpx 0; font-size: 22rpx; color: #999;
    .score_bar { flex: 1; height: 10rpx; background: #eee; border-radius: 5rpx; margin: 0 10rpx;
      .bar_fill { height: 100%; background: #ff6000; border-radius: 5rpx; }
    }
  }
}
.rating_item { padding: 20rpx 0; border-bottom: 1rpx solid #f8f8f8;
  .rating_user { display: flex; align-items: center; margin-bottom: 10rpx; }
  .user_avatar_placeholder { @include wh(60rpx, 60rpx); border-radius: 50%; background: #ddd; display: flex; align-items: center; justify-content: center; font-size: 24rpx; color: #666; margin-right: 14rpx; }
  .user_info { flex: 1; display: flex; flex-direction: column;
    .username_text { font-size: 26rpx; color: #333; }
    .rating_time { font-size: 20rpx; color: #ccc; }
  }
  .rating_text { font-size: 26rpx; color: #666; line-height: 40rpx; }
}

/* 购物车底栏 */
.cart_bar { position: fixed; bottom: 0; left: 0; right: 0; height: 100rpx; background: #3d3d3f; display: flex; align-items: center; z-index: 90; padding-bottom: constant(safe-area-inset-bottom); padding-bottom: env(safe-area-inset-bottom); }
.cart_icon_wrap { position: relative; @include wh(90rpx, 90rpx); background: #3d3d3f; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-left: 20rpx; margin-top: -24rpx; border: 6rpx solid #444;
  .cart_icon_text { font-size: 40rpx; &.has_items { font-size: 44rpx; } }
  .cart_badge { position: absolute; top: -4rpx; right: -4rpx; background: #ff461d; color: #fff; font-size: 20rpx; min-width: 30rpx; height: 30rpx; line-height: 30rpx; text-align: center; border-radius: 15rpx; padding: 0 4rpx; }
}
.cart_price_info { flex: 1; padding-left: 20rpx;
  .total_price { font-size: 34rpx; color: #fff; font-weight: bold; }
  .delivery_fee_text { display: block; font-size: 20rpx; color: #999; }
  .empty_cart_text { font-size: 28rpx; color: #999; }
}
.cart_submit_btn { width: 200rpx; height: 100%; background: #535356; display: flex; align-items: center; justify-content: center;
  &.active { background: #4cd964; }
  .submit_btn_text { font-size: 28rpx; color: #999; }
  &.active .submit_btn_text { color: #fff; }
}

/* 购物车抽屉 */
.cart_drawer_mask { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,.4); z-index: 88; }
.cart_drawer { position: fixed; bottom: 100rpx; left: 0; right: 0; background: #fff; z-index: 89; max-height: 50vh; border-radius: 20rpx 20rpx 0 0; }
.drawer_header { @include fj; align-items: center; padding: 20rpx 24rpx; border-bottom: 1rpx solid #f1f1f1;
  .drawer_title { font-size: 30rpx; color: #333; font-weight: bold; }
  .drawer_clear_text { font-size: 24rpx; color: #666; }
}
.drawer_list { max-height: 400rpx; }
.drawer_item { @include fj; align-items: center; padding: 20rpx 24rpx; border-bottom: 1rpx solid #f8f8f8;
  .item_name { font-size: 28rpx; color: #333; flex: 1; margin-right: 14rpx; }
  .item_right { display: flex; align-items: center;
    .item_price { font-size: 28rpx; color: #ff6000; margin-right: 14rpx; }
  }
}

/* 规格弹窗 */
.specs_modal_mask { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,.4); z-index: 200; }
.specs_modal { position: fixed; bottom: 0; left: 0; right: 0; background: #fff; z-index: 201; border-radius: 20rpx 20rpx 0 0; padding: 24rpx;
  .specs_title { display: block; font-size: 32rpx; color: #333; margin-bottom: 24rpx; text-align: center; }
  .spec_item { @include fj; padding: 20rpx 14rpx; border: 1rpx solid #eee; border-radius: 10rpx; margin-bottom: 10rpx; font-size: 28rpx; color: #666;
    &.active { border-color: $blue; color: $blue; background: #f0f7ff; }
  }
  .specs_confirm { background: $blue; text-align: center; padding: 20rpx; border-radius: 10rpx; margin-top: 14rpx; }
}
</style>

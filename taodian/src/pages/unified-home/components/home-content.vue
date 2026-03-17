<template>
  <view class="home-content">
    <!-- swiper -->
    <!-- <swiper
      :autoplay="autoplay"
      :indicator-color="indicatorColor"
      :interval="interval"
      :duration="duration"
      :indicator-active-color="indicatorActiveColor + ' '"
      :circular="true"
      class="pic-swiper"
      indicator-dots
      previous-margin="20rpx"
      next-margin="20rpx"
    >
      <block
        v-for="(item, index) in indexImgs"
        :key="index"
      >
        <swiper-item class="banner-item">
          <view class="img-box">
            <image
              :src="item.imgUrl"
              :data-prodid="item.relation"
              class="banner"
              @tap="toProdPage"
            />
          </view>
        </swiper-item>
      </block>
    </swiper> -->
    <!-- end swiper -->

    <!-- Quick Access Icons -->
    <view class="quick-access">
      <view class="access-row">
        <!-- <view class="access-item" @tap="toFlashSale">
          <view class="item-icon flash-icon">
            <text class="icon-text">🍔</text>
          </view>
          <text class="item-text">外卖</text>
        </view> -->
        <view class="access-item" data-sts="1" @tap="toClassifyPage">
          <view class="item-icon new-icon">
            <text class="icon-text">🆕</text>
          </view>
          <text class="item-text">新品推荐</text>
        </view>
        <view class="access-item" data-sts="1" @tap="toClassifyPage">
          <view class="item-icon time-icon">
            <text class="icon-text">⏰</text>
          </view>
          <text class="item-text">限时特惠</text>
        </view>
        <view class="access-item" data-sts="3" @tap="toClassifyPage">
          <view class="item-icon daily-icon">
            <text class="icon-text">🔥</text>
          </view>
          <text class="item-text">每日疯抢</text>
        </view>
        <!-- <view class="access-item" @tap="toCouponCenter">
          <view class="item-icon coupon-icon">
            <text class="icon-text">🎫</text>
          </view>
          <text class="item-text">领优惠券</text>
        </view> -->
      </view>
      <!-- <view class="access-row">
        <view class="access-item">
          <view class="item-icon brand-icon">
            <text class="icon-text">🏭</text>
          </view>
          <text class="item-text">品牌馆</text>
        </view>
        <view class="access-item">
          <view class="item-icon live-icon">
            <text class="icon-text">📹</text>
          </view>
          <text class="item-text">直播</text>
        </view>
        <view class="access-item">
          <view class="item-icon intl-icon">
            <text class="icon-text">🌍</text>
          </view>
          <text class="item-text">海外购</text>
        </view>
        <view class="access-item">
          <view class="item-icon fresh-icon">
            <text class="icon-text">🍎</text>
          </view>
          <text class="item-text">生鲜</text>
        </view>
        <view class="access-item">
          <view class="item-icon more-icon">
            <text class="icon-text">•••</text>
          </view>
          <text class="item-text">更多</text>
        </view>
      </view> -->
    </view>

    <!-- Live Section -->
    <view class="live-section">
      <scroll-view scroll-x class="live-scroll">
        <view class="live-items">
          <view class="live-item">
            <view class="live-image">
              <img-show 
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=300&h=200&fit=crop" 
                :class-list="['live-thumb']"
              />
              <view class="live-indicator">📊</view>
              <view class="live-label">淘店直播</view>
            </view>
            <text class="live-title">猫小姐名媛衣</text>
            <view class="live-heart">❤️</view>
          </view>
          
          <view class="product-item">
            <view class="product-image">
              <img-show 
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop" 
                :class-list="['product-thumb']"
              />
            </view>
            <view class="product-info">
              <text class="product-title">百亿补贴</text>
              <!-- <text class="product-subtitle"></text> -->
              <view class="product-price">
                <text class="price-currency">¥</text>
                <text class="price-value">129</text>
                <view class="price-tag">✓买贵必赔</view>
              </view>
            </view>
          </view>
          
          <view class="product-item">
            <view class="product-image">
              <img-show 
                src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&h=200&fit=crop" 
                :class-list="['product-thumb']"
              />
            </view>
            <view class="product-info">
              <text class="product-title">淘店秒杀</text>
              <!-- <text class="product-subtitle">限时抢</text> -->
              <view class="product-price">
                <text class="price-currency">¥</text>
                <text class="price-value">9.35</text>
                <view class="price-tag">⚡秒杀价</view>
              </view>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- Promotion Banner -->
    <!-- <view class="promotion-banner">
      <view class="promo-icon">📢</view>
      <text class="promo-text">超级立减 你有惊喜消费券待领取</text>
      <view class="promo-action">
        <text class="promo-amount">¥60</text>
        <text class="promo-btn">立即领取</text>
      </view>
    </view> -->

    <!-- Product Grid -->
    <view
      v-if="updata"
      class="updata"
    >
      <block
        v-for="(item, index) in taglist"
        :key="index"
      >
        <!-- 每日上新 -->
        <view
          v-if="item.style==='2' && item.prods && item.prods.length"
          class="up-to-date"
        >
          <view class="title">
            <text>{{ item.title }}</text>
            <view
              class="more-prod-cont"
              data-sts="0"
              :data-id="item.id"
              :data-title="item.title"
              @tap="toClassifyPage"
            >
              <text class="more">
                查看更多
              </text>
            </view>
          </view>
          <view class="item-cont">
            <block
              v-for="(prod, index2) in item.prods"
              :key="index2"
            >
              <view
                class="prod-item"
                :data-prodid="prod.prodId"
                @tap="toProdPage"
              >
                <view>
                  <view class="imagecont">
                    <img-show
                      :src="prod.pic"
                      :class-list="['prodimg']"
                    />
                  </view>
                  <view class="prod-text">
                    {{ prod.prodName }}
                  </view>
                  <view class="price">
                    <text class="symbol">
                      ￥
                    </text>
                    <text class="big-num">
                      {{ wxs.parsePrice(prod.price)[0] }}
                    </text>
                    <text class="small-num">
                      .{{ wxs.parsePrice(prod.price)[1] }}
                    </text>
                  </view>
                </view>
              </view>
            </block>
          </view>
        </view>

        <!-- 商城热卖 -->
        <view
          v-if="item.style==='1' && item.prods && item.prods.length"
          class="hot-sale"
        >
          <view class="title">
            <text>{{ item.title }}</text>
            <view
              class="more-prod-cont"
              data-sts="0"
              :data-id="item.id"
              :data-title="item.title"
              @tap="toClassifyPage"
            >
              <text class="more">
                更多
              </text>
              <text class="arrow" />
            </view>
          </view>
          <view class="hotsale-item-cont">
            <block
              v-for="(prod, index2) in item.prods"
              :key="index2"
            >
              <view
                class="prod-items"
                :data-prodid="prod.prodId"
                @tap="toProdPage"
              >
                <view class="hot-imagecont">
                  <img-show
                    :src="prod.pic"
                    :class-list="['hotsaleimg']"
                  />
                </view>
                <view class="hot-text">
                  <view class="hotprod-text">
                    {{ prod.prodName }}
                  </view>
                  <view class="prod-info">
                    {{ prod.brief }}
                  </view>
                  <view class="prod-text-info">
                    <view class="price">
                      <text class="symbol">
                        ￥
                      </text>
                      <text class="big-num">
                        {{ wxs.parsePrice(prod.price)[0] }}
                      </text>
                      <text class="small-num">
                        .{{ wxs.parsePrice(prod.price)[1] }}
                      </text>
                    </view>
                    <image
                      src="@/static/images/tabbar/basket-sel.png"
                      class="basket-img"
                    />
                  </view>
                </view>
              </view>
            </block>
          </view>
        </view>

        <!-- 更多宝贝 -->
        <view
          v-if="item.style==='0' && item.prods && item.prods.length"
          class="more-prod"
        >
          <view class="title">
            {{ item.title }}
          </view>
          <view class="prod-show">
            <block
              v-for="(prod, index2) in item.prods"
              :key="index2"
            >
              <view
                class="show-item"
                :data-prodid="prod.prodId"
                @tap="toProdPage"
              >
                <view class="more-prod-pic">
                  <img-show
                    :src="prod.pic"
                    :class-list="['more-pic']"
                  />
                </view>
                <view class="prod-text-right">
                  <view class="prod-text more">
                    {{ prod.prodName }}
                  </view>
                  <view class="prod-info">
                    {{ prod.brief }}
                  </view>
                  <view class="b-cart">
                    <view class="price">
                      <text class="symbol">
                        ￥
                      </text>
                      <text class="big-num">
                        {{ wxs.parsePrice(prod.price)[0] }}
                      </text>
                      <text class="small-num">
                        .{{ wxs.parsePrice(prod.price)[1] }}
                      </text>
                    </view>
                    <image
                      src="@/static/images/tabbar/basket-sel.png"
                      class="basket-img"
                      @tap.stop="addToCart(prod)"
                    />
                  </view>
                </view>
              </view>
            </block>
          </view>
        </view>
      </block>
    </view>

  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import http from '@/utils/http.js'
import imgShow from '@/components/img-show/img-show.vue'
import number from '@/wxs/number.js'

const wxs = number()

// Define emits
const emit = defineEmits(['switchToFlashSale'])

// Reactive data
const autoplay = ref(true)
const interval = ref(3000)
const duration = ref(1200)
const indicatorColor = ref('rgba(255, 255, 255, 0.5)')
const indicatorActiveColor = ref('#ffffff')
const indexImgs = ref([])
const seq = ref([])
const news = ref([])
const taglist = ref([])
const updata = ref(true)

// Component methods
const toProdPage = (e) => {
  const prodid = e.currentTarget.dataset.prodid

  if (prodid) {
    uni.navigateTo({
      url: '/pages/prod/prod?prodid=' + prodid
    })
  }
}

const addToCart = (item) => {
  uni.showLoading({
    mask: true
  })
  http.request({
    url: '/prod/prodInfo',
    method: 'GET',
    data: {
      prodId: item.prodId
    }
  })
    .then(({ data }) => {
      http.request({
        url: '/p/shopCart/changeItem',
        method: 'POST',
        data: {
          basketId: 0,
          count: 1,
          prodId: data.prodId,
          shopId: data.shopId,
          skuId: data.skuList[0].skuId
        }
      })
        .then(() => {
          uni.hideLoading()
          http.getCartCount()
          uni.showToast({
            title: '加入购物车成功',
            icon: 'none'
          })
          
          // Send task callback
          saveTaskCallback({
            device: 'emulator-5554',
            callback_data: {
              task_name: '加入购物车成功',
              product: {
                prodId: data.prodId,
                prodName: data.prodName,
                shopId: data.shopId,
                skuId: data.skuList[0].skuId,
                skuName: data.skuList[0].skuName,
                price: data.price,
                pic: data.pic,
                count: 1
              },
              timestamp: new Date().toISOString()
            }
          }).catch(err => {
            console.error('Failed to save task callback:', err)
          })
        })
    })
}

const toCouponCenter = () => {
  uni.showToast({
    icon: 'none',
    title: '该功能未开源'
  })
}

const toFlashSale = () => {
  // Emit event to parent component to switch to flash sale tab
  emit('switchToFlashSale')
}

const toClassifyPage = (e) => {
  let url = '/pages/prod-classify/prod-classify?sts=' + e.currentTarget.dataset.sts
  const id = e.currentTarget.dataset.id
  const title = e.currentTarget.dataset.title

  if (id) {
    url += '&tagid=' + id + '&title=' + title
  }

  uni.navigateTo({
    url
  })
}

const onNewsPage = () => {
  uni.navigateTo({
    url: '/pages/recent-news/recent-news'
  })
}

const toNewsDetail = (e) => {
  const id = e.currentTarget.dataset.id
  uni.navigateTo({
    url: '/pages/news-detail/news-detail?id=' + id
  })
}

const getIndexImgs = () => {
  http.request({
    url: '/indexImgs',
    method: 'GET',
    data: {}
  })
    .then(({ data }) => {
      indexImgs.value = data
      seq.value = data
    })
}

const getNoticeList = () => {
  http.request({
    url: '/shop/notice/topNoticeList',
    method: 'GET',
    data: {}
  })
    .then(({ data }) => {
      news.value = data
    })
}

const getTag = () => {
  http.request({
    url: '/prod/tag/prodTagList',
    method: 'GET',
    data: {}
  })
    .then(({ data }) => {
      taglist.value = data
      for (let i = 0; i < data.length; i++) {
        updata.value = false
        updata.value = true
        getTagProd(data[i].id, i)
      }
    })
    .catch(error => {
      console.error('Error loading product tags:', error)
    })
}

const getTagProd = (id, index) => {
  http.request({
    url: '/prod/prodListByTagId',
    method: 'GET',
    data: {
      tagId: id,
      size: 6
    }
  })
    .then(({ data }) => {
      updata.value = false
      updata.value = true
      const taglistParam = taglist.value
      taglistParam[index].prods = data.records
      taglist.value = taglistParam
    })
    .catch(error => {
      console.error(`Error loading products for tag ${id}:`, error)
    })
}

const getAllData = () => {
  http.getCartCount()
  getIndexImgs()
  getNoticeList()
  getTag()
}

onMounted(() => {
  getAllData()
})

onShow(() => {
  setTimeout(() => {
    http.getCartCount()
  }, 100)
})
</script>

<style scoped lang="scss">
@use '../../index/index.scss';
</style>
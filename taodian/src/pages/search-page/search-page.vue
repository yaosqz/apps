<template>
  <view class="container">
    <!-- Header with back button and search -->
    <!-- <view class="search-header">
      <view class="back-btn" @tap="goBackIndex">
        <text class="back-icon">‹</text>
      </view>
      <view class="header-title">
        <text class="title-text">搜宝贝</text>
      </view>
    </view> -->

    <!-- Search Bar -->
    <view class="search-bar">
      <view class="search-box">
        <input
          placeholder="广式蛋黄莲蓉饼"
          class="search-input"
          confirm-type="search"
          :value="prodName"
          @confirm="toSearchProdPage"
          @input="getSearchContent"
        >
        <text class="camera-icon">📷</text>
      </view>
      <view class="search-btn" @tap="toSearchProdPage">
        <text class="search-text">搜索</text>
      </view>
    </view>

    <view class="search-display">
      <!-- Search History -->
      <view
        v-if="recentSearch && recentSearch.length"
        class="history-section"
      >
        <view class="section-header">
          <text class="section-title">历史搜索</text>
          <view class="clear-history" @tap="clearSearch">
            <text class="clear-icon">🗑</text>
          </view>
        </view>
        <view class="history-tags">
          <text
            v-for="(item, index) in recentSearch"
            :key="index"
            class="history-tag"
            :data-name="item"
            @tap="onHistSearch"
          >
            {{ item }}
          </text>
        </view>
      </view>

      <!-- Guess You Like -->
      <view class="guess-section">
        <view class="section-header">
          <text class="section-title">猜你想搜</text>
          <view class="refresh-btn">
            <text class="refresh-icon">🔄</text>
            <text class="view-icon">👁</text>
          </view>
        </view>
        <view class="guess-grid">
          <view class="guess-row">
            <text class="guess-item" @tap="searchSuggestion" data-name="水枪雨伞">水枪雨伞</text>
            <text class="guess-item" @tap="searchSuggestion" data-name="特斯拉y焕新遮阳帽">特斯拉y焕新遮阳帽</text>
          </view>
          <view class="guess-row">
            <text class="guess-item" @tap="searchSuggestion" data-name="宝宝手持泡泡机">宝宝手持泡泡机</text>
            <text class="guess-item" @tap="searchSuggestion" data-name="鱼缸洗沙器">鱼缸洗沙器</text>
          </view>
          <view class="guess-row">
            <text class="guess-item" @tap="searchSuggestion" data-name="dji机甲">dji机甲</text>
            <text class="guess-item" @tap="searchSuggestion" data-name="米家鱼缸喂食器">米家鱼缸喂食器</text>
          </view>
          <view class="guess-row">
            <text class="guess-item special" @tap="searchSuggestion" data-name="汕头玩具神店榜">🔥 汕头玩具神店榜</text>
            <text class="guess-item" @tap="searchSuggestion" data-name="鱼缸吸便神器">鱼缸吸便神器</text>
          </view>
        </view>
      </view>

      <!-- Category Tags -->
      <view class="category-section">
        <view class="category-tags">
          <view class="category-tag">🔥 淘店热榜</view>
          <view class="category-tag">家居家装</view>
          <view class="category-tag">酷车出行</view>
          <view class="category-tag">品质家电</view>
          <view class="category-tag">母婴亲子</view>
        </view>
      </view>


    </view>
  </view>
</template>

<script setup>
const hotSearchList = ref([])
/**
 * 生命周期函数--监听页面显示
 */
onShow(() => {
  http.request({
    url: '/search/hotSearchByShopId',
    method: 'GET',
    data: {
      number: 10,
      shopId: 1,
      sort: 1
    }
  })
    .then(({ data }) => {
      hotSearchList.value = data
    })
  // 获取历史搜索
  getRecentSearch()
})

const prodName = ref('')
/**
 * 生命周期函数--监听页面隐藏
 */
onHide(() => {
  prodName.value = ''
})

const recentSearch = ref([])
/**
 * 获取历史搜索
 */
const getRecentSearch = () => {
  recentSearch.value = uni.getStorageSync('recentSearch')
}

/**
 * 搜索提交
 */
const toSearchProdPage = () => {
  if (prodName.value.trim()) {
    // 记录最近搜索
    let recentSearchStorage = uni.getStorageSync('recentSearch') || []
    recentSearchStorage = recentSearchStorage.filter(item => item !== prodName.value)
    recentSearchStorage.unshift(prodName.value)
    if (recentSearchStorage.length > 10) {
      recentSearchStorage.pop()
    }
    uni.setStorageSync('recentSearch', recentSearchStorage) // 跳转到商品列表页
    uni.navigateTo({
      url: '/pages/search-prod-show/search-prod-show?prodName=' + prodName.value
    })
  }
}

/**
 * 清空搜索历史
 */
const clearSearch = () => {
  uni.removeStorageSync('recentSearch')
  getRecentSearch()
}

/**
 * 返回首页
 */
const goBackIndex = () => {
  uni.navigateBack({
    url: '/pages/search-page/search-page'
  })
}

/**
 * 输入商品名获取数据 || 绑定输入值
 */
const getSearchContent = (e) => {
  prodName.value = e.detail.value
}

/**
 * 点击搜素历史
 */
const onHistSearch = (e) => {
  prodName.value = e.currentTarget.dataset.name
  toSearchProdPage()
}

/**
 * 点击搜索建议
 */
const searchSuggestion = (e) => {
  prodName.value = e.currentTarget.dataset.name
  toSearchProdPage()
}
</script>

<style scoped lang="scss">
@use './search-page.scss';
</style>

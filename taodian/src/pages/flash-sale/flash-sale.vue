<template>
  <view class="food-delivery-container">
    <!-- Header -->
    <view class="header">
      <view class="header-left" @tap="goBack">
        <view class="back-arrow"></view>
      </view>
      <view class="header-title">外卖</view>
      <view class="header-right">
        <image src="@/static/images/icon/search.png" class="search-icon" @tap="toSearchPage" />
      </view>
    </view>

    <!-- Search Bar -->
    <view class="search-section">
      <view class="search-bar">
        <image src="@/static/images/icon/search.png" class="search-icon-small" />
        <input type="text" placeholder="八喜冰淇淋蛋糕" class="search-input" />
        <view class="delivery-tag">🎯 外卖</view>
      </view>
    </view>

    <!-- Location & Actions -->
    <view class="location-section">
      <view class="location-info">
        <text class="location-icon">📍</text>
        <text class="location-text">阿里巴巴西溪园区C区</text>
        <text class="dropdown-arrow">▼</text>
      </view>
      <view class="action-buttons">
        <view class="action-btn">
          <text class="action-icon">📋</text>
          <text class="action-text">订单</text>
        </view>
        <view class="action-btn" @tap="showRedPacketModal">
          <text class="action-icon">🧧</text>
          <text class="action-text">红包</text>
        </view>
      </view>
    </view>

    <!-- Category Icons -->
    <view class="category-section">
      <view class="category-row">
        <view class="category-item" v-for="(item, index) in topCategories" :key="index" @tap="selectCategory(item.id)">
          <view class="category-icon" :style="{ background: item.bgColor }">
            <text class="category-emoji">{{ item.icon }}</text>
          </view>
          <text class="category-name">{{ item.name }}</text>
        </view>
      </view>
      <view class="category-row">
        <view class="category-item" v-for="(item, index) in bottomCategories" :key="index" @tap="selectCategory(item.id)">
          <view class="category-icon" :style="{ background: item.bgColor }">
            <text class="category-emoji">{{ item.icon }}</text>
          </view>
          <text class="category-name">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <!-- Featured Section -->
    <view class="featured-section">
      <view class="section-header">
        <text class="featured-title">爆品团</text>
        <view class="featured-tags">
          <text class="tag free-shipping">免深夜</text>
          <text class="tag free-delivery">免运费</text>
        </view>
        <text class="more-link">更多 ></text>
      </view>
      
      <scroll-view scroll-x class="featured-scroll">
        <view class="featured-items">
          <view class="featured-item" v-for="(item, index) in featuredItems" :key="index" @tap="toFoodDetail(item.id)">
            <view class="item-image">
              <img-show :src="item.image" :class-list="['food-image']" />
            </view>
            <view class="item-info">
              <text class="item-title">{{ item.title }}</text>
              <view class="item-price">
                <text class="original-price">已补{{ item.originalPrice }}元</text>
                <view class="current-price">
                  <text class="price-label">到手价</text>
                  <text class="price-value">¥{{ item.currentPrice }}</text>
                </view>
              </view>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- Category Tabs -->
    <view class="tabs-section">
      <scroll-view scroll-x class="tabs-scroll">
        <view class="tab-item" v-for="(tab, index) in foodTabs" :key="index" 
              :class="{ active: activeTab === index }" @tap="switchTab(index)">
          <text class="tab-icon">{{ tab.icon }}</text>
          <text class="tab-text">{{ tab.name }}</text>
        </view>
      </scroll-view>
    </view>

    <!-- Promotions -->
    <view class="promotions-section">
      <view class="promo-item" v-for="(promo, index) in promotions" :key="index">
        <text class="promo-icon">🎁</text>
        <text class="promo-text">{{ promo.text }}</text>
      </view>
    </view>

    <!-- Restaurant List -->
    <view class="restaurant-section">
      <view class="restaurant-item" v-for="(restaurant, index) in restaurants" :key="index" @tap="toRestaurant(restaurant.id)">
        <view class="restaurant-header">
          <view class="restaurant-info">
            <text class="restaurant-name">{{ restaurant.name }}</text>
            <view class="restaurant-details">
              <text class="rating">{{ restaurant.rating }}分</text>
              <text class="service">{{ restaurant.reviews }}人觉得服务态度很好</text>
              <view class="tags">
                <text class="tag delivery-tag">🚚 {{ restaurant.deliveryTime }}</text>
                <text class="tag speed-tag">⚡ 极速超快</text>
              </view>
            </view>
          </view>
          <view class="restaurant-actions">
            <text class="monthly-sales">月售{{ restaurant.monthlySales }}+</text>
            <text class="delivery-info">起送¥{{ restaurant.minOrder }} {{ restaurant.deliveryFee }}</text>
          </view>
        </view>
        
        <view class="promotion-banner" v-if="restaurant.promotion">
          <text class="promo-text">{{ restaurant.promotion }}</text>
        </view>
        
        <scroll-view scroll-x class="restaurant-items">
          <view class="food-item" v-for="(food, fIndex) in restaurant.foods" :key="fIndex">
            <view class="food-image-container">
              <img-show :src="food.image" :class-list="['food-thumb']" />
              <view class="food-tag" v-if="food.tag">{{ food.tag }}</view>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>

    <!-- Red Packet Modal -->
    <view class="red-packet-overlay" v-if="showRedPacket" @tap="closeRedPacketModal">
      <view class="red-packet-modal" @tap.stop>
        <!-- Modal Header -->
        <view class="modal-header">
          <view class="header-banner">
            <text class="banner-text">淘店省钱卡</text>
          </view>
          <view class="header-title">
            <text class="title-star">⭐</text>
            <text class="title-text">外卖红包可使用</text>
            <text class="title-star">⭐</text>
          </view>
          <text class="header-subtitle">点外卖可得淘金币哦~</text>
        </view>

        <!-- Red Packet Cards -->
        <view class="red-packet-cards">
          <view class="red-packet-card" v-for="(packet, index) in redPacketData" :key="index">
            <view class="card-left">
              <view class="amount-section">
                <text class="currency">¥</text>
                <text class="amount">{{ packet.amount }}</text>
                <text class="unit">{{ packet.unit }}</text>
              </view>
              <text class="condition">{{ packet.condition }}</text>
            </view>
            <view class="card-right">
              <view class="packet-info">
                <text class="packet-title">{{ packet.title }}</text>
                <text class="packet-restriction" v-if="packet.restriction">{{ packet.restriction }}</text>
              </view>
              <view class="new-tag" v-if="packet.isNew">
                <text class="new-text">新获得</text>
              </view>
              <view class="use-btn" @tap="useRedPacket(packet.id)">
                <text class="use-text">去使用</text>
              </view>
            </view>
          </view>
        </view>

        <!-- Action Button -->
        <view class="modal-action">
          <view class="happy-collect-btn" @tap="happyCollect">
            <text class="collect-text">开心收下</text>
          </view>
        </view>

        <!-- Close Button -->
        <view class="modal-close" @tap="closeRedPacketModal">
          <text class="close-icon">✕</text>
        </view>
      </view>

      <!-- Big Red Packet Promotion -->
      <view class="big-red-packet-modal" v-if="showBigRedPacket" @tap.stop>
        <view class="big-packet-header">
          <text class="big-packet-title">{{ bigRedPacketData.title }}</text>
        </view>
        <view class="big-packet-items">
          <view class="big-packet-item" v-for="(packet, index) in bigRedPacketData.packets" :key="index">
            <view class="big-amount">
              <text class="big-currency">¥</text>
              <text class="big-number">{{ packet.amount }}</text>
            </view>
            <text class="big-condition">{{ packet.condition }}</text>
            <view class="big-use-btn" @tap="useBigRedPacket(index)">
              <text class="big-use-text">去使用</text>
            </view>
          </view>
        </view>
        <view class="big-modal-close" @tap="closeBigRedPacket">
          <text class="big-close-icon">✕</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import imgShow from '@/components/img-show/img-show.vue'
import mockData from '@/data/mockData.js'

const activeTab = ref(0)
const showRedPacket = ref(false)
const showBigRedPacket = ref(false)

// Daily popup tracking
const RED_PACKET_STORAGE_KEY = 'red_packet_last_shown_date'

const topCategories = ref([
  { id: 1, name: '美食外卖', icon: '🍳', bgColor: 'linear-gradient(135deg, #ff6600, #ff8800)' },
  { id: 2, name: '超市便利', icon: '🏭', bgColor: 'linear-gradient(135deg, #00bfff, #1e90ff)' },
  { id: 3, name: '看病买药', icon: '💊', bgColor: 'linear-gradient(135deg, #00fa9a, #32cd32)' },
  { id: 4, name: '盒马鲜生', icon: '🦐', bgColor: 'linear-gradient(135deg, #87ceeb, #4682b4)' },
  { id: 5, name: '水果买菜', icon: '🍉', bgColor: 'linear-gradient(135deg, #ff69b4, #ff1493)' }
])

const bottomCategories = ref([
  { id: 6, name: '晚餐', icon: '🌜', bgColor: 'linear-gradient(135deg, #ffa500, #ff7f00)' },
  { id: 7, name: '爆品团', icon: '🎁', bgColor: 'linear-gradient(135deg, #dc143c, #b22222)' },
  { id: 8, name: '超抢手', icon: '⚡', bgColor: 'linear-gradient(135deg, #ff4500, #ff0000)' },
  { id: 9, name: '爆红包', icon: '🧧', bgColor: 'linear-gradient(135deg, #ff6347, #ff4500)' },
  { id: 10, name: '特价酒店', icon: '🏨', bgColor: 'linear-gradient(135deg, #daa520, #b8860b)' }
])

const featuredItems = ref([
  {
    id: 1,
    title: '沪上阿婆 菜和',
    image: '/static/images/items2/unsplash-1551326844-4df70f78d0e9.jpg',
    originalPrice: '6.6',
    currentPrice: '6.9'
  },
  {
    id: 2,
    title: '满鸡明 招牌生炒鸡架（经典攻...',
    image: '/static/images/items2/unsplash-1626645738196-c2a7c87a8f58.jpg',
    originalPrice: '8.1',
    currentPrice: '9.4'
  },
  {
    id: 3,
    title: '张亮麻辣烫 麻辣烫套餐（随机...',
    image: '/static/images/items2/unsplash-1582878826629-29b7ad1cdc43.jpg',
    originalPrice: '8.6',
    currentPrice: '8.9'
  },
  {
    id: 4,
    title: '紫燕百味鸡 香辛依云鸡胖（红传...',
    image: '/static/images/items2/unsplash-1598515214211-89d3c73ae83b.jpg',
    originalPrice: '8',
    currentPrice: '12.9'
  }
])

const foodTabs = ref([
  { icon: '🍊', name: '全部' },
  { icon: '🥛', name: '奶茶咖啡' },
  { icon: '🍜', name: '汉堡披萨' },
  { icon: '🏭', name: '超市便利' }
])

const promotions = ref([
  { text: '滥38减15' },
  { text: '滥25减12' },
  { text: '滥15减11' },
  { text: '免配送费' }
])

// Use enhanced mock data for restaurants
const restaurants = ref(mockData.flashSaleRestaurants || [])

// Red packet data from mock data
const redPacketData = ref(mockData.redPackets || [])
const bigRedPacketData = ref(mockData.bigRedPackets[0] || {})

// Daily popup logic functions
const getTodayDateString = () => {
  const today = new Date()
  return today.getFullYear() + '-' + 
         String(today.getMonth() + 1).padStart(2, '0') + '-' + 
         String(today.getDate()).padStart(2, '0')
}

const shouldShowRedPacketToday = () => {
  try {
    const lastShownDate = uni.getStorageSync(RED_PACKET_STORAGE_KEY)
    const todayDate = getTodayDateString()
    
    // If no record or different date, should show
    return !lastShownDate || lastShownDate !== todayDate
  } catch (error) {
    console.error('Error checking red packet storage:', error)
    return true // Default to showing if error
  }
}

const saveRedPacketShownToday = () => {
  try {
    const todayDate = getTodayDateString()
    uni.setStorageSync(RED_PACKET_STORAGE_KEY, todayDate)
    console.log('Red packet shown date saved:', todayDate)
  } catch (error) {
    console.error('Error saving red packet shown date:', error)
  }
}

onMounted(() => {
  // Initialize food delivery data
  console.log('Flash sale restaurants loaded:', restaurants.value.length)
  
  // Check if red packet modal should auto-show today
  setTimeout(() => {
    if (shouldShowRedPacketToday()) {
      console.log('Auto-showing red packet modal for today')
      showRedPacket.value = true
    } else {
      console.log('Red packet modal already shown today')
    }
  }, 1200) // Delay 1.2 seconds to ensure page is fully loaded
})

const goBack = () => {
  uni.navigateBack()
}

const toSearchPage = () => {
  uni.navigateTo({
    url: '/pages/search-page/search-page'
  })
}

const selectCategory = (categoryId) => {
  // Handle category selection
  console.log('Selected category:', categoryId)
}

const switchTab = (index) => {
  activeTab.value = index
}

const toFoodDetail = (foodId) => {
  // Navigate to food detail page
  console.log('Food detail:', foodId)
}

const toRestaurant = (restaurantId) => {
  // Navigate to restaurant page
  console.log('Restaurant:', restaurantId)
}

// Red packet modal functions
const showRedPacketModal = () => {
  showRedPacket.value = true
}

const closeRedPacketModal = () => {
  showRedPacket.value = false
  showBigRedPacket.value = false
  
  // Save today's date when modal is closed to prevent showing again today
  saveRedPacketShownToday()
}

const useRedPacket = (packetId) => {
  console.log('Using red packet:', packetId)
  uni.showToast({
    title: '红包已领取',
    icon: 'success'
  })
  // Optionally close modal after use
  setTimeout(() => {
    closeRedPacketModal()
  }, 1500)
}

const happyCollect = () => {
  console.log('Happy collect clicked')
  showBigRedPacket.value = true
}

const useBigRedPacket = (index) => {
  console.log('Using big red packet:', index)
  uni.showToast({
    title: '大额红包已领取',
    icon: 'success'
  })
  setTimeout(() => {
    closeBigRedPacket()
  }, 1500)
}

const closeBigRedPacket = () => {
  showBigRedPacket.value = false
  closeRedPacketModal()
}
</script>

<style scoped lang="scss">
@use './flash-sale.scss';
</style>
<template>
  <view class="cart-container">
    <!-- Header -->
    <view class="cart-header">
      <view class="header-left">
        <text class="cart-title">购物车 ({{ totalCartCount }})</text>
      </view>
      <view class="header-right">
        <text class="manage-text" @tap="toggleManageMode">{{ isManageMode ? '完成' : '管理' }}</text>
      </view>
    </view>

    <!-- Action Bar -->
    <!-- <view class="action-bar">
      <view class="action-item super-discount">
        <text class="action-icon">⚡</text>
        <text class="action-text">超级立减</text>
      </view>
      <view class="action-item price-down">
        <text class="action-icon">📉</text>
        <text class="action-text">降价</text>
      </view>
      <view class="action-item group-buy">
        <text class="action-icon">📦</text>
        <text class="action-text">分组</text>
      </view>
      <view class="action-item frequent-buy">
        <text class="action-icon">🛒</text>
        <text class="action-text">常购</text>
      </view>
      <view class="action-item filter">
        <text class="action-icon">🔽</text>
        <text class="action-text">筛选</text>
      </view>
    </view> -->

    <!-- Coupon Banner -->
    <!-- <view class="coupon-banner">
      <view class="coupon-content">
        <text class="coupon-icon">💰</text>
        <text class="coupon-text">天降惊喜！您有60元消费券待领取</text>
      </view>
      <view class="coupon-action">
        <text class="claim-btn">去领取</text>
      </view>
    </view> -->

    <!-- Cart Content -->
    <view class="cart-content">
      <view v-if="shopCartItemDiscounts.length > 0">
        <block
          v-for="(store, storeIndex) in shopCartItemDiscounts"
          :key="storeIndex"
        >
          <!-- Store Header -->
          <view class="store-section">
            <!-- <view class="store-header">
              <view class="store-info">
                <checkbox
                  :checked="isStoreAllSelected(storeIndex)"
                  color="#2196F3"
                  @tap="onStoreSelectAll(storeIndex)"
                />
                <text class="store-arrow">›</text>
              </view>
            </view> -->

            <!-- Products in Store -->
            <view class="products-list">
              <block
                v-for="(product, productIndex) in store.shopCartItems"
                :key="productIndex"
              >
                <view 
                  class="product-item-wrapper"
                  @touchstart="onTouchStart($event, storeIndex, productIndex)"
                  @touchmove="onTouchMove($event, storeIndex, productIndex)"
                  @touchend="onTouchEnd($event, storeIndex, productIndex)"
                >
                  <view 
                    class="product-item" 
                    :style="{ transform: `translateX(${product.swipeX || 0}px)` }"
                  >
                    <view class="product-select">
                      <checkbox
                        :checked="product.checked"
                        color="#2196F3"
                        :data-storeindex="storeIndex"
                        :data-productindex="productIndex"
                        @tap="onProductSelect"
                      />
                    </view>
                    
                    <view class="product-image">
                      <image :src="product.pic" mode="aspectFill" />
                    </view>
                    
                    <view class="product-details">
                      <view class="product-name">{{ product.prodName }}</view>
                      <view v-if="product.skuName" class="product-sku">{{ product.skuName }}</view>
                      
                      <view class="product-footer">
                        <view class="product-price">
                          <text class="currency">￥</text>
                          <text class="price-integer">{{ wxs.parsePrice(product.price)[0] }}</text>
                          <text class="price-decimal">.{{ wxs.parsePrice(product.price)[1] }}</text>
                          <text v-if="product.originalPrice" class="original-price">￥{{ product.originalPrice }}</text>
                        </view>
                        
                        <view class="quantity-control">
                          <view
                            class="quantity-btn minus"
                            :class="{ disabled: product.prodCount <= 1 }"
                            :data-storeindex="storeIndex"
                            :data-productindex="productIndex"
                            @tap="onQuantityMinus"
                          >
                            <text>-</text>
                          </view>
                          <view class="quantity-display">
                            <text>{{ product.prodCount }}</text>
                          </view>
                          <view
                            class="quantity-btn plus"
                            :data-storeindex="storeIndex"
                            :data-productindex="productIndex"
                            @tap="onQuantityPlus"
                          >
                            <text>+</text>
                          </view>
                        </view>
                      </view>
                    </view>
                  </view>
                  
                  <!-- Swipe Delete Button -->
                  <view 
                    class="delete-btn"
                    @tap="onSwipeDelete(storeIndex, productIndex)"
                  >
                    <text class="delete-text">删除</text>
                  </view>
                </view>
              </block>
            </view>
          </view>
        </block>
      </view>

      <!-- Empty Cart -->
      <view v-else class="empty-cart">
        <view class="empty-image">
          <text class="empty-icon">🛒</text>
        </view>
        <view class="empty-text">您的购物车还是空的</view>
        <view class="empty-subtext">快去选购心仪的商品吧~</view>
      </view>
    </view>

    <!-- Bottom Bar -->
    <view v-if="shopCartItemDiscounts.length > 0" class="bottom-bar">
      <view class="select-all-section">
        <checkbox
          :checked="allChecked"
          color="#2196F3"
          @tap="onSelectAll"
        />
        <text class="select-all-text">全选</text>
      </view>
      
      <view v-if="!isManageMode" class="total-section">
        <text class="total-label">合计:</text>
        <view class="total-price">
          <text class="currency">￥</text>
          <text class="price-value">{{ finalMoney }}</text>
        </view>
      </view>
      
      <view 
        v-if="isManageMode" 
        class="delete-selected-btn"
        @tap="onDeleteSelected"
      >
        <text class="delete-selected-text">删除选中</text>
      </view>
      
      <view 
        v-if="!isManageMode"
        class="checkout-btn" 
        @tap="onCheckout"
      >
        <text class="checkout-text">结算</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import mockData from '@/data/mockData.js'
import configReader from '@/utils/configReader.js'

const wxs = number()

// Reactive data
const isManageMode = ref(false)
const allChecked = ref(false)
const shopCartItemDiscounts = ref([])
const totalMoney = ref(0)
const subtractMoney = ref(0)
const finalMoney = ref(0)

// Authentication state
const isAuthInfo = ref(false)
const loginResult = ref('')

// Touch event handling for swipe
const touchStartX = ref(0)
const touchStartY = ref(0)
const isSwiping = ref(false)

/**
 * 检查认证状态并处理重定向
 */
const checkAuthenticationAndRedirect = async () => {
  loginResult.value = uni.getStorageSync('loginResult')
  const hadLogin = uni.getStorageSync('hadLogin')
  
  console.log('🛒 Basket page - checking auth status:', { hasLoginResult: !!loginResult.value, hadLogin })
  
  // 检查是否已登录
  if (!loginResult.value || !hadLogin) {
    // 检查配置是否要求登录
    const loginConfig = await configReader.getLoginConfig()
    
    console.log('🛒 Basket page - login config:', loginConfig)
    
    if (loginConfig.requireLogin) {
      // 需要登录，保存当前页面作为登录后的跳转地址
      uni.setStorageSync('routeUrlAfterLogin', '/pages/basket/basket')
      
      // 重定向到登录页面
      uni.redirectTo({
        url: '/pages/accountLogin/accountLogin'
      })
      return false
    } else {
      // 不需要登录，等待自动登录完成
      console.log('🛒 Basket page - waiting for auto-login...')
      await waitForAutoLogin()
      return true
    }
  }
  
  isAuthInfo.value = !!loginResult.value
  return true
}

/**
 * 等待自动登录完成
 */
const waitForAutoLogin = async () => {
  // 最多等待3秒
  const maxAttempts = 15
  let attempts = 0
  
  const checkLogin = () => {
    attempts++
    loginResult.value = uni.getStorageSync('loginResult')
    const hadLogin = uni.getStorageSync('hadLogin')
    const autoLoginProcessed = uni.getStorageSync('autoLoginProcessed')
    
    console.log(`🛒 Check attempt ${attempts}:`, { 
      hasLoginResult: !!loginResult.value, 
      hadLogin,
      autoLoginProcessed
    })
    
    if (loginResult.value && hadLogin) {
      // 登录成功
      console.log('✅ Auto-login detected, loading basket data')
      isAuthInfo.value = true
      loadBasketData()
    } else if (autoLoginProcessed && attempts >= 3) {
      // 自动登录已处理但仍未登录，可能配置有问题
      console.log('⚠️ Auto-login processed but not logged in')
      isAuthInfo.value = false
    } else if (attempts < maxAttempts) {
      // 继续等待
      setTimeout(checkLogin, 200)
    } else {
      // 超时
      console.log('⏱️ Auto-login timeout')
      isAuthInfo.value = false
    }
  }
  
  // 开始检查
  checkLogin()
  
  // 同时监听自动登录完成事件
  uni.$once('autoLoginCompleted', () => {
    console.log('🎉 Received autoLoginCompleted event')
    loginResult.value = uni.getStorageSync('loginResult')
    const hadLogin = uni.getStorageSync('hadLogin')
    if (loginResult.value && hadLogin) {
      isAuthInfo.value = true
      loadBasketData()
    }
  })
}

/**
 * 页面显示时的处理
 */
const handlePageShow = async () => {
  // 检查登录状态
  const canProceed = await checkAuthenticationAndRedirect()
  if (!canProceed) {
    return
  }
  
  // 如果已登录，加载购物车数据
  if (isAuthInfo.value) {
    loadBasketData()
  }
}

// Computed properties
const totalCartCount = computed(() => {
  return shopCartItemDiscounts.value.reduce((total, store) => {
    return total + (store.shopCartItems ? store.shopCartItems.reduce((storeTotal, item) => storeTotal + item.prodCount, 0) : 0)
  }, 0)
})

/**
 * Toggle management mode
 */
const toggleManageMode = () => {
  isManageMode.value = !isManageMode.value
  
  // Reset all swipe positions when exiting manage mode
  if (!isManageMode.value) {
    shopCartItemDiscounts.value.forEach(store => {
      if (store.shopCartItems) {
        store.shopCartItems.forEach(item => {
          item.swipeX = 0
        })
      }
    })
  }
}

/**
 * Handle touch start for swipe gesture
 */
const onTouchStart = (e, storeIndex, productIndex) => {
  if (isManageMode.value) return
  
  touchStartX.value = e.touches[0].clientX
  touchStartY.value = e.touches[0].clientY
  isSwiping.value = false
}

/**
 * Handle touch move for swipe gesture
 */
const onTouchMove = (e, storeIndex, productIndex) => {
  if (isManageMode.value) return
  
  const currentX = e.touches[0].clientX
  const currentY = e.touches[0].clientY
  const deltaX = currentX - touchStartX.value
  const deltaY = currentY - touchStartY.value
  
  // Only handle horizontal swipe
  if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
    isSwiping.value = true
    
    const product = shopCartItemDiscounts.value[storeIndex].shopCartItems[productIndex]
    
    // Only allow left swipe (negative deltaX)
    if (deltaX < 0) {
      product.swipeX = Math.max(deltaX, -100) // Limit swipe distance
    } else {
      product.swipeX = 0
    }
  }
}

/**
 * Handle touch end for swipe gesture
 */
const onTouchEnd = (e, storeIndex, productIndex) => {
  if (isManageMode.value) return
  
  const product = shopCartItemDiscounts.value[storeIndex].shopCartItems[productIndex]
  
  if (isSwiping.value) {
    // If swiped more than half, show delete button
    if (product.swipeX && product.swipeX < -80) {
      product.swipeX = -100
    } else {
      product.swipeX = 0
    }
  }
  
  isSwiping.value = false
}

/**
 * Handle swipe delete
 */
const onSwipeDelete = (storeIndex, productIndex) => {
  const product = shopCartItemDiscounts.value[storeIndex].shopCartItems[productIndex]
  
  uni.showModal({
    title: '确认删除',
    content: `确认要删除「${product.prodName}」吗？`,
    confirmColor: '#2196F3',
    success(res) {
      if (res.confirm) {
        // Remove from localStorage
        mockData.cartManager.removeFromCart([product.basketId])
        
        // Remove from current display
        shopCartItemDiscounts.value[storeIndex].shopCartItems.splice(productIndex, 1)
        
        // If store has no items, remove store
        if (shopCartItemDiscounts.value[storeIndex].shopCartItems.length === 0) {
          shopCartItemDiscounts.value.splice(storeIndex, 1)
        }
        
        calculateTotalPrice()
        checkAllSelected()
        
        uni.showToast({
          title: '删除成功',
          icon: 'success'
        })
      }
    }
  })
}

/**
 * Delete selected items in management mode
 */
const onDeleteSelected = () => {
  const selectedItems = []
  let selectedCount = 0
  
  shopCartItemDiscounts.value.forEach(store => {
    if (store.shopCartItems) {
      store.shopCartItems.forEach(item => {
        if (item.checked) {
          selectedItems.push(item.basketId)
          selectedCount++
        }
      })
    }
  })
  
  if (selectedCount === 0) {
    uni.showToast({
      title: '请选择要删除的商品',
      icon: 'none'
    })
    return
  }
  
  uni.showModal({
    title: '确认删除',
    content: `确认要删除选中的${selectedCount}个商品吗？`,
    confirmColor: '#2196F3',
    success(res) {
      if (res.confirm) {
        // Get current cart items
        const currentCartItems = []
        shopCartItemDiscounts.value.forEach(store => {
          if (store.shopCartItems) {
            store.shopCartItems.forEach(item => {
              currentCartItems.push({
                basketId: item.basketId,
                prodId: item.prodId,
                prodName: item.prodName,
                skuId: item.skuId,
                skuName: item.skuName,
                price: item.price,
                prodCount: item.prodCount,
                pic: item.pic
              })
            })
          }
        })
        
        // Get items to be deleted
        const itemsToDelete = []
        shopCartItemDiscounts.value.forEach(store => {
          if (store.shopCartItems) {
            store.shopCartItems.forEach(item => {
              if (item.checked) {
                itemsToDelete.push({
                  basketId: item.basketId,
                  prodId: item.prodId,
                  prodName: item.prodName,
                  skuId: item.skuId,
                  skuName: item.skuName,
                  price: item.price,
                  prodCount: item.prodCount,
                  pic: item.pic
                })
              }
            })
          }
        })
        
        // Send task callback
        saveTaskCallback({
          device: 'emulator-5554',
          callback_data: {
            task_name: '购物车删除选中',
            current_cart_items: currentCartItems,
            items_to_delete: itemsToDelete,
            timestamp: new Date().toISOString()
          }
        }).catch(err => {
          console.error('Failed to save task callback:', err)
        })
        
        // Remove from localStorage
        mockData.cartManager.removeFromCart(selectedItems)
        
        // Reload cart data
        loadBasketData()
        
        uni.showToast({
          title: '删除成功',
          icon: 'success'
        })
      }
    }
  })
}

/**
 * Load cart data from localStorage using mock data manager
 */
const loadBasketData = () => {
  try {
    let cartItems = mockData.cartManager.getCartItems()
    
    // If cart is empty, initialize with sample data
    if (!cartItems || cartItems.length === 0) {
      console.log('Cart is empty, initializing with sample data...')
      mockData.cartManager.initializeSampleCart()
      cartItems = mockData.cartManager.getCartItems()
    }
    
    if (cartItems && cartItems.length > 0) {
      console.log('Loading cart items:', cartItems.length, 'items')
      
      // Group items by shop (for demo, we'll use one shop)
      const shopData = {
        shopId: 1,
        shopName: 'Mall4Uni官方店',
        shopCartItems: cartItems.map(item => ({
          ...item,
          checked: false, // Default to unchecked
          swipeX: 0 // Initialize swipe position
        }))
      }
      shopCartItemDiscounts.value = [shopData]
    } else {
      console.log('No cart items found')
      shopCartItemDiscounts.value = []
    }
    
    allChecked.value = false
    calculateTotalPrice()
  } catch (error) {
    console.error('Error loading cart data:', error)
    shopCartItemDiscounts.value = []
  }
}

/**
 * Check if all items in a store are selected
 */
const isStoreAllSelected = (storeIndex) => {
  const store = shopCartItemDiscounts.value[storeIndex]
  if (!store || !store.shopCartItems || store.shopCartItems.length === 0) return false
  return store.shopCartItems.every(item => item.checked)
}

/**
 * Select/deselect all items in a store
 */
const onStoreSelectAll = (e) => {
  const storeIndex = e.currentTarget.dataset?.storeindex ?? 0
  const store = shopCartItemDiscounts.value[storeIndex]
  if (!store || !store.shopCartItems) return
  
  const shouldCheck = !isStoreAllSelected(storeIndex)
  store.shopCartItems.forEach(item => {
    item.checked = shouldCheck
  })
  
  checkAllSelected()
  calculateTotalPrice()
}

/**
 * Handle product selection
 */
const onProductSelect = (e) => {
  const storeIndex = e.currentTarget.dataset.storeindex
  const productIndex = e.currentTarget.dataset.productindex
  
  const item = shopCartItemDiscounts.value[storeIndex].shopCartItems[productIndex]
  item.checked = !item.checked
  
  checkAllSelected()
  calculateTotalPrice()
}

/**
 * Select/deselect all items
 */
const onSelectAll = () => {
  const shouldCheck = !allChecked.value
  
  shopCartItemDiscounts.value.forEach(store => {
    if (store.shopCartItems) {
      store.shopCartItems.forEach(item => {
        item.checked = shouldCheck
      })
    }
  })
  
  allChecked.value = shouldCheck
  calculateTotalPrice()
}

/**
 * Check if all items are selected
 */
const checkAllSelected = () => {
  let totalItems = 0
  let checkedItems = 0
  
  shopCartItemDiscounts.value.forEach(store => {
    if (store.shopCartItems) {
      store.shopCartItems.forEach(item => {
        totalItems++
        if (item.checked) checkedItems++
      })
    }
  })
  
  allChecked.value = totalItems > 0 && totalItems === checkedItems
}

/**
 * Handle quantity decrease
 */
const onQuantityMinus = (e) => {
  const storeIndex = e.currentTarget.dataset.storeindex
  const productIndex = e.currentTarget.dataset.productindex
  
  const item = shopCartItemDiscounts.value[storeIndex].shopCartItems[productIndex]
  if (item.prodCount > 1) {
    item.prodCount--
    
    // Update localStorage
    const cartItems = mockData.cartManager.getCartItems()
    const cartItem = cartItems.find(cartItem => cartItem.basketId == item.basketId)
    if (cartItem) {
      cartItem.prodCount = item.prodCount
      mockData.cartManager.saveCartItems(cartItems)
    }
    
    calculateTotalPrice()
  }
}

/**
 * Handle quantity increase
 */
const onQuantityPlus = (e) => {
  const storeIndex = e.currentTarget.dataset.storeindex
  const productIndex = e.currentTarget.dataset.productindex
  
  const item = shopCartItemDiscounts.value[storeIndex].shopCartItems[productIndex]
  item.prodCount++
  
  // Update localStorage
  const cartItems = mockData.cartManager.getCartItems()
  const cartItem = cartItems.find(cartItem => cartItem.basketId == item.basketId)
  if (cartItem) {
    cartItem.prodCount = item.prodCount
    mockData.cartManager.saveCartItems(cartItems)
  }
  
  calculateTotalPrice()
}

/**
 * Calculate total price for selected items
 */
const calculateTotalPrice = () => {
  let total = 0
  
  shopCartItemDiscounts.value.forEach(store => {
    if (store.shopCartItems) {
      store.shopCartItems.forEach(item => {
        if (item.checked) {
          total += item.price * item.prodCount
        }
      })
    }
  })
  
  totalMoney.value = total
  finalMoney.value = total
  subtractMoney.value = 0
}

/**
 * Handle checkout
 */
const onCheckout = () => {
  const selectedItems = []
  
  shopCartItemDiscounts.value.forEach(store => {
    if (store.shopCartItems) {
      store.shopCartItems.forEach(item => {
        if (item.checked) {
          selectedItems.push(item.basketId)
        }
      })
    }
  })
  
  if (selectedItems.length === 0) {
    uni.showToast({
      title: '请选择商品',
      icon: 'none'
    })
    return
  }
  
  uni.setStorageSync('basketIds', JSON.stringify(selectedItems))
  uni.navigateTo({
    url: '/pages/submit-order/submit-order?orderEntry=0'
  })
}

// Legacy function names for compatibility
const onSelectedItem = onProductSelect
const onCountMinus = onQuantityMinus
const onCountPlus = onQuantityPlus
const onSelAll = onSelectAll
const toFirmOrder = onCheckout

// Legacy delete function
const onDelBasket = () => {
  const selectedItems = []
  
  shopCartItemDiscounts.value.forEach(store => {
    if (store.shopCartItems) {
      store.shopCartItems.forEach(item => {
        if (item.checked) {
          selectedItems.push(item.basketId)
        }
      })
    }
  })
  
  if (selectedItems.length === 0) {
    uni.showToast({
      title: '请选择商品',
      icon: 'none'
    })
    return
  }
  
  uni.showModal({
    title: '',
    content: '确认要删除选中的商品吗？',
    confirmColor: '#2196F3',
    success(res) {
      if (res.confirm) {
        mockData.cartManager.removeFromCart(selectedItems)
        loadBasketData()
        uni.showToast({
          title: '删除成功',
          icon: 'success'
        })
      }
    }
  })
}

// Lifecycle hooks
onShow(() => {
  handlePageShow()
})

// Initialize on component mount
handlePageShow()
</script>

<style scoped lang="scss">
@import "./basket.scss";
</style>

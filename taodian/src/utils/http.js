/* eslint-disable no-console */
// 全局请求封装 - 静态演示版本
import mockData from '@/data/mockData.js'
import Fuse  from 'fuse.js'
// Mock API router to handle different endpoints
const mockApiRouter = {
  // Homepage APIs
  '/indexImgs': () => mockData.indexImgs,
  '/shop/notice/topNoticeList': () => mockData.notices,
  '/prod/tag/prodTagList': () => mockData.prodTags,
  '/prod/prodListByTagId': (data) => {
    const tagId = parseInt(data.tagId)
    const size = parseInt(data.size || 10)
    const current = parseInt(data.current || 1)
    
    let products = []
    const tag = mockData.prodTags.find(t => t.id === tagId)
    if (tag && tag.prods) {
      products = tag.prods
    } else {
      // If no specific tag, return some products
      products = mockData.products.slice(0, size)
    }
    
    const start = (current - 1) * size
    const end = start + size
    const records = products.slice(start, end)
    
    return {
      records,
      current,
      size,
      pages: Math.ceil(products.length / size),
      total: products.length
    }
  },

  // Category APIs
  '/category/categoryInfo': (data) => {
    const parentId = data.parentId
    if (!parentId) {
      return mockData.categories
    } else {
      return mockData.subCategories.filter(cat => cat.parentId == parentId)
    }
  },

  // Product APIs
  '/prod/prodInfo': (data) => {
    const prodId = data.prodId
    return mockData.products.find(p => p.prodId === prodId) || null
  },
  '/prod/pageProd': (data) => {
    const categoryId = parseInt(data.categoryId)
    const size = parseInt(data.size || 10)
    const current = parseInt(data.current || 1)
    
    let products = mockData.products.filter(p => p.categoryId === categoryId)
    if (products.length === 0) {
      products = mockData.products // Fallback to all products
    }
    
    const start = (current - 1) * size
    const end = start + size
    const records = products.slice(start, end)
    
    return {
      records,
      current,
      size,
      pages: Math.ceil(products.length / size),
      total: products.length
    }
  },
  '/prod/lastedProdPage': (data) => {
    const size = parseInt(data.size || 10)
    const current = parseInt(data.current || 1)
    const start = (current - 1) * size
    const end = start + size
    const records = mockData.products.slice(start, end)
    
    return {
      records,
      current,
      size,
      pages: Math.ceil(mockData.products.length / size),
      total: mockData.products.length
    }
  },
  '/prod/discountProdList': (data) => {
    const size = parseInt(data.size || 10)
    const current = parseInt(data.current || 1)
    const start = (current - 1) * size
    const end = start + size
    const records = mockData.products.slice(start, end)
    
    return {
      records,
      current,
      size,
      pages: Math.ceil(mockData.products.length / size),
      total: mockData.products.length
    }
  },
  '/prod/moreBuyProdList': (data) => {
    const size = parseInt(data.size || 10)
    const current = parseInt(data.current || 1)
    const start = (current - 1) * size
    const end = start + size
    const records = mockData.products.slice(start, end)
    
    return {
      records,
      current,
      size,
      pages: Math.ceil(mockData.products.length / size),
      total: mockData.products.length
    }
  },

  // Search API - Using Fuse.js for fuzzy search with Chinese and English support
  '/search/searchProdPage': (data) => {
    const prodName = data.prodName || ''
    const size = parseInt(data.size || 10)
    const current = parseInt(data.current || 1)

    let products = mockData.products

    if (prodName.trim()) {
      const keyword = prodName.trim().toLowerCase()

      // Fuse.js fuzzy search (handles typos and approximate matches)
      const fuseOptions = {
        keys: [
          { name: 'prodName', weight: 0.4 },
          { name: 'name_en', weight: 0.3 },
          { name: 'brief', weight: 0.2 },
          { name: 'content', weight: 0.1 }
        ],
        threshold: 1.0,
        distance: 100,
        minMatchCharLength: 1,
        ignoreLocation: true,
        includeScore: true,
        shouldSort: true
      }

      const fuse = new Fuse(mockData.products, fuseOptions)
      const fuseResults = fuse.search(prodName)
      const fuseMatchIds = new Set(fuseResults.map(r => r.item.prodId))

      // Bidirectional substring matching:
      // 1. keyword is contained in product name/name_en (e.g. "T恤" matches "经典白色T恤")
      // 2. product name/name_en is contained in keyword (e.g. "经典白色T恤推荐" matches "经典白色T恤")
      const substringMatches = mockData.products.filter(p => {
        if (fuseMatchIds.has(p.prodId)) return false
        const name = (p.prodName || '').toLowerCase()
        const nameEn = (p.name_en || '').toLowerCase()
        return name.includes(keyword) || keyword.includes(name) ||
               nameEn.includes(keyword) || keyword.includes(nameEn)
      })

      // Merge: Fuse.js results first (sorted by relevance), then substring matches
      products = [...fuseResults.map(r => r.item), ...substringMatches]
    }

    const start = (current - 1) * size
    const end = start + size
    const records = products.slice(start, end)

    return {
      records,
      current,
      size,
      pages: Math.ceil(products.length / size),
      total: products.length
    }
  },

  // Authentication APIs
  '/login': (data) => {
    const { userName, passWord } = data
    const user = mockData.users.find(u => u.userName === userName)
    
    // Use plain text password comparison (no encryption)
    if (user && user.password === passWord) {
      return {
        accessToken: 'mock_token_' + Date.now(),
        expiresIn: 7200,
        userId: user.userId,
        userName: user.userName,
        nickname: user.nickname
      }
    } else {
      throw { code: 'A00001', msg: '用户名或密码错误' }
    }
  },
  '/loginBySms': (data) => {
    const { phone, verificationCode } = data
    
    // For demo, accept any phone number with valid verification code
    // In real implementation, you would verify the SMS code here
    if (phone && verificationCode) {
      // Find user by phone or create a demo user
      let user = mockData.users.find(u => u.phone === phone)
      if (!user) {
        // Create a demo user for SMS login
        user = {
          userId: 'sms_user_' + Date.now(),
          userName: phone,
          phone: phone,
          nickname: '短信用户_' + phone.slice(-4),
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'
        }
        mockData.users.push(user)
      }
      
      return {
        accessToken: 'mock_sms_token_' + Date.now(),
        expiresIn: 7200,
        userId: user.userId,
        userName: user.userName || user.phone,
        nickname: user.nickname,
        phone: user.phone
      }
    } else {
      throw { code: 'A00001', msg: '手机号或验证码错误' }
    }
  },
  '/user/register': (data) => {
    const { userName, passWord } = data
    const existingUser = mockData.users.find(u => u.userName === userName)
    
    if (existingUser) {
      throw { code: 'A00001', msg: '用户名已存在' }
    }
    
    const newUser = {
      userId: 'user_' + Date.now(),
      userName,
      password: passWord, // Store as plain text
      nickname: userName,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
      phone: '',
      email: ''
    }
    mockData.users.push(newUser)
    return true
  },
  '/logOut': () => true,
  '/token/refresh': () => {
    return Date.now() + 7200000 // 2 hours from now
  },

  // Shopping Cart APIs
  '/p/shopCart/prodCount': () => {
    return mockData.cartManager.getTotalCount()
  },
  '/p/shopCart/info': () => {
    // Return the cart structure with current items from localStorage
    const cartItems = mockData.cartManager.getCartItems()
    return [
      {
        shopId: 1,
        shopName: 'Mall4Uni官方店',
        shopCartItemDiscounts: [
          {
            shopCartItems: cartItems
          }
        ]
      }
    ]
  },
  '/p/shopCart/changeItem': (data) => {
    const { prodId, skuId, count, basketId } = data
    
    if (basketId === 0) {
      // Add new item to cart
      const product = mockData.products.find(p => p.prodId === prodId)
      const sku = product?.skuList.find(s => s.skuId === skuId)
      
      if (product && sku) {
        return mockData.cartManager.addToCart(product, sku, count)
      }
      return false
    } else {
      // Update existing item count
      if (count > 0) {
        // Adding to existing count
        return mockData.cartManager.updateItemCount(basketId, count)
                  } else {
        // Subtracting from existing count  
        return mockData.cartManager.updateItemCount(basketId, count)
      }
    }
  },
  '/p/shopCart/deleteItem': (data) => {
    const basketIds = Array.isArray(data) ? data : [data.basketId || data]
    return mockData.cartManager.removeFromCart(basketIds)
  },
  '/p/shopCart/totalPay': (data) => {
    const basketIds = data || []
    return mockData.cartManager.calculateTotal(basketIds)
  },

  // Order APIs
  '/p/order/confirm': (data) => {
    const { basketIds, orderItem, addrId } = data
    let orderItems = []
    
    if (basketIds && basketIds.length > 0) {
      // From cart
      const cartItems = mockData.cartManager.getCartItems()
      orderItems = cartItems.filter(item => basketIds.includes(item.basketId))
    } else if (orderItem) {
      // Direct buy
      const product = mockData.products.find(p => p.prodId === orderItem.prodId)
      const sku = product?.skuList.find(s => s.skuId === orderItem.skuId)
      if (product && sku) {
        orderItems = [{
          prodId: product.prodId,
          prodName: product.prodName,
          skuId: sku.skuId,
          skuName: sku.skuName,
          price: sku.price,
          pic: product.pic,
          prodCount: orderItem.prodCount
        }]
      }
    }
    
    // Calculate totals
    const total = orderItems.reduce((sum, item) => sum + (item.price * item.prodCount), 0)
    const totalCount = orderItems.reduce((sum, item) => sum + item.prodCount, 0)
    
    // Get user address - either the specified one or the default
    const userId = uni.getStorageSync('loginResult')?.userId
    let userAddr = null
    if (addrId && addrId > 0) {
      userAddr = mockData.addresses.find(addr => addr.addrId == addrId)
    } else {
      // Get default address
      userAddr = mockData.addresses.find(addr => addr.userId === userId && addr.isDefault === 1)
      if (!userAddr && mockData.addresses.length > 0) {
        // If no default, get first address for this user
        userAddr = mockData.addresses.find(addr => addr.userId === userId)
      }
    }
    
    return {
      shopCartOrders: [{
        shopId: 1,
        shopName: 'Mall4Uni官方店',
        shopCartItemDiscounts: [{
          shopCartItems: orderItems
        }],
        coupons: [],
        transfee: 0,
        shopReduce: 0
      }],
      total: total,
      actualTotal: total,
      totalCount: totalCount,
      userAddr: userAddr
    }
  },
  '/p/order/submit': (data) => {
    // Submit order and return order numbers
    const userId = uni.getStorageSync('loginResult')?.userId
    const orderNumbers = ['202401' + Date.now()] // Generate a mock order number
    
    // Create a new order record
    const orderData = {
      orderNumber: orderNumbers[0],
      userId: userId,
      status: 0, // 0: unpaid, 1: unshipped, 2: shipped, 3: completed
      createTime: new Date().toISOString().replace('T', ' ').substring(0, 19)
    }
    
    // Add to orders array if it exists
    if (mockData.orders) {
      mockData.orders.push(orderData)
    }
    
    return {
      orderNumbers: orderNumbers
    }
  },
  '/p/order/normalPay': (data) => {
    // Simulate payment success and update order status
    const orderNumbers = data.orderNumbers || []
    
    if (orderNumbers.length > 0 && mockData.orders) {
      orderNumbers.forEach(orderNum => {
        const order = mockData.orders.find(o => o.orderNumber === orderNum)
        if (order) {
          order.status = 1 // Update status to unshipped (paid)
        }
      })
    }
    
    return true
  },
  '/p/myOrder/myOrder': (data) => {
    const userId = uni.getStorageSync('loginResult')?.userId
    const status = parseInt(data.status || 0)
    const current = parseInt(data.current || 1)
    const size = parseInt(data.size || 10)
    const timeFilter = data.timeFilter // 1:近1个月, 3:近3个月, 6:近6个月
    
    // Get orders from mockData
    let orders = mockData.orders.filter(order => order.userId === userId)
    
    // Check if there are custom orders from config
    try {
      const configStr = uni.getStorageSync('app_config')
      if (configStr) {
        const config = JSON.parse(configStr)
        if (config.mockOrders && Array.isArray(config.mockOrders)) {
          // Merge config orders with default orders
          // Filter config orders for current user
          const configOrders = config.mockOrders
            .filter(order => !order.userId || order.userId === userId)
            .map(order => ({
              ...order,
              userId: userId // Ensure userId is set
            }))
          
          // Prepend config orders (they appear first)
          orders = [...configOrders, ...orders]
        }
      }
    } catch (error) {
      console.error('Failed to load orders from config:', error)
    }
    
    // Filter by status if specified
    if (status > 0) {
      orders = orders.filter(order => order.status === status)
    }
    
    // Filter by time if specified
    if (timeFilter) {
      const now = new Date()
      const months = parseInt(timeFilter)
      const filterDate = new Date(now.getFullYear(), now.getMonth() - months, now.getDate())
      
      orders = orders.filter(order => {
        if (!order.createTime) return true
        const orderDate = new Date(order.createTime)
        return orderDate >= filterDate
      })
    }
    
    // Sort by createTime (newest first)
    orders.sort((a, b) => {
      const timeA = a.createTime ? new Date(a.createTime).getTime() : 0
      const timeB = b.createTime ? new Date(b.createTime).getTime() : 0
      return timeB - timeA // 倒序：最新的订单在前
    })
    
    const start = (current - 1) * size
    const end = start + size
    const records = orders.slice(start, end)
    
    return {
      records,
      current,
      size,
      pages: Math.ceil(orders.length / size),
      total: orders.length
    }
  },
  '/p/myOrder/orderCount': () => {
    const userId = uni.getStorageSync('loginResult')?.userId
    let orders = mockData.orders.filter(order => order.userId === userId)
    
    // Check if there are custom orders from config
    try {
      const configStr = uni.getStorageSync('app_config')
      if (configStr) {
        const config = JSON.parse(configStr)
        if (config.mockOrders && Array.isArray(config.mockOrders)) {
          const configOrders = config.mockOrders
            .filter(order => !order.userId || order.userId === userId)
            .map(order => ({
              ...order,
              userId: userId
            }))
          orders = [...configOrders, ...orders]
        }
      }
    } catch (error) {
      console.error('Failed to load orders from config:', error)
    }
    
    // 匹配前端页面期望的字段名
    return {
      unPay: orders.filter(o => o.status === 0 || o.status === 1).length,  // 待付款
      payed: orders.filter(o => o.status === 2).length,  // 待发货
      consignment: orders.filter(o => o.status === 3).length,  // 待收货
      unComment: orders.filter(o => o.status === 5).length  // 已完成（可评价）
    }
  },
  '/p/myOrder/orderDetail': (data) => {
    const orderNumber = data.orderNumber
    const userId = uni.getStorageSync('loginResult')?.userId
    
    // 从mockData和config中查找订单
    let order = mockData.orders.find(o => o.orderNumber === orderNumber && o.userId === userId)
    
    // 如果没找到，尝试从config中查找
    if (!order) {
      try {
        const configStr = uni.getStorageSync('app_config')
        if (configStr) {
          const config = JSON.parse(configStr)
          if (config.mockOrders && Array.isArray(config.mockOrders)) {
            order = config.mockOrders.find(o => o.orderNumber === orderNumber)
          }
        }
      } catch (error) {
        console.error('Failed to load order from config:', error)
      }
    }
    
    if (!order) {
      throw { code: 'A00001', msg: '订单不存在' }
    }
    
    // 获取或生成用户地址
    let userAddr = mockData.addresses.find(addr => addr.userId === userId && addr.isDefault === 1)
    if (!userAddr) {
      userAddr = mockData.addresses.find(addr => addr.userId === userId)
    }
    
    // 如果没有地址，创建一个默认地址
    if (!userAddr) {
      userAddr = {
        addrId: Date.now(),
        userId: userId,
        receiver: '张三',
        mobile: '13800138000',
        province: '广东省',
        city: '深圳市',
        area: '南山区',
        provinceId: 440000,
        cityId: 440300,
        areaId: 440305,
        addr: '科技园南区某某大厦A座1001室',
        isDefault: 1
      }
      mockData.addresses.push(userAddr)
    }
    
    return {
      ...order,
      userAddrDto: userAddr,
      transfee: order.transfee || 0,
      reduceAmount: order.reduceAmount || 0,
      total: order.totalMoney,
      remarks: order.remarks || ''
    }
  },
  '/p/myOrder/cancel/{orderNum}': () => true,
  '/p/myOrder/receipt/{orderNum}': () => true,
  '/p/myOrder/{orderNum}': () => true,

  // Address APIs
  '/p/address/list': () => {
    const userId = uni.getStorageSync('loginResult')?.userId
    return mockData.addresses.filter(addr => addr.userId === userId)
  },
  '/p/address/addrInfo/{addrId}': (data, url) => {
    const addrId = url.split('/').pop()
    return mockData.addresses.find(addr => addr.addrId == addrId)
  },
  '/p/address/addAddr': (data) => {
    const userId = uni.getStorageSync('loginResult')?.userId
    const newAddr = {
      addrId: Date.now(),
      userId: userId,
      receiver: data.receiver,
      mobile: data.mobile,
      province: data.province,
      city: data.city,
      area: data.area,
      provinceId: data.provinceId,
      cityId: data.cityId,
      areaId: data.areaId,
      addr: data.addr,
      isDefault: mockData.addresses.length === 0 ? 1 : 0,
      createTime: new Date().toISOString().replace('T', ' ').substring(0, 19)
    }
    mockData.addresses.push(newAddr)
    return true
  },
  '/p/address/updateAddr': (data) => {
    const addrId = data.addrId
    const addrIndex = mockData.addresses.findIndex(addr => addr.addrId == addrId)
    if (addrIndex > -1) {
      mockData.addresses[addrIndex] = {
        ...mockData.addresses[addrIndex],
        receiver: data.receiver,
        mobile: data.mobile,
        province: data.province,
        city: data.city,
        area: data.area,
        provinceId: data.provinceId,
        cityId: data.cityId,
        areaId: data.areaId,
        addr: data.addr
      }
      return true
    }
    return false
  },
  '/p/address/defaultAddr/{addrId}': (data, url) => {
    const addrId = url.split('/').pop()
    // Set all addresses to non-default first
    mockData.addresses.forEach(addr => {
      addr.isDefault = 0
    })
    // Set the selected address as default
    const addr = mockData.addresses.find(addr => addr.addrId == addrId)
    if (addr) {
      addr.isDefault = 1
    }
    return true
  },
  '/p/address/deleteAddr/{addrId}': (data, url) => {
    const addrId = url.split('/').pop()
    const addrIndex = mockData.addresses.findIndex(addr => addr.addrId == addrId)
    if (addrIndex > -1) {
      mockData.addresses.splice(addrIndex, 1)
      return true
    }
    return false
  },

  // Area APIs
  '/p/area/listByPid': (data) => {
    const pid = parseInt(data.pid)
    return mockData.areas.filter(area => area.pid === pid)
  },

  // User APIs
  '/p/user/collection/count': () => 5,
  '/p/user/collection/isCollection': () => false,
  '/p/user/collection/addOrCancel': () => true,
  '/p/user/collection/prods': (data) => {
    const current = parseInt(data.current || 1)
    const size = parseInt(data.size || 10)
    const start = (current - 1) * size
    const end = start + size
    const records = mockData.products.slice(start, Math.min(end, 3)) // Limit to 3 for demo
    
    return {
      records,
      current,
      size,
      pages: 1,
      total: 3
    }
  },

  // Notice APIs
  '/shop/notice/info/{id}': (data, url) => {
    const id = parseInt(url.split('/').pop())
    return mockData.notices.find(notice => notice.id === id) || mockData.notices[0]
  },

  // Express delivery
  '/delivery/check': () => ({
    expressCompany: '顺丰速运',
    expressNo: 'SF1234567890',
    status: '已签收',
    traces: [
      { time: '2024-08-31 10:00:00', status: '已签收' },
      { time: '2024-08-31 08:00:00', status: '派送中' },
      { time: '2024-08-30 20:00:00', status: '运输中' },
      { time: '2024-08-30 18:00:00', status: '已发货' }
    ]
  })
}

const http = {
  request: async function (params) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 200))
    
    return new Promise((resolve, reject) => {
      try {
        const url = params.url
        const data = params.data || {}
        const method = params.method || 'GET'
        
        console.log('Mock API Call:', method, url, data)
        
        // Handle dynamic URLs with path parameters
        let matchedHandler = null
        let handlerKey = null
        
        // First try exact match
        if (mockApiRouter[url]) {
          matchedHandler = mockApiRouter[url]
          handlerKey = url
        } else {
          // Try pattern matching for dynamic URLs
          for (const [pattern, handler] of Object.entries(mockApiRouter)) {
            if (pattern.includes('{') && url.includes(pattern.split('{')[0])) {
              matchedHandler = handler
              handlerKey = pattern
              break
            }
          }
        }
        
        if (matchedHandler) {
          const result = matchedHandler(data, url)
          const response = {
            code: '00000',
            msg: 'success',
            data: result
          }
          resolve(response)
        } else {
          console.warn('Mock API not implemented for:', url)
          resolve({
            code: '00000',
            msg: 'success',
            data: null
          })
        }
      } catch (error) {
        if (error.code) {
          reject(error)
        } else {
          reject({
            code: 'A00005',
            msg: error.message || 'Mock API error'
          })
        }
      }
    })
  },
  getCartCount: () => {
    if (!uni.getStorageSync('Token')) {
      return
    }
    
    // Use localStorage-based cart count
    const totalCount = mockData.cartManager.getTotalCount()
    
    if (totalCount > 0) {
          uni.setTabBarBadge({
            index: 2,
        text: totalCount + ''
          })
      const appInstance = getApp()
      if (appInstance && appInstance.globalData) {
        appInstance.globalData.totalCartCount = totalCount
      }
        } else {
          uni.removeTabBarBadge({
            index: 2
          })
      const appInstance = getApp()
      if (appInstance && appInstance.globalData) {
        appInstance.globalData.totalCartCount = 0
      }
    }
  },
  onRequestFail: (params, responseData) => {
    console.error('============== 请求异常 ==============')
    console.log('接口地址: ', params.url)
    console.log('异常信息: ', responseData)
    console.error('============== 请求异常 end ==========')
  },
  /**
   * 登录成功后执行
   * @param {Object} result  登录成功返回的数据
   * @param {Object} fn 登录成功后的回调
   */
  loginSuccess: (result, fn) => {
    // 检查result是否有效
    if (!result) {
      console.error('登录结果为空，无法处理登录成功逻辑')
      uni.showToast({
        title: '登录数据异常',
        icon: 'none'
      })
      return
    }
    
    // 检查必要字段
    if (!result.accessToken || !result.expiresIn) {
      console.error('登录结果缺少必要字段:', result)
      uni.showToast({
        title: '登录数据不完整',
        icon: 'none'
      })
      return
    }
    
    console.log('处理登录成功，保存用户信息:', result)
    
  // 保存登陆信息
    uni.setStorageSync('loginResult', result)
    // 保存成功登录标识,token过期判断
    uni.setStorageSync('hadLogin', true)
    const expiresTimeStamp = result.expiresIn * 1000 / 2 + new Date().getTime()
    // 缓存token的过期时间
    uni.setStorageSync('expiresTimeStamp', expiresTimeStamp)

    uni.setStorageSync('Token', result.accessToken) // 把token存入缓存，请求接口数据时要用
    
    console.log('登录状态已保存到本地存储')
    
    // Add all mock products to cart after successful login
    try {
      const addedCount = mockData.cartManager.addAllProductsToCart()
      console.log(`✅ 登录后已自动添加 ${addedCount} 个商品到购物车`)
      
      // Update cart count in tab bar
      http.getCartCount()
      
      // Show success message
      // setTimeout(() => {
      //   uni.showToast({
      //     title: `已添加${addedCount}个商品到购物车`,
      //     icon: 'success',
      //     duration: 2000
      //   })
      // }, 1500) // Show after login success toast
      
    } catch (error) {
      console.error('添加商品到购物车时出错:', error)
    }
    
    if (fn) {
      fn()
    }
  }
}
export default http

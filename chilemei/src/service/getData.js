/**
 * 数据服务层 - 所有API调用均使用本地Mock数据
 */

import { mockShops, mockMenus, mockCategories, mockRatings, mockAddresses, mockUser } from '../mock-data'
import { getStore, setStore } from '../config/mUtils'

// ============ 模糊匹配 ============

/**
 * 判断 a 的每个非空格字符是否按顺序出现在 b 中
 */
function isSubsequence(a, b) {
  let bi = 0
  for (let ai = 0; ai < a.length; ai++) {
    if (a[ai] === ' ') continue
    const found = b.indexOf(a[ai], bi)
    if (found < 0) return false
    bi = found + 1
  }
  return true
}

/**
 * 模糊匹配（双向）：
 * - 包含匹配：text.includes(keyword) 或 keyword.includes(text)
 * - 子序列匹配：keyword 是 text 的子序列，或 text 是 keyword 的子序列
 * 例如 "宫鸡丁" 匹配 "宫保鸡丁"，"宫保鸡丁套餐" 也匹配 "宫保鸡丁"
 */
function fuzzyMatch(text, keyword) {
  if (!text || !keyword) return false
  const t = text.toLowerCase()
  const k = keyword.toLowerCase()
  if (t.includes(k) || k.includes(t)) return true
  return isSubsequence(k, t) || isSubsequence(t, k)
}

// ============ 首页相关 ============

export const cityGuess = () => Promise.resolve({
  pinyin: 'beijing', is_map: true, longitude: 116.36867,
  latitude: 40.10038, sort: 1, area_code: '010', abbr: 'bj', name: '北京', id: 1
})

export const msiteFoodTypes = () => Promise.resolve(mockCategories)

export const msiteAddress = () => Promise.resolve({ name: '北京市朝阳区建国路88号' })

// ============ 商铺列表相关 ============

export const shopList = (latitude, longitude, offset = 0, restaurant_category_id = '', restaurant_category_ids = '', order_by = '', delivery_mode = '', support_ids = []) => {
  let list = [...mockShops]
  if (order_by === '2') {
    list.sort((a, b) => b.rating - a.rating)
  } else if (order_by === '3') {
    list.sort((a, b) => a.float_minimum_order_amount - b.float_minimum_order_amount)
  }
  const start = offset
  const end = offset + 20
  const records = list.slice(start, end)
  return Promise.resolve({ records, total: list.length })
}

export const searchRestaurant = (keyword) => {
  const results = mockShops.filter(shop =>
    fuzzyMatch(shop.name, keyword) ||
    fuzzyMatch(shop.category, keyword) ||
    fuzzyMatch(shop.name_en, keyword)
  )
  return Promise.resolve(results)
}

export const searchGoods = (keyword) => {
  const kw = keyword.toLowerCase()
  const results = []
  const shopMap = {}
  mockShops.forEach(s => { shopMap[s.id] = s })
  Object.keys(mockMenus).forEach(shopId => {
    const categories = mockMenus[shopId]
    if (!Array.isArray(categories)) return
    categories.forEach(cat => {
      if (!Array.isArray(cat.foods)) return
      cat.foods.forEach(food => {
        if (
          fuzzyMatch(food.name, kw) ||
          fuzzyMatch(food.description, kw) ||
          fuzzyMatch(food.name_en, kw)
        ) {
          const shop = shopMap[shopId]
          results.push({
            ...food,
            category_id: cat.id,
            shop_id: Number(shopId),
            shop_name: shop ? shop.name : '',
            shop_image: shop ? shop.image_path : '',
            shop_rating: shop ? shop.rating : 0,
          })
        }
      })
    })
  })
  return Promise.resolve(results)
}

// ============ 商铺详情相关 ============

export const shopDetails = (shopid) => {
  const shop = mockShops.find(s => s.id == shopid)
  return Promise.resolve(shop || mockShops[0])
}

export const foodMenu = (restaurant_id) => {
  const menu = mockMenus[restaurant_id] || mockMenus[1]
  return Promise.resolve(menu)
}

// ============ 评价相关 ============

export const getRatingList = (shopid, offset = 0) => {
  const shopRating = mockRatings[shopid] || mockRatings.default
  const start = offset
  const end = offset + 10
  return Promise.resolve(shopRating.list.slice(start, end))
}

export const ratingScores = (shopid) => {
  const shopRating = mockRatings[shopid] || mockRatings.default
  return Promise.resolve(shopRating.scores)
}

export const ratingTags = (shopid) => {
  const shopRating = mockRatings[shopid] || mockRatings.default
  return Promise.resolve(shopRating.tags)
}

// ============ 订单相关 ============

function getOrders() {
  const data = getStore('demo_orders')
  return data ? JSON.parse(data) : []
}

function saveOrders(orders) {
  setStore('demo_orders', orders)
}

let orderIdCounter = parseInt(getStore('demo_order_id_counter') || '1000')

export const checkout = (shopid) => {
  const cartId = 'cart_' + Date.now()
  return Promise.resolve(cartId)
}

export const getRemark = () => {
  return Promise.resolve([
    { name: '不要辣' }, { name: '少放盐' }, { name: '多加醋' },
    { name: '不要香菜' }, { name: '米饭多一点' }, { name: '请提供餐具' },
  ])
}

export const placeOrders = (orderInfo) => {
  orderIdCounter++
  setStore('demo_order_id_counter', orderIdCounter.toString())
  const orderId = orderIdCounter
  const order = {
    id: orderId, status: 'pending',
    created_at: new Date().toLocaleString('zh-CN'), timestamp: Date.now(),
    shop_id: orderInfo.shop_id, shop_name: orderInfo.shop_name || '',
    foods: orderInfo.foods || [], total_price: orderInfo.total_price || 0,
    delivery_fee: orderInfo.delivery_fee || 0, packing_fee: orderInfo.packing_fee || 0,
    remark: orderInfo.remark || '', invoice: orderInfo.invoice || '',
    address: orderInfo.address || '', phone: orderInfo.phone || '',
    contact_name: orderInfo.contact_name || '', address_id: orderInfo.address_id,
  }
  const orders = getOrders()
  orders.unshift(order)
  saveOrders(orders)
  return Promise.resolve(order)
}

export const getOrderList = () => {
  const orders = getOrders()
  return Promise.resolve(orders)
}

export const getOrderDetail = (orderid) => {
  const orders = getOrders()
  const order = orders.find(o => String(o.id) === String(orderid))
  return Promise.resolve(order || null)
}

export const finishOrder = (user_id, orderid) => {
  const orders = getOrders()
  const order = orders.find(o => o.id == orderid)
  if (order) { order.status = 4; order.status_text = '已完成'; saveOrders(orders) }
  return Promise.resolve({ status: 1, message: '订单已完成' })
}

export const updateOrderStatus = (orderid, status, paymentMethod) => {
  const orders = getOrders()
  const order = orders.find(o => String(o.id) === String(orderid))
  if (order) { order.status = status; if (paymentMethod) order.payment_method = paymentMethod; saveOrders(orders) }
  return Promise.resolve({ status: 1 })
}

// ============ 地址相关 ============

export const getAddressList = () => {
  const customAddresses = getStore('demo_addresses')
  if (customAddresses) { return Promise.resolve(JSON.parse(customAddresses)) }
  return Promise.resolve([...mockAddresses])
}

export const postAddAddress = (addrInfo) => {
  const addresses = JSON.parse(getStore('demo_addresses') || JSON.stringify(mockAddresses))
  const newAddr = { id: Date.now(), address: addrInfo.address || '', name: addrInfo.name || '', phone: addrInfo.phone || '', tag: addrInfo.tag || '' }
  addresses.push(newAddr)
  setStore('demo_addresses', addresses)
  return Promise.resolve(newAddr)
}

export const deleteAddress = (userid, addressid) => {
  const addresses = JSON.parse(getStore('demo_addresses') || JSON.stringify(mockAddresses))
  const filtered = addresses.filter(a => a.id != addressid)
  setStore('demo_addresses', filtered)
  return Promise.resolve({ status: 1 })
}

// ============ 用户相关 ============

export const getUser = () => { return Promise.resolve({ ...mockUser }) }

export const getService = () => {
  return Promise.resolve([
    { id: 1, name: '账户相关', detail: [
      { question: '如何修改收货地址？', answer: '在"我的"页面点击头像，进入个人信息，选择地址管理即可修改。' },
    ]},
    { id: 2, name: '订单相关', detail: [
      { question: '订单如何取消？', answer: '在订单详情页面点击取消订单按钮。' },
    ]},
  ])
}

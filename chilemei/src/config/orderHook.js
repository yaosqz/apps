/**
 * 订单完成后的外部通知钩子
 */

const HOOK_CONFIG = {
  apiUrl: 'http://10.0.2.2:6800/app/chilemei/callback',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  enableLog: true,
  timeout: 10000,
}

export async function notifyOrderComplete(orderInfo) {
  const payload = {
    device: 'emulator-5554',
    callback_data: {
      event: 'order_completed',
      timestamp: Date.now(),
      order: {
        orderId: orderInfo.orderId,
        totalPrice: orderInfo.totalPrice,
        deliveryFee: orderInfo.deliveryFee || 0,
        packingFee: orderInfo.packingFee || 0,
        foods: orderInfo.foods,
        receiver: orderInfo.contactName || '',
        mobile: orderInfo.phone || '',
        address: orderInfo.address,
        shopName: orderInfo.shopName,
        shopId: orderInfo.shopId,
        remark: orderInfo.remark || '',
        paymentMethod: orderInfo.paymentMethod || '在线支付',
        orderTime: orderInfo.timestamp || Date.now(),
        status: orderInfo.status || 'paid',
        invoice: orderInfo.invoice || '',
        addressId: orderInfo.addressId || '',
      }
    }
  }

  if (HOOK_CONFIG.enableLog) {
    console.log('[OrderHook] 订单完成通知:', JSON.stringify(payload, null, 2))
  }

  if (!HOOK_CONFIG.apiUrl) {
    if (HOOK_CONFIG.enableLog) {
      console.log('[OrderHook] 未配置外部API地址(apiUrl)，跳过HTTP通知')
    }
    return { success: true, skipped: true, payload }
  }

  return new Promise((resolve) => {
    uni.request({
      url: HOOK_CONFIG.apiUrl,
      method: HOOK_CONFIG.method,
      header: HOOK_CONFIG.headers,
      data: payload,
      timeout: HOOK_CONFIG.timeout,
      success: (res) => {
        const result = {
          success: res.statusCode >= 200 && res.statusCode < 300,
          status: res.statusCode,
          payload,
          responseData: res.data,
        }
        if (HOOK_CONFIG.enableLog) {
          console.log('[OrderHook] 通知结果:', result)
        }
        resolve(result)
      },
      fail: (err) => {
        const result = {
          success: false,
          error: err.errMsg,
          payload,
        }
        if (HOOK_CONFIG.enableLog) {
          console.error('[OrderHook] 通知失败:', err.errMsg)
        }
        resolve(result)
      }
    })
  })
}

export function updateHookConfig(newConfig) {
  Object.assign(HOOK_CONFIG, newConfig)
  if (HOOK_CONFIG.enableLog) {
    console.log('[OrderHook] 配置已更新:', HOOK_CONFIG)
  }
}

export function getHookConfig() {
  return { ...HOOK_CONFIG }
}

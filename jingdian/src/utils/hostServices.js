/**
 * Host Machine Services
 * 
 * Services provided by the host machine (Android emulator host)
 * Base URL: http://10.0.2.2:6800
 */

const HOST_BASE_URL = 'http://10.0.2.2:6800'

/**
 * Send SMS message to device
 * @param {Object} params - SMS parameters
 * @param {string} params.device - Device ID (e.g., 'emulator-5554')
 * @param {string} params.sender - Sender phone number
 * @param {string} params.message - SMS message content
 * @param {number} timeout - Request timeout in milliseconds (default: 10000)
 * @returns {Promise} Response from the SMS service
 */
export const sendSMS = async (params, timeout = 10000) => {
  const { device, sender, message } = params

  // Create timeout Promise
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error('REQUEST_TIMEOUT'))
    }, timeout)
  })

  // Create request Promise
  const requestPromise = uni.request({
    url: `${HOST_BASE_URL}/sms`,
    method: 'POST',
    header: {
      'Content-Type': 'application/json'
    },
    data: {
      device: device || 'emulator-5554', // Default device ID
      sender: sender || '+861234123',
      message: message
    }
  })

  // Use Promise.race to implement timeout control
  return Promise.race([requestPromise, timeoutPromise])
}

/**
 * Save task callback data
 * @param {Object} params - Task callback parameters
 * @param {string} params.device - Device ID
 * @param {Object} params.callback_data - Callback data object
 * @returns {Promise} Response from the task callback service
 */
export const saveTaskCallback = async (params) => {
  const { device, callback_data } = params

  return uni.request({
    url: `${HOST_BASE_URL}/app/jingdian/callback`,
    method: 'POST',
    header: {
      'Content-Type': 'application/json'
    },
    data: {
      device: device || 'emulator-5554',
      callback_data: callback_data
    }
  })
}

export default {
  sendSMS,
  saveTaskCallback
}


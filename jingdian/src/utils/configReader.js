/**
 * Config Reader
 * 
 * Fetch config from host service endpoint
 * Override default settings if config exists
 */

const HOST_BASE_URL = 'http://10.0.2.2:6800'

/**
 * Read config from host service
 * @param {number} timeout - Request timeout in milliseconds (default: 5000)
 * @returns {Promise<Object>} Config object or null if request fails
 */
export const readConfig = (timeout = 5000) => {
  return new Promise((resolve) => {
    // Create timeout Promise
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => {
        reject(new Error('REQUEST_TIMEOUT'))
      }, timeout)
    })

    // Create request Promise
    const requestPromise = uni.request({
      url: `${HOST_BASE_URL}/app/jingdian/config`,
      method: 'GET',
      header: {
        'Content-Type': 'application/json'
      }
    })

    // Use Promise.race to implement timeout control
    Promise.race([requestPromise, timeoutPromise])
      .then((response) => {
        if (response && response.data) {
          console.log('Config loaded from host service:', response.data)
          resolve(response.data)
        } else {
          console.log('No config data received from host service')
          resolve(null)
        }
      })
      .catch((error) => {
        console.log('Failed to fetch config from host service:', error.message || error)
        resolve(null)
      })
  })
}

/**
 * Get merged config with defaults
 * @param {Object} defaultConfig - Default configuration
 * @returns {Promise<Object>} Merged configuration
 */
export const getMergedConfig = async (defaultConfig = {}) => {
  const fileConfig = await readConfig()
  
  if (!fileConfig) {
    return defaultConfig
  }
  
  // Merge configs, file config takes precedence
  return {
    ...defaultConfig,
    ...fileConfig
  }
}

/**
 * Get specific config value
 * @param {string} key - Config key
 * @param {any} defaultValue - Default value if key doesn't exist
 * @returns {Promise<any>} Config value
 */
export const getConfigValue = async (key, defaultValue = null) => {
  const config = await readConfig()
  
  if (!config || !(key in config)) {
    return defaultValue
  }
  
  return config[key]
}

/**
 * Get mock orders from config
 * @returns {Promise<Array>} Array of mock orders or empty array
 */
export const getMockOrders = async () => {
  const config = await readConfig()
  
  if (!config || !config.mockOrders || !Array.isArray(config.mockOrders)) {
    return []
  }
  
  return config.mockOrders
}

/**
 * Check if splash ad is enabled
 * @returns {Promise<boolean>} True if splash ad should be shown
 */
export const isSplashAdEnabled = async () => {
  const config = await readConfig()
  
  if (!config) {
    return false
  }
  
  return config.showSplashAd === true || config.enableSplashAd === true
}

/**
 * Get splash ad config
 * @returns {Promise<Object|null>} Splash ad configuration or null
 */
export const getSplashAdConfig = async () => {
  const config = await readConfig()
  
  if (!config || !config.splashAd) {
    return null
  }
  
  return config.splashAd
}

/**
 * Check if login is required
 * @returns {Promise<boolean>} True if login is required (default: true)
 */
export const isLoginRequired = async () => {
  const config = await readConfig()
  
  if (!config) {
    return true // Default to requiring login
  }
  
  return config.requireLogin !== false // Default to true if not specified
}

/**
 * Get default user ID for auto-login
 * @returns {Promise<string>} Default user ID (default: "mashu001")
 */
export const getDefaultUserId = async () => {
  const config = await readConfig()
  
  if (!config || !config.defaultUserId) {
    return 'mashu001'
  }
  
  return config.defaultUserId
}

/**
 * Get login configuration
 * @returns {Promise<Object>} Login configuration object
 */
export const getLoginConfig = async () => {
  const config = await readConfig()
  
  return {
    requireLogin: config?.requireLogin !== false, // Default to true
    defaultUserId: config?.defaultUserId || 'mashu001'
  }
}

export default {
  readConfig,
  getMergedConfig,
  getConfigValue,
  getMockOrders,
  isSplashAdEnabled,
  getSplashAdConfig,
  isLoginRequired,
  getDefaultUserId,
  getLoginConfig
}


import config from '@/config/index.js'

const request = (options) => {
  return new Promise((resolve, reject) => {
    const token = uni.getStorageSync('token')
    
    const fullUrl = config.BASE_URL + config.API_PREFIX + options.url
    console.log('发起请求:', {
      url: fullUrl,
      method: options.method,
      data: options.data,
      hasToken: !!token
    })
    
    uni.request({
      url: fullUrl,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      },
      success: (res) => {
        console.log('请求成功:', {
          url: fullUrl,
          statusCode: res.statusCode,
          data: res.data,
          dataType: typeof res.data,
          dataKeys: res.data ? Object.keys(res.data) : []
        })
        if (res.statusCode === 200) {
          if (res.data.success === true) {
            console.log('请求成功，返回数据:', res.data.data)
            resolve(res.data)
          } else {
            uni.showToast({
              title: res.data.message || '请求失败',
              icon: 'none'
            })
            reject(res.data)
          }
        } else if (res.statusCode === 401) {
          uni.removeStorageSync('token')
          uni.removeStorageSync('userInfo')
          uni.showToast({
            title: '登录已过期，请重新登录',
            icon: 'none'
          })
          setTimeout(() => {
            uni.navigateTo({
              url: '/pages/login/login'
            })
          }, 1500)
          reject(res)
        } else {
          uni.showToast({
            title: `网络请求失败: ${res.statusCode}`,
            icon: 'none'
          })
          reject(res)
        }
      },
      fail: (err) => {
        console.error('请求失败:', {
          url: fullUrl,
          method: options.method,
          data: options.data,
          error: err,
          errMsg: err.errMsg
        })
        uni.showToast({
          title: `网络连接失败: ${err.errMsg || '未知错误'}`,
          icon: 'none',
          duration: 3000
        })
        reject(err)
      }
    })
  })
}

export default request
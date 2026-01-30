<template>
  <view class="container">
    <view class="header">
      <text class="title">学生社团管理</text>
      <text class="subtitle">注册账号</text>
    </view>
    
    <view class="form">
      <view class="form-item">
        <uni-easyinput 
          v-model="formData.username" 
          placeholder="请输入用户名"
          :clearable="true"
        ></uni-easyinput>
      </view>
      
      <view class="form-item">
        <uni-easyinput 
          v-model="formData.password" 
          placeholder="请输入密码"
          type="password"
          :clearable="true"
          :passwordIcon="true"
        ></uni-easyinput>
      </view>
      
      <view class="form-item">
        <uni-easyinput 
          v-model="formData.confirmPassword" 
          placeholder="请确认密码"
          type="password"
          :clearable="true"
          :passwordIcon="true"
        ></uni-easyinput>
      </view>
      
      <view class="form-item">
        <text class="label">角色</text>
        <view class="role-selector">
          <view class="role-item" :class="{ active: formData.role === 'STUDENT' }" @click="formData.role = 'STUDENT'">
            <text class="role-text">学生</text>
          </view>
          <!-- <view class="role-item disabled">
            <text class="role-text">管理员</text>
          </view> -->
        </view>
      </view>
      
      <button class="register-btn" @click="handleRegister" :loading="loading">注册</button>
      
      <view class="login-link">
        <text>已有账号？</text>
        <text class="link" @click="goToLogin">立即登录</text>
      </view>
    </view>
  </view>
</template>

<script>
import { register, login, getUserInfo } from '@/api/index.js'

export default {
  data() {
    return {
      formData: {
        username: '',
        password: '',
        confirmPassword: '',
        role: 'STUDENT'
      },
      loading: false
    }
  },
  
  methods: {
    async handleRegister() {
      if (!this.formData.username || !this.formData.password || !this.formData.confirmPassword) {
        uni.showToast({
          title: '请填写完整信息',
          icon: 'none'
        })
        return
      }
      
      if (this.formData.password !== this.formData.confirmPassword) {
        uni.showToast({
          title: '两次密码不一致',
          icon: 'none'
        })
        return
      }
      
      if (this.formData.password.length < 6) {
        uni.showToast({
          title: '密码长度不能少于6位',
          icon: 'none'
        })
        return
      }
      
      this.loading = true
      try {
        const res = await register({
          username: this.formData.username,
          password: this.formData.password,
          role: this.formData.role
        })
        
        if (res.success === true || res.success === 'true') {
          uni.showToast({
            title: '注册成功，正在登录...',
            icon: 'success'
          })
          
          try {
            const loginRes = await login({
              username: this.formData.username,
              password: this.formData.password
            })
            
            console.log('自动登录响应:', loginRes)
            
            if (loginRes.success === true) {
              uni.setStorageSync('token', loginRes.data.token)
              
              try {
                const userInfoRes = await getUserInfo(loginRes.data.user_id)
                console.log('获取用户信息响应:', userInfoRes)
                
                if (userInfoRes.success === true) {
                  uni.setStorageSync('userInfo', userInfoRes.data)
                  
                  uni.showToast({
                    title: '登录成功',
                    icon: 'success'
                  })
                  
                  setTimeout(() => {
                    uni.switchTab({
                      url: '/pages/clubs/clubs'
                    })
                  }, 1500)
                } else {
                  uni.showToast({
                    title: '获取用户信息失败',
                    icon: 'none'
                  })
                  setTimeout(() => {
                    uni.navigateBack()
                  }, 1500)
                }
              } catch (error) {
                console.error('获取用户信息失败', error)
                uni.showToast({
                  title: '获取用户信息失败',
                  icon: 'none'
                })
                setTimeout(() => {
                  uni.navigateBack()
                }, 1500)
              }
            } else {
              uni.showToast({
                title: '自动登录失败',
                icon: 'none'
              })
              setTimeout(() => {
                uni.navigateBack()
              }, 1500)
            }
          } catch (error) {
            console.error('自动登录失败', error)
            uni.showToast({
              title: '注册成功，请登录',
              icon: 'success'
            })
            setTimeout(() => {
              uni.navigateBack()
            }, 1500)
          }
        } else {
          uni.showToast({
            title: res.message || '注册失败',
            icon: 'none',
            duration: 2000
          })
        }
      } catch (error) {
        let errorMessage = '注册失败，请重试'
        
        if (error.data && error.data.message) {
          errorMessage = error.data.message
        } else if (error.statusCode) {
          errorMessage = `网络请求失败: ${error.statusCode}`
        } else if (error.message) {
          errorMessage = error.message
        }
        
        uni.showToast({
          title: errorMessage,
          icon: 'none',
          duration: 2000
        })
      } finally {
        this.loading = false
      }
    },
    
    goToLogin() {
      uni.navigateTo({
        url: '/pages/login/login'
      })
    }
  }
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  padding: 40rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.header {
  text-align: center;
  margin-top: 100rpx;
  margin-bottom: 60rpx;
}

.title {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 20rpx;
}

.subtitle {
  display: block;
  font-size: 32rpx;
  color: rgba(255, 255, 255, 0.8);
}

.form {
  background: #fff;
  border-radius: 20rpx;
  padding: 60rpx 40rpx;
  box-shadow: 0 10rpx 40rpx rgba(0, 0, 0, 0.1);
}

.form-item {
  margin-bottom: 30rpx;
}

.label {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 20rpx;
  font-weight: bold;
}

.role-selector {
  display: flex;
  gap: 20rpx;
}

.role-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20rpx;
  border: 2rpx solid #e0e0e0;
  border-radius: 12rpx;
  transition: all 0.3s;
}

.role-item.active {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.1);
}

.role-item.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: #f5f5f5;
}

.role-text {
  font-size: 28rpx;
  color: #333;
}

.role-item.active .role-text {
  color: #667eea;
  font-weight: bold;
}

.register-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  font-size: 32rpx;
  border: none;
  border-radius: 44rpx;
  margin-top: 40rpx;
}

.login-link {
  text-align: center;
  margin-top: 40rpx;
  font-size: 28rpx;
  color: #666;
}

.link {
  color: #667eea;
  margin-left: 10rpx;
}
</style>
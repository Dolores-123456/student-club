<template>
  <view class="container">
    <image class="bg-image" src="/static/bg_login.jpg"></image>
    <view class="overlay"></view>
    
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
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.bg-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 240, 220, 0.3);
  z-index: 1;
}

.header {
  text-align: center;
  margin-bottom: 80rpx;
  z-index: 2;
}

.title {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 20rpx;
  text-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.3);
}

.subtitle {
  display: block;
  font-size: 32rpx;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.3);
}

.form {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24rpx;
  padding: 60rpx 40rpx;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 600rpx;
  z-index: 2;
  backdrop-filter: blur(10rpx);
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
  cursor: pointer;
}

.role-item:hover {
  border-color: #4facfe;
}

.role-item.active {
  border-color: #4facfe;
  background: rgba(79, 172, 254, 0.1);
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
  color: #4facfe;
  font-weight: bold;
}

.register-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  background: linear-gradient(135deg, #ffb347, #ffcc80);
  color: #fff;
  font-size: 32rpx;
  border: none;
  border-radius: 44rpx;
  margin-top: 40rpx;
  box-shadow: 0 10rpx 30rpx rgba(255, 179, 71, 0.3);
  transition: all 0.3s ease;
}

.register-btn:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 15rpx 40rpx rgba(255, 179, 71, 0.4);
}

.login-link {
  text-align: center;
  margin-top: 40rpx;
  font-size: 28rpx;
  color: #666;
}

.link {
  color: #4facfe;
  margin-left: 10rpx;
  text-decoration: none;
  font-weight: 500;
}
</style>
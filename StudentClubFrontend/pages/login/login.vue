<template>
  <view class="container">
    <view class="header">
      <text class="title">学生社团管理</text>
      <text class="subtitle">欢迎登录</text>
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
      
      <button class="login-btn" @click="handleLogin" :loading="loading">登录</button>
      
      <view class="register-link">
        <text>还没有账号？</text>
        <text class="link" @click="goToRegister">立即注册</text>
      </view>
    </view>
  </view>
</template>

<script>
import { login, getUserInfo } from '@/api/index.js'

export default {
  data() {
    return {
      formData: {
        username: '',
        password: ''
      },
      loading: false
    }
  },
  
  methods: {
    async handleLogin() {
      if (!this.formData.username || !this.formData.password) {
        uni.showToast({
          title: '请输入用户名和密码',
          icon: 'none'
        })
        return
      }
      
      this.loading = true
      try {
        const res = await login({
          username: this.formData.username,
          password: this.formData.password
        })
        console.log('登录响应:', res)
        
        if (res.success) {
          console.log('保存 token:', res.data.token)
          
          uni.setStorageSync('token', res.data.token)
          
          try {
            const userInfoRes = await getUserInfo(res.data.user_id)
            console.log('获取用户信息响应:', userInfoRes)
            
            if (userInfoRes.success) {
              console.log('保存 userInfo:', userInfoRes.data)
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
            }
          } catch (error) {
            console.error('获取用户信息失败', error)
            uni.showToast({
              title: '获取用户信息失败',
              icon: 'none'
            })
          }
        } else {
          uni.showToast({
            title: res.message || '登录失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('登录失败', error)
        uni.showToast({
          title: '登录失败，请重试',
          icon: 'none'
        })
      } finally {
        this.loading = false
      }
    },
    
    goToRegister() {
      uni.navigateTo({
        url: '/pages/register/register'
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
  margin-top: 120rpx;
  margin-bottom: 80rpx;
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

.login-btn {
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

.register-link {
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
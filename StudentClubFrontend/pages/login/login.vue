<template>
  <view class="container">
    <image class="bg-image" src="/static/bg_login.jpg"></image>
    <view class="overlay"></view>
    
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
      
      <view class="forgot-link">
        <text class="link" @click="showResetModal = true">忘记密码？</text>
      </view>
    </view>
    
    <uni-popup ref="resetPopup" type="center" :mask-click="false">
      <view class="reset-modal">
        <view class="modal-title">重置密码</view>
        
        <view class="form-item">
          <uni-easyinput 
            v-model="resetForm.username" 
            placeholder="请输入用户名"
            :clearable="true"
          ></uni-easyinput>
        </view>
        
        <view class="form-item">
          <uni-easyinput 
            v-model="resetForm.userId" 
            placeholder="请输入用户ID"
            type="number"
            :clearable="true"
          ></uni-easyinput>
        </view>
        
        <view class="form-item">
          <uni-easyinput 
            v-model="resetForm.newPassword" 
            placeholder="请输入新密码"
            type="password"
            :clearable="true"
            :passwordIcon="true"
          ></uni-easyinput>
        </view>
        
        <view class="form-item">
          <uni-easyinput 
            v-model="resetForm.confirmPassword" 
            placeholder="请再次输入新密码"
            type="password"
            :clearable="true"
            :passwordIcon="true"
          ></uni-easyinput>
        </view>
        
        <view class="modal-btns">
          <button class="cancel-btn" @click="closeResetModal">取消</button>
          <button class="confirm-btn" @click="handleResetPassword" :loading="resetLoading">确认</button>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script>
import { login, getUserInfo, resetPassword } from '@/api/index.js'

export default {
  data() {
    return {
      formData: {
        username: '',
        password: ''
      },
      loading: false,
      showResetModal: false,
      resetForm: {
        username: '',
        userId: '',
        newPassword: '',
        confirmPassword: ''
      },
      resetLoading: false
    }
  },
  
  watch: {
    showResetModal(val) {
      if (val) {
        this.$refs.resetPopup.open()
      } else {
        this.$refs.resetPopup.close()
      }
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
        const errorMsg = error.data?.message || error.message || '登录失败，请重试'
        uni.showToast({
          title: errorMsg,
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
    },
    
    closeResetModal() {
      this.showResetModal = false
      this.resetForm = {
        username: '',
        userId: '',
        newPassword: '',
        confirmPassword: ''
      }
    },
    
    async handleResetPassword() {
      if (!this.resetForm.username) {
        uni.showToast({
          title: '请输入用户名',
          icon: 'none'
        })
        return
      }
      
      if (!this.resetForm.userId) {
        uni.showToast({
          title: '请输入用户ID',
          icon: 'none'
        })
        return
      }
      
      if (!this.resetForm.newPassword) {
        uni.showToast({
          title: '请输入新密码',
          icon: 'none'
        })
        return
      }
      
      if (!this.resetForm.confirmPassword) {
        uni.showToast({
          title: '请再次输入新密码',
          icon: 'none'
        })
        return
      }
      
      if (this.resetForm.newPassword !== this.resetForm.confirmPassword) {
        uni.showToast({
          title: '两次输入的密码不一致',
          icon: 'none'
        })
        return
      }
      
      this.resetLoading = true
      try {
        const res = await resetPassword({
          username: this.resetForm.username,
          user_id: Number(this.resetForm.userId),
          new_password: this.resetForm.newPassword
        })
        
        if (res.success) {
          uni.showToast({
            title: '密码重置成功',
            icon: 'success'
          })
          this.closeResetModal()
        } else {
          uni.showToast({
            title: res.message || '密码重置失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('密码重置失败', error)
        uni.showToast({
          title: '密码重置失败，请重试',
          icon: 'none'
        })
      } finally {
        this.resetLoading = false
      }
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

.login-btn {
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

.login-btn:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 15rpx 40rpx rgba(255, 179, 71, 0.4);
}

.register-link {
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

.forgot-link {
  text-align: center;
  margin-top: 20rpx;
  font-size: 28rpx;
}

.reset-modal {
  width: 600rpx;
  background: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.15);
}

.modal-title {
  font-size: 36rpx;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40rpx;
  color: #333;
}

.modal-btns {
  display: flex;
  justify-content: space-between;
  margin-top: 40rpx;
}

.cancel-btn {
  width: 45%;
  height: 80rpx;
  line-height: 80rpx;
  background: #f5f5f5;
  color: #666;
  font-size: 28rpx;
  border: none;
  border-radius: 40rpx;
  transition: all 0.3s ease;
}

.cancel-btn:hover {
  background: #e8e8e8;
}

.confirm-btn {
  width: 45%;
  height: 80rpx;
  line-height: 80rpx;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #fff;
  font-size: 28rpx;
  border: none;
  border-radius: 40rpx;
  transition: all 0.3s ease;
}

.confirm-btn:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 10rpx 30rpx rgba(79, 172, 254, 0.3);
}
</style>

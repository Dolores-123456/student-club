<template>
  <view class="container">
    <view class="header">
      <view class="avatar">
        <text class="avatar-text">{{ userInfo.nickname ? userInfo.nickname.charAt(0) : 'U' }}</text>
      </view>
      <view class="info">
        <text class="username">{{ userInfo.username || '未登录' }}</text>
        <text class="role">{{ userInfo.role || '' }}</text>
      </view>
    </view>
    
    <view class="menu-list">
      <view class="menu-item" @click="goToLogin" v-if="!isLogin">
        <uni-icons type="person" size="20" color="#666"></uni-icons>
        <text class="menu-text">登录</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @click="goToRegister" v-if="!isLogin">
        <uni-icons type="compose" size="20" color="#666"></uni-icons>
        <text class="menu-text">注册</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @click="goToClubStatistics" v-if="isLogin && isAdmin">
        <uni-icons type="bars" size="20" color="#666"></uni-icons>
        <text class="menu-text">社团统计分析</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @click="goToActivityStatistics" v-if="isLogin && isAdmin">
        <uni-icons type="flag" size="20" color="#666"></uni-icons>
        <text class="menu-text">活动统计分析</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @click="refreshUserInfo" v-if="isLogin">
        <uni-icons type="refresh" size="20" color="#666"></uni-icons>
        <text class="menu-text">刷新个人信息</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @click="logout" v-if="isLogin">
        <text class="menu-text">退出登录</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>
    
    <view class="version">
      <text>学生社团管理系统 v1.0.0</text>
    </view>
  </view>
</template>

<script>
import { getUserInfo } from '@/api/index.js'

export default {
  data() {
    return {
      userInfo: {},
      isLogin: false
    }
  },
  
  computed: {
    isAdmin() {
      return this.userInfo && (this.userInfo.role === 'ADMIN' || this.userInfo.role === 'ROLE_ADMIN')
    }
  },
  
  onShow() {
    this.checkLoginStatus()
  },
  
  methods: {
    checkLoginStatus() {
      const token = uni.getStorageSync('token')
      const userInfo = uni.getStorageSync('userInfo')
      
      console.log('检查登录状态:', {
        hasToken: !!token,
        hasUserInfo: !!userInfo,
        userInfo: userInfo
      })
      
      if (token && userInfo && userInfo.id) {
        this.isLogin = true
        this.userInfo = userInfo
      } else {
        this.isLogin = false
        this.userInfo = {}
      }
    },
    
    async refreshUserInfo() {
      try {
        const userInfo = uni.getStorageSync('userInfo')
        const res = await getUserInfo(userInfo.id)
        if (res.code === 200) {
          this.userInfo = res.data
          uni.setStorageSync('userInfo', res.data)
          uni.showToast({
            title: '刷新成功',
            icon: 'success'
          })
        }
      } catch (error) {
        console.error('获取用户信息失败', error)
      }
    },
    
    goToLogin() {
      uni.navigateTo({
        url: '/pages/login/login'
      })
    },
    
    goToRegister() {
      uni.navigateTo({
        url: '/pages/register/register'
      })
    },
    
    goToClubStatistics() {
      uni.navigateTo({
        url: '/pages/club-statistics/club-statistics'
      })
    },
    
    goToActivityStatistics() {
      uni.navigateTo({
        url: '/pages/activity-statistics/activity-statistics'
      })
    },
    
    logout() {
      uni.showModal({
        title: '提示',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            uni.removeStorageSync('token')
            uni.removeStorageSync('userInfo')
            this.isLogin = false
            this.userInfo = {}
            
            uni.showToast({
              title: '已退出登录',
              icon: 'success'
            })
            
            setTimeout(() => {
              uni.reLaunch({
                url: '/pages/login/login'
              })
            }, 1500)
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 80rpx 40rpx;
  display: flex;
  align-items: center;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 60rpx;
  background: rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 30rpx;
}

.avatar-text {
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
}

.info {
  flex: 1;
}

.username {
  display: block;
  font-size: 36rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 10rpx;
}

.role {
  display: block;
  font-size: 18rpx;
  color: rgba(255, 255, 255, 0.8);
}

.menu-list {
  margin-top: 30rpx;
  background: #fff;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 30rpx 40rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item uni-icons {
  margin-right: 20rpx;
}

.menu-text {
  flex: 1;
  font-size: 32rpx;
  color: #333;
}

.menu-arrow {
  font-size: 48rpx;
  color: #999;
}

.version {
  text-align: center;
  margin-top: 60rpx;
  font-size: 24rpx;
  color: #999;
}
</style>
<template>
  <view class="container">
    <image class="bg-image" src="/static/bg_login.jpg"></image>
    <view class="overlay"></view>
    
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
        <uni-icons type="person" size="24" color="#ffb347"></uni-icons>
        <text class="menu-text">登录</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @click="goToRegister" v-if="!isLogin">
        <uni-icons type="compose" size="24" color="#ffb347"></uni-icons>
        <text class="menu-text">注册</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @click="goToClubStatistics" v-if="isLogin && isAdmin">
        <uni-icons type="bars" size="24" color="#ffb347"></uni-icons>
        <text class="menu-text">社团统计分析</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @click="goToActivityStatistics" v-if="isLogin && isAdmin">
        <uni-icons type="flag" size="24" color="#ffb347"></uni-icons>
        <text class="menu-text">活动统计分析</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @click="goToMyActivities" v-if="isLogin && !isAdmin">
        <uni-icons type="calendar" size="24" color="#ffb347"></uni-icons>
        <text class="menu-text">已参加的活动</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @click="goToMyClubs" v-if="isLogin && !isAdmin">
        <uni-icons type="home" size="24" color="#ffb347"></uni-icons>
        <text class="menu-text">已加入的社团</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @click="refreshUserInfo" v-if="isLogin">
        <uni-icons type="refresh" size="24" color="#ffb347"></uni-icons>
        <text class="menu-text">刷新个人信息</text>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item logout-item" @click="logout" v-if="isLogin">
        <uni-icons type="close" size="24" color="#ff6b6b"></uni-icons>
        <text class="menu-text logout-text">退出登录</text>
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
    
    goToMyActivities() {
      uni.navigateTo({
        url: '/pages/profile/my-activities'
      })
    },
    
    goToMyClubs() {
      uni.navigateTo({
        url: '/pages/profile/my-clubs'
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
  position: relative;
  display: flex;
  flex-direction: column;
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
  background: rgba(255, 240, 220, 0.4);
  z-index: 1;
}

.header {
  position: relative;
  z-index: 2;
  padding: 80rpx 40rpx 40rpx;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #ffb347, #ffcc80);
  border-bottom-left-radius: 32rpx;
  border-bottom-right-radius: 32rpx;
  box-shadow: 0 10rpx 40rpx rgba(255, 179, 71, 0.2);
  margin-bottom: 30rpx;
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
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  border: 4rpx solid rgba(255, 255, 255, 0.5);
}

.avatar-text {
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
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
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.role {
  display: block;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 1rpx 4rpx rgba(0, 0, 0, 0.1);
}

.menu-list {
  position: relative;
  z-index: 2;
  margin: 0 30rpx 30rpx;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24rpx;
  box-shadow: 0 10rpx 40rpx rgba(0, 0, 0, 0.08);
  overflow: hidden;
  backdrop-filter: blur(10rpx);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 36rpx 40rpx;
  border-bottom: 1rpx solid #f0f0f0;
  transition: all 0.3s ease;
  cursor: pointer;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:hover {
  background: rgba(255, 179, 71, 0.05);
  padding-left: 50rpx;
}

.menu-item uni-icons {
  margin-right: 24rpx;
  font-weight: 500;
}

.menu-text {
  flex: 1;
  font-size: 32rpx;
  color: #333;
  font-weight: 500;
}

.menu-arrow {
  font-size: 48rpx;
  color: #ccc;
  transition: all 0.3s ease;
}

.menu-item:hover .menu-arrow {
  color: #ffb347;
  transform: translateX(10rpx);
}

.logout-item {
  border-top: 8rpx solid #f5f5f5;
  margin-top: 8rpx;
}

.logout-text {
  color: #ff6b6b;
  font-weight: 600;
}

.version {
  position: relative;
  z-index: 2;
  text-align: center;
  margin-top: auto;
  margin-bottom: 40rpx;
  font-size: 24rpx;
  color: #999;
  background: rgba(255, 255, 255, 0.8);
  padding: 20rpx;
  border-radius: 16rpx;
  margin: 0 30rpx 40rpx;
  backdrop-filter: blur(10rpx);
}
</style>
<template>
  <view class="container">
    <view class="welcome">
      <text class="title">学生社团管理系统</text>
      <text class="subtitle">欢迎使用</text>
    </view>
    
    <view class="actions">
      <button class="btn primary" @click="goToLogin">登录</button>
      <button class="btn secondary" @click="goToRegister">注册</button>
    </view>
  </view>
</template>

<script>
export default {
  methods: {
    goToLogin() {
      uni.navigateTo({
        url: '/pages/login/login'
      })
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
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40rpx;
}

.welcome {
  text-align: center;
  margin-bottom: 100rpx;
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

.actions {
  width: 100%;
  max-width: 600rpx;
}

.btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  font-size: 32rpx;
  border-radius: 44rpx;
  margin-bottom: 30rpx;
  border: none;
}

.primary {
  background: #fff;
  color: #667eea;
}

.secondary {
  background: transparent;
  color: #fff;
  border: 2rpx solid #fff;
}
</style>
<template>
  <view class="container">
    <view class="header">
      <text class="title">已加入的社团</text>
    </view>
    
    <view class="club-list" v-if="clubList.length > 0">
      <view class="club-item" v-for="club in clubList" :key="club.id" @click="goToClubDetail(club.id)">
        <view class="club-info">
          <text class="club-name">{{ club.name }}</text>
          <text class="club-desc">{{ club.description }}</text>
          <view class="club-meta">
            <view class="meta-item">
              <uni-icons type="person" size="16" color="#999"></uni-icons>
              <text class="meta-text">成员: {{ club.member_count || 0 }}</text>
            </view>
          </view>
        </view>
        <text class="arrow">›</text>
      </view>
    </view>
    
    <view class="empty" v-else-if="!loading">
      <text>暂无已加入的社团</text>
    </view>
    
    <view class="loading" v-if="loading">
      <text>加载中...</text>
    </view>
  </view>
</template>

<script>
import { getUserClubs } from '@/api/index.js'

export default {
  data() {
    return {
      clubList: [],
      loading: true
    }
  },
  
  onShow() {
    this.loadMyClubs()
  },
  
  methods: {
    async loadMyClubs() {
      try {
        this.loading = true
        const userInfo = uni.getStorageSync('userInfo')
        if (!userInfo || !userInfo.id) {
          this.loading = false
          return
        }
        
        const res = await getUserClubs(userInfo.id)
        if (res.success === true) {
          this.clubList = res.data
        }
      } catch (error) {
        console.error('加载已加入社团失败', error)
      } finally {
        this.loading = false
      }
    },
    
    goToClubDetail(clubId) {
      uni.navigateTo({
        url: `/pages/club-detail/club-detail?id=${clubId}`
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
  background: #fff;
  padding: 30rpx 40rpx;
  border-bottom: 1rpx solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.club-list {
  margin-top: 20rpx;
  background: #fff;
}

.club-item {
  padding: 30rpx 40rpx;
  border-bottom: 1rpx solid #f0f0f0;
  display: flex;
  align-items: center;
}

.club-item:last-child {
  border-bottom: none;
}

.club-info {
  flex: 1;
}

.club-name {
  display: block;
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
}

.club-desc {
  display: block;
  font-size: 24rpx;
  color: #666;
  margin-bottom: 15rpx;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.club-meta {
  margin-top: 10rpx;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 10rpx;
}

.meta-text {
  font-size: 22rpx;
  color: #999;
}

.arrow {
  font-size: 48rpx;
  color: #999;
  margin-left: 20rpx;
}

.empty {
  text-align: center;
  padding: 100rpx 0;
  color: #999;
  font-size: 28rpx;
}

.loading {
  text-align: center;
  padding: 50rpx 0;
  color: #666;
  font-size: 28rpx;
}
</style>
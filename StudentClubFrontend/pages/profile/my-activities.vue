<template>
  <view class="container">
    <view class="header">
      <text class="title">已参加的活动</text>
    </view>
    
    <view class="activity-list" v-if="activityList.length > 0">
      <view class="activity-item" v-for="activity in activityList" :key="activity.id" @click="goToActivityDetail(activity.id)">
        <view class="activity-info">
          <text class="activity-title">{{ activity.title }}</text>
          <view class="activity-meta">
            <view class="meta-item">
              <uni-icons type="calendar" size="16" color="#999"></uni-icons>
              <text class="meta-text">{{ formatDateTime(activity.start_time) }}</text>
            </view>
            <view class="meta-item">
              <uni-icons type="location" size="16" color="#999"></uni-icons>
              <text class="meta-text">{{ activity.location }}</text>
            </view>
          </view>
          <view class="activity-status">
            <text class="status-tag" :class="getStatusClass(activity.status)">{{ getStatusText(activity.status) }}</text>
          </view>
        </view>
        <text class="arrow">›</text>
      </view>
    </view>
    
    <view class="empty" v-else-if="!loading">
      <text>暂无已参加的活动</text>
    </view>
    
    <view class="loading" v-if="loading">
      <text>加载中...</text>
    </view>
  </view>
</template>

<script>
import { getUserActivities } from '@/api/index.js'

export default {
  data() {
    return {
      activityList: [],
      loading: true
    }
  },
  
  onShow() {
    this.loadMyActivities()
  },
  
  methods: {
    async loadMyActivities() {
      try {
        this.loading = true
        const userInfo = uni.getStorageSync('userInfo')
        if (!userInfo || !userInfo.id) {
          this.loading = false
          return
        }
        
        const res = await getUserActivities(userInfo.id)
        if (res.success === true) {
          this.activityList = res.data
        }
      } catch (error) {
        console.error('加载已参加活动失败', error)
      } finally {
        this.loading = false
      }
    },
    
    goToActivityDetail(activityId) {
      uni.navigateTo({
        url: `/pages/activity-detail/activity-detail?id=${activityId}`
      })
    },
    
    formatDateTime(dateStr) {
      if (!dateStr) return ''
      const date = new Date(dateStr)
      return `${date.getMonth() + 1}月${date.getDate()}日 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
    },
    
    getStatusText(status) {
      const statusMap = {
        'ACTIVE': '活跃',
        'ENDED': '已结束'
      }
      return statusMap[status] || status
    },
    
    getStatusClass(status) {
      const classMap = {
        'ACTIVE': 'active',
        'ENDED': 'ended'
      }
      return classMap[status] || ''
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

.activity-list {
  margin-top: 20rpx;
  background: #fff;
}

.activity-item {
  padding: 30rpx 40rpx;
  border-bottom: 1rpx solid #f0f0f0;
  display: flex;
  align-items: center;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-info {
  flex: 1;
}

.activity-title {
  display: block;
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 15rpx;
  line-height: 1.4;
}

.activity-meta {
  margin-bottom: 15rpx;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 10rpx;
  margin-bottom: 10rpx;
}

.meta-text {
  font-size: 24rpx;
  color: #999;
}

.activity-status {
  margin-top: 10rpx;
}

.status-tag {
  display: inline-block;
  padding: 4rpx 12rpx;
  border-radius: 12rpx;
  font-size: 20rpx;
}

.status-tag.active {
  background: #52c41a;
  color: #fff;
}

.status-tag.ended {
  background: #d9d9d9;
  color: #fff;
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
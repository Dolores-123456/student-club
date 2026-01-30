<template>
  <view class="container">
    <view class="search-bar">
      <uni-search-bar 
        v-model="keyword" 
        placeholder="搜索活动" 
        @confirm="handleSearch"
        @input="handleInput"
        @cancel="handleCancel"
        @clear="handleClear"
      ></uni-search-bar>
    </view>
    
    <view class="activity-list">
      <view class="activity-item" v-for="activity in activityList" :key="activity.id" @click="goToDetail(activity.id)">
        <view class="activity-info">
          <text class="activity-name">{{ activity.title }}</text>
          <text class="activity-desc">{{ activity.description }}</text>
          <view class="activity-meta">
            <view class="meta-item">
              <uni-icons type="calendar" size="14" color="#999"></uni-icons>
              <text>{{ formatTimestamp(activity.start_time) }}</text>
            </view>
            <view class="meta-item">
              <uni-icons type="location" size="14" color="#999"></uni-icons>
              <text>{{ activity.location }}</text>
            </view>
          </view>
          <view class="activity-status">
            <text class="status-tag" :class="getStatusClass(activity.status)">{{ getStatusText(activity.status) }}</text>
            <text class="audit-tag" :class="getAuditClass(activity.audit_status)">{{ getAuditText(activity.audit_status) }}</text>
          </view>
        </view>
        <view class="activity-actions" v-if="isAdmin && activity.audit_status === 'REQUIRED' && activity.status !== 'ENDED'">
          <button class="action-btn approve" size="mini" @click.stop="approveActivity(activity.id)">同意</button>
          <button class="action-btn reject" size="mini" @click.stop="rejectActivity(activity.id)">拒绝</button>
        </view>
        <text class="activity-arrow" v-else>›</text>
      </view>
      
      <view class="empty" v-if="activityList.length === 0 && !loading">
        <text>暂无活动数据</text>
      </view>
      
      <view class="loading" v-if="loading">
        <text>加载中...</text>
      </view>
    </view>
    
    <view class="fab" @click="goToCreate" v-if="isClubPresident">
      <uni-icons type="plusempty" size="50" color="#fff"></uni-icons>
    </view>
    
    <view class="back-to-top" @click="backToTop" v-if="page > 0">
      <uni-icons type="top" size="50" color="#667eea"></uni-icons>
    </view>
  </view>
</template>

<script>
import { getActivityList, getClubList, approveActivity, rejectActivity } from '@/api/index.js'

export default {
  data() {
    return {
      activityList: [],
      keyword: '',
      loading: false,
      page: 0,
      size: 10,
      hasMore: true,
      searchTimer: null,
      isClubPresident: false,
      isAdmin: false
    }
  },
  
  onLoad() {
    this.checkAdmin()
    this.checkClubPresident()
    this.loadActivityList()
  },
  
  onShow() {
    this.loadActivityList()
  },
  
  onPullDownRefresh() {
    this.page = 1
    this.hasMore = true
    this.loadActivityList()
  },
  
  onReachBottom() {
    if (this.hasMore && !this.loading) {
      this.page++
      this.loadActivityList()
    }
  },
  
  methods: {
    checkAdmin() {
      const userInfo = uni.getStorageSync('userInfo')
      if (userInfo && userInfo.role) {
        this.isAdmin = userInfo.role === 'ADMIN' || userInfo.role === 'admin'
      }
    },
    
    async checkClubPresident() {
      try {
        const userInfo = uni.getStorageSync('userInfo')
        if (!userInfo || !userInfo.id) return
        
        const res = await getClubList({
          president_id: userInfo.id,
          page: 0,
          size: 1
        })
        
        console.log('社团列表响应:', res)
        
        if (res.success === true) {
          this.isClubPresident = res.data.content && res.data.content.length > 0
        }
      } catch (error) {
        console.error('检查社团负责人失败', error)
      }
    },
    
    async loadActivityList() {
      if (this.loading) return
      
      this.loading = true
      try {
        const params = {
          keyword: this.keyword,
          page: this.page,
          size: this.size
        }
        
        if (!this.isAdmin) {
          params.status = 'ACTIVE'
          params.audit_status = ['PASSED', 'NOT_REQUIRED']
        }
        
        const res = await getActivityList(params)
        
        console.log('活动列表响应:', res)
        
        if (res.success === true) {
          if (this.page === 1) {
            this.activityList = res.data.content || []
          } else {
            this.activityList = [...this.activityList, ...(res.data.content || [])]
          }
          
          this.hasMore = !res.data.last
        }
      } catch (error) {
        console.error('加载活动列表失败', error)
      } finally {
        this.loading = false
        uni.stopPullDownRefresh()
      }
    },
    
    handleSearch() {
      this.page = 1
      this.hasMore = true
      this.loadActivityList()
    },
    
    handleInput(value) {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer)
      }
      
      this.searchTimer = setTimeout(() => {
        this.page = 0
        this.hasMore = true
        this.loadActivityList()
      }, 500)
    },
    
    handleCancel() {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer)
      }
      this.keyword = ''
      this.page = 0
      this.hasMore = true
      this.loadActivityList()
    },
    
    handleClear() {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer)
      }
      this.keyword = ''
      this.page = 0
      this.hasMore = true
      this.loadActivityList()
    },
    
    goToDetail(id) {
      uni.navigateTo({
        url: `/pages/activity-detail/activity-detail?id=${id}`
      })
    },
    
    goToCreate() {
      uni.navigateTo({
        url: '/pages/activity-create/activity-create'
      })
    },
    
    backToTop() {
      this.activityList = []
      this.page = 0
      this.hasMore = true
      this.loadActivityList()
    },
    
    async approveActivity(activityId) {
      try {
        const res = await approveActivity(activityId)
        console.log('同意活动响应:', res)
        
        if (res.success === true) {
          uni.showToast({
            title: '已同意',
            icon: 'success'
          })
          this.loadActivityList()
        } else {
          uni.showToast({
            title: res.message || '操作失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('同意活动失败', error)
        uni.showToast({
          title: '操作失败',
          icon: 'none'
        })
      }
    },
    
    async rejectActivity(activityId) {
      try {
        const res = await rejectActivity(activityId)
        console.log('拒绝活动响应:', res)
        
        if (res.success === true) {
          uni.showToast({
            title: '已拒绝',
            icon: 'success'
          })
          this.loadActivityList()
        } else {
          uni.showToast({
            title: res.message || '操作失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('拒绝活动失败', error)
        uni.showToast({
          title: '操作失败',
          icon: 'none'
        })
      }
    },
    
    formatTimestamp(timestamp) {
      if (!timestamp) return ''
      const date = new Date(timestamp)
      return `${date.getMonth() + 1}月${date.getDate()}日 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
    },
    
    getAuditText(status) {
      const statusMap = {
        'NOT_REQUIRED': '无需审核',
        'REQUIRED': '需要审核',
        'PASSED': '已通过',
        'REJECTED': '已拒绝'
      }
      return statusMap[status] || status
    },
    
    getAuditClass(status) {
      const classMap = {
        'NOT_REQUIRED': 'not-required',
        'REQUIRED': 'required',
        'PASSED': 'passed',
        'REJECTED': 'rejected'
      }
      return classMap[status] || ''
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

.search-bar {
  padding: 20rpx;
  background: #fff;
}

.activity-list {
  padding: 20rpx;
}

.activity-item {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.activity-info {
  flex: 1;
}

.activity-name {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
}

.activity-desc {
  display: block;
  font-size: 28rpx;
  color: #666;
  margin-bottom: 15rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.activity-meta {
  display: flex;
  gap: 20rpx;
  margin-bottom: 10rpx;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
  font-size: 24rpx;
  color: #999;
}

.activity-status {
  margin-top: 10rpx;
  display: flex;
  gap: 10rpx;
}

.status-tag {
  display: inline-block;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  font-size: 22rpx;
}

.audit-tag {
  display: inline-block;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  font-size: 22rpx;
}

.audit-tag.not-required {
  background: #f6ffed;
  color: #52c41a;
}

.audit-tag.required {
  background: #fff7e6;
  color: #fa8c16;
}

.audit-tag.passed {
  background: #f6ffed;
  color: #52c41a;
}

.audit-tag.rejected {
  background: #fff1f0;
  color: #ff4d4f;
}

.status-tag.active {
  background: #f6ffed;
  color: #52c41a;
}

.status-tag.ended {
  background: #fff1f0;
  color: #ff4d4f;
}

.status-tag.draft {
  background: #f0f0f0;
  color: #999;
}

.status-tag.published {
  background: #e6f7ff;
  color: #1890ff;
}

.status-tag.ongoing {
  background: #f6ffed;
  color: #52c41a;
}

.status-tag.completed {
  background: #fff7e6;
  color: #fa8c16;
}

.status-tag.archived {
  background: #fff1f0;
  color: #ff4d4f;
}

.activity-arrow {
  font-size: 48rpx;
  color: #999;
  margin-left: 20rpx;
}

.activity-actions {
  display: flex;
  gap: 10rpx;
  margin-left: 20rpx;
}

.action-btn.approve {
  background: #52c41a;
  color: #fff;
  border: none;
  padding: 10rpx 20rpx;
  font-size: 24rpx;
  border-radius: 8rpx;
}

.action-btn.reject {
  background: #ff4d4f;
  color: #fff;
  border: none;
  padding: 10rpx 20rpx;
  font-size: 24rpx;
  border-radius: 8rpx;
}

@media screen and (max-width: 768px) {
  .action-btn.approve,
  .action-btn.reject {
    padding: 8rpx 16rpx;
    font-size: 22rpx;
  }
}

@media screen and (max-width: 480px) {
  .action-btn.approve,
  .action-btn.reject {
    padding: 6rpx 12rpx;
    font-size: 20rpx;
  }
}

.empty, .loading {
  text-align: center;
  padding: 60rpx;
  color: #999;
  font-size: 28rpx;
}

.fab {
  position: fixed;
  right: 40rpx;
  bottom: 120rpx;
  width: 120rpx;
  height: 120rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 20rpx rgba(102, 126, 234, 0.4);
}

.back-to-top {
  position: fixed;
  right: 40rpx;
  bottom: 260rpx;
  width: 120rpx;
  height: 120rpx;
  background: #fff;
  border-radius: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}
</style>
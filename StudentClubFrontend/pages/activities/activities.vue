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
        <view class="activity-image">
          <image 
            :src="activity.image || getDefaultActivityImage(activity.title)" 
            mode="aspectFill" 
            class="activity-img"
            lazy-load
          ></image>
        </view>
        <view class="activity-content">
          <view class="activity-header">
            <text class="activity-name">{{ activity.title }}</text>
            <text class="activity-audit" :class="getAuditClass(activity.audit_status)">{{ getAuditText(activity.audit_status) }}</text>
          </view>
          <text class="activity-desc">{{ activity.content || activity.description }}</text>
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
          <view class="activity-footer">
            <view class="meta-item">
              <uni-icons type="person" size="14" color="#999"></uni-icons>
              <text>已报名{{ activity.registered_count || 0 }}</text>
            </view>
          </view>
          <view class="activity-actions" v-if="isAdmin && activity.audit_status === 'REQUIRED' && activity.status !== 'ENDED'">
            <button class="action-btn approve" size="mini" @click.stop="approveActivity(activity.id)">同意</button>
            <button class="action-btn reject" size="mini" @click.stop="rejectActivity(activity.id)">拒绝</button>
          </view>
        </view>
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
import { getImageByKeyword, getStableImage } from '@/utils/imageLibrary.js'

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
    this.page = 0
    this.hasMore = true
    this.activityList = []
    this.loadActivityList()
  },
  
  onPullDownRefresh() {
    this.page = 0
    this.hasMore = true
    this.activityList = []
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
          if (this.page === 0) {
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
    },
    
    getDefaultActivityImage(title) {
      return getStableImage(title, 'activity')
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
  border-radius: 24rpx;
  margin-bottom: 24rpx;
  overflow: hidden;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  display: flex;
  flex-direction: row;
}

.activity-item:active {
  transform: scale(0.98);
}

.activity-image {
  flex-shrink: 0;
  width: 320rpx;
  height: 240rpx;
  overflow: hidden;
}

.activity-img {
  width: 100%;
  height: 100%;
  display: block;
}

.activity-content {
  flex: 1;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 15rpx;
}

.activity-name {
  flex: 1;
  display: block;
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
  line-height: 1.4;
}

.activity-audit {
  flex-shrink: 0;
  padding: 6rpx 20rpx;
  border-radius: 20rpx;
  font-size: 22rpx;
  margin-left: 15rpx;
  background: #f5f5f5;
  color: #666;
}

.activity-audit.not-required,
.activity-audit.passed {
  background: linear-gradient(135deg, #f6ffed 0%, #d9f7be 100%);
  color: #52c41a;
}

.activity-audit.required {
  background: linear-gradient(135deg, #fff7e6 0%, #ffe7ba 100%);
  color: #fa8c16;
}

.activity-audit.rejected {
  background: linear-gradient(135deg, #fff1f0 0%, #ffccc7 100%);
  color: #ff4d4f;
}

.activity-desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 28rpx;
  color: #666;
  line-height: 1.6;
  margin-bottom: 20rpx;
}

.activity-meta {
  display: flex;
  gap: 30rpx;
  margin-bottom: 15rpx;
}

.activity-footer {
  display: flex;
  justify-content: space-between;
  padding-top: 15rpx;
  border-top: 1rpx solid #f0f0f0;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
  font-size: 24rpx;
  color: #999;
}

.activity-actions {
  display: flex;
  gap: 15rpx;
  margin-top: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f0f0f0;
}

.action-btn.approve {
  flex: 1;
  height: 72rpx;
  line-height: 72rpx;
  background: linear-gradient(135deg, #52c41a 0%, #73d13d 100%);
  color: #fff;
  border: none;
  font-size: 28rpx;
  border-radius: 36rpx;
  box-shadow: 0 4rpx 12rpx rgba(82, 196, 26, 0.3);
}

.action-btn.reject {
  flex: 1;
  height: 72rpx;
  line-height: 72rpx;
  background: linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%);
  color: #fff;
  border: none;
  font-size: 28rpx;
  border-radius: 36rpx;
  box-shadow: 0 4rpx 12rpx rgba(255, 77, 79, 0.3);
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
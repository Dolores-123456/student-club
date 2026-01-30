<template>
  <view class="container">
    <view class="search-bar">
      <uni-search-bar 
        v-model="keyword" 
        placeholder="搜索社团" 
        @confirm="handleSearch"
        @input="handleInput"
        @cancel="handleCancel"
        @clear="handleClear"
      ></uni-search-bar>
    </view>
    
    <view class="club-list">
      <view class="club-item" v-for="club in clubList" :key="club.id" @click="goToDetail(club.id)">
        <view class="club-info">
          <text class="club-name">{{ club.name }}</text>
          <text class="club-desc">{{ club.description }}</text>
          <view class="club-meta">
            <view class="meta-item">
              <uni-icons type="calendar" size="14" color="#999"></uni-icons>
              <text>{{ formatDate(club.create_time) }}</text>
            </view>
            <view class="meta-item">
              <text class="status-tag" :class="getStatusClass(club.status)">{{ getStatusText(club.status) }}</text>
            </view>
          </view>
        </view>
        <text class="club-arrow">›</text>
      </view>
      
      <view class="empty" v-if="clubList.length === 0 && !loading">
        <text>暂无社团数据</text>
      </view>
      
      <view class="loading" v-if="loading">
        <text>加载中...</text>
      </view>
    </view>
    
    <view class="fab" @click="goToCreate" v-if="isAdmin">
      <uni-icons type="plusempty" size="50" color="#fff"></uni-icons>
    </view>
    
    <view class="back-to-top" @click="backToTop" v-if="page > 0">
      <uni-icons type="top" size="50" color="#667eea"></uni-icons>
    </view>
  </view>
</template>

<script>
import { getClubList } from '@/api/index.js'

export default {
  data() {
    return {
      clubList: [],
      keyword: '',
      loading: false,
      page: 0,
      size: 10,
      hasMore: true,
      searchTimer: null,
      isAdmin: false
    }
  },
  
  onLoad() {
    this.checkAdmin()
    this.loadClubList()
  },
  
  onPullDownRefresh() {
    this.page = 0
    this.hasMore = true
    this.loadClubList()
  },
  
  onReachBottom() {
    if (this.hasMore && !this.loading) {
      this.page++
      this.loadClubList()
    }
  },
  
  methods: {
    checkAdmin() {
      const userInfo = uni.getStorageSync('userInfo')
      if (userInfo && userInfo.role) {
        this.isAdmin = userInfo.role === 'ADMIN' || userInfo.role === 'admin'
      }
    },
    
    async loadClubList() {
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
        }
        
        const res = await getClubList(params)
        
        console.log('社团列表响应:', res)
        
        if (res.success === true) {
          if (this.page === 0) {
            this.clubList = res.data.content || []
          } else {
            this.clubList = [...this.clubList, ...(res.data.content || [])]
          }
          
          this.hasMore = !res.data.last
        }
      } catch (error) {
        console.error('加载社团列表失败', error)
      } finally {
        this.loading = false
        uni.stopPullDownRefresh()
      }
    },
    
    handleSearch() {
      this.page = 0
      this.hasMore = true
      this.loadClubList()
    },
    
    handleInput(value) {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer)
      }
      
      this.searchTimer = setTimeout(() => {
        this.page = 0
        this.hasMore = true
        this.loadClubList()
      }, 500)
    },
    
    handleCancel() {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer)
      }
      this.keyword = ''
      this.page = 0
      this.hasMore = true
      this.loadClubList()
    },
    
    handleClear() {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer)
      }
      this.keyword = ''
      this.page = 0
      this.hasMore = true
      this.loadClubList()
    },
    
    goToDetail(id) {
      uni.navigateTo({
        url: `/pages/club-detail/club-detail?id=${id}`
      })
    },
    
    goToCreate() {
      uni.navigateTo({
        url: '/pages/club-create/club-create'
      })
    },
    
    backToTop() {
      this.clubList = []
      this.page = 0
      this.hasMore = true
      this.loadClubList()
    },
    
    formatDate(dateStr) {
      if (!dateStr) return ''
      const date = new Date(dateStr)
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    },
    
    getStatusText(status) {
      const statusMap = {
        'ACTIVE': '活跃',
        'DISBANDED': '已解散',
        'INACTIVE': '未激活'
      }
      return statusMap[status] || status
    },
    
    getStatusClass(status) {
      const classMap = {
        'ACTIVE': 'active',
        'DISBANDED': 'disbanded',
        'INACTIVE': 'inactive'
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

.club-list {
  padding: 20rpx;
}

.club-item {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.club-info {
  flex: 1;
}

.club-name {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
}

.club-desc {
  display: block;
  font-size: 28rpx;
  color: #666;
  margin-bottom: 15rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.club-meta {
  display: flex;
  gap: 20rpx;
}

.status-tag {
  padding: 4rpx 16rpx;
  border-radius: 12rpx;
  font-size: 22rpx;
}

.status-tag.active {
  background: #f6ffed;
  color: #52c41a;
}

.status-tag.disbanded {
  background: #fff1f0;
  color: #ff4d4f;
}

.status-tag.inactive {
  background: #f5f5f5;
  color: #999;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
  font-size: 24rpx;
  color: #999;
}

.club-arrow {
  font-size: 48rpx;
  color: #999;
  margin-left: 20rpx;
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
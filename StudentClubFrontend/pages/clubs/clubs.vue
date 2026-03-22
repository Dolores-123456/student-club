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
        <view class="club-image">
          <image 
            :src="club.image || getDefaultClubImage(club.name)" 
            mode="aspectFill" 
            class="club-img"
            lazy-load
          ></image>
        </view>
        <view class="club-content">
          <view class="club-header">
            <text class="club-name">{{ club.name }}</text>
            <text class="club-status" :class="getStatusClass(club.status)">{{ getStatusText(club.status) }}</text>
          </view>
          <text class="club-desc">{{ club.description }}</text>
          <view class="club-meta">
            <view class="meta-item">
              <uni-icons type="calendar" size="14" color="#999"></uni-icons>
              <text>创建于 {{ formatDate(club.create_time) }}</text>
            </view>
            <view class="meta-item">
              <uni-icons type="person" size="14" color="#999"></uni-icons>
              <text>{{ club.member_count || 0 }}成员</text>
            </view>
          </view>
        </view>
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
import { getStableImage } from '@/utils/imageLibrary.js'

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
  
  onShow() {
    this.page = 0
    this.hasMore = true
    this.clubList = []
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
    },
    
    getDefaultClubImage(name) {
      return getStableImage(name, 'club')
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
  border-radius: 24rpx;
  margin-bottom: 24rpx;
  overflow: hidden;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  display: flex;
  flex-direction: row;
}

.club-item:active {
  transform: scale(0.98);
}

.club-image {
  flex-shrink: 0;
  width: 320rpx;
  height: 240rpx;
  overflow: hidden;
}

.club-img {
  width: 100%;
  height: 100%;
  display: block;
}

.club-content {
  flex: 1;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.club-name {
  display: block;
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 15rpx;
  line-height: 1.4;
}

.club-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15rpx;
}

.club-header .club-name {
  flex: 1;
  margin-bottom: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.club-status {
  flex-shrink: 0;
  font-size: 22rpx;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  margin-left: 16rpx;
}

.club-status.active {
  background: #e8f5e9;
  color: #4caf50;
}

.club-status.disbanded {
  background: #ffebee;
  color: #f44336;
}

.club-status.inactive {
  background: #fff3e0;
  color: #ff9800;
}

.club-desc {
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

.club-meta {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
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
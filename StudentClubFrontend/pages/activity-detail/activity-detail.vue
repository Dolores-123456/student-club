<template>
  <view class="container">
    <view class="activity-header">
        <text class="activity-title">{{ activityInfo.title }}</text>
        <text class="activity-desc">{{ activityInfo.content }}</text>
        <view class="activity-meta">
          <view class="meta-row">
            <uni-icons type="calendar" size="16" color="rgba(255,255,255,0.8)"></uni-icons>
            <text class="meta-value">{{ formatDateTime(activityInfo.start_time) }}</text>
          </view>
          <view class="meta-row">
            <uni-icons type="location" size="16" color="rgba(255,255,255,0.8)"></uni-icons>
            <text class="meta-value">{{ activityInfo.location }}</text>
          </view>
          <view class="meta-row" v-if="activityInfo.club_name">
            <uni-icons type="home" size="16" color="rgba(255,255,255,0.8)"></uni-icons>
            <text class="meta-value">{{ activityInfo.club_name }}</text>
          </view>
        </view>
        <view class="activity-status">
          <text class="status-tag" :class="getStatusClass(activityInfo.status)">{{ getStatusText(activityInfo.status) }}</text>
          <text class="audit-tag" :class="getAuditClass(activityInfo.audit_status)">{{ getAuditText(activityInfo.audit_status) }}</text>
        </view>
      </view>
    
    <view class="tabs">
      <view 
        class="tab-item" 
        :class="{ active: activeTab === 'participants' }"
        @click="switchTab('participants')"
      >
        <text>参与者</text>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: activeTab === 'statistics' }"
        @click="switchTab('statistics')"
      >
        <text>统计分析</text>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: activeTab === 'comments' }"
        @click="switchTab('comments')"
      >
        <text>评论</text>
      </view>
    </view>
    
    <view class="tab-content">
      <view class="participant-list" v-if="activeTab === 'participants'">
        <view class="participant-item" v-for="participant in participantList" :key="participant.id">
          <view class="participant-info">
            <view class="participant-header">
              <view class="avatar">{{ participant.username.charAt(0) }}</view>
              <text class="participant-name">{{ participant.username }}</text>
            </view>
            <text class="join-time">{{ formatTimestamp(participant.signup_time) }}</text>
          </view>
          <view class="participant-status">
            <text class="status-tag" :class="participant.checkin_time ? 'checked' : 'unchecked'">
              {{ participant.checkin_time ? '已签到' : '未签到' }}
            </text>
          </view>
        </view>
        
        <view class="empty" v-if="participantList.length === 0 && !loading">
          <text>暂无参与者</text>
        </view>
      </view>
      
      <view class="statistics-content" v-if="activeTab === 'statistics'">
        <view class="chart-container">
          <view class="chart-title">数据统计</view>
          <view class="stats-cards">
            <view class="stats-card signup-card">
              <text class="stats-label">报名人数</text>
              <text class="stats-value">{{ statistics.sign_up_count || 0 }}</text>
            </view>
            <view class="stats-card checkin-card">
              <text class="stats-label">签到人数</text>
              <text class="stats-value">{{ statistics.check_in_count || 0 }}</text>
            </view>
          </view>
          
          <view class="chart-section">
            <view class="chart-title">柱状图</view>
            <view class="echarts-container">
              <canvas canvas-id="barChart" id="barChart" class="echarts-item" v-if="statisticsLoaded"></canvas>
            </view>
          </view>
          
          <view class="chart-section">
            <view class="chart-title">饼图</view>
            <view class="echarts-container">
              <canvas canvas-id="pieChart" id="pieChart" class="echarts-item" v-if="statisticsLoaded"></canvas>
            </view>
          </view>
        </view>
      </view>
      
      <view class="comments-content" v-if="activeTab === 'comments'">
        <view class="comment-list">
          <view class="comment-item" v-for="comment in commentList" :key="comment.id">
            <view class="comment-avatar">{{ comment.username.charAt(0) }}</view>
            <view class="comment-info">
              <view class="comment-header">
                <text class="comment-username">{{ comment.username }}</text>
                <text class="comment-time">{{ formatDateTime(comment.createTime || comment.create_time) }}</text>
              </view>
              <text class="comment-content">{{ comment.content }}</text>
            </view>
          </view>
          
          <view class="empty" v-if="commentList.length === 0 && !loading">
            <text>暂无评论</text>
          </view>
        </view>
        
        <view class="comment-form-container">
          <view class="comment-form" v-if="canComment">
            <textarea 
              v-model="commentContent" 
              placeholder="写下你的评论..." 
              class="comment-input"
            ></textarea>
            <button class="comment-btn" @click="submitComment" :disabled="!commentContent.trim()">
              发布
            </button>
          </view>
          <view class="comment-form" v-else>
            <textarea 
              placeholder="只有报名的用户可以评论" 
              class="comment-input disabled"
              disabled
            ></textarea>
            <button class="comment-btn disabled" disabled>
              发布
            </button>
          </view>
        </view>
      </view>
    </view>
    
    <view class="bottom-actions" v-if="activityInfo.status !== 'ENDED'">
      <button class="action-btn join" @click="joinActivity" v-if="!hasJoined && canJoin">报名参加</button>
      <button class="action-btn join-club" @click="goToClubDetail" v-if="!hasJoined && !canJoin && activityInfo.status === 'ACTIVE'">快来加入我们吧</button>
      <button class="action-btn checkin" @click="checkInActivity" v-if="hasJoined && !hasCheckedIn && canCheckIn">签到</button>
      <button class="action-btn edit" @click="editActivity" v-if="isClubPresident">编辑活动</button>
      <button class="action-btn archive" @click="archiveActivity" v-if="isClubPresident">归档活动</button>
    </view>
  </view>
</template>

<script>
import { getActivityDetail, getActivityParticipants, joinActivity, checkInActivity, archiveActivity, getClubDetail, getClubMembers, getActivityStatistics, getActivityComments, addActivityComment, checkCanComment } from '@/api/index.js'

// #ifdef H5
import uCharts from '@/static/js/u-charts.js'
// #endif
// #ifndef H5
const uChartsModule = require('../../static/js/u-charts.js')
const uCharts = uChartsModule.default || uChartsModule
// #endif

export default {
  data() {
    return {
      activityId: null,
      activityInfo: {},
      clubInfo: {},
      clubMembers: [],
      participantList: [],
      activeTab: 'participants',
      loading: false,
      hasCheckedIn: false,
      isClubPresident: false,
      statistics: {
        sign_up_count: 0,
        check_in_count: 0
      },
      statisticsLoaded: false,
      cWidth: 0,
      cHeight: 0,
      pixelRatio: 1,
      commentList: [],
      commentContent: '',
      canComment: false
    }
  },
  
  computed: {
    hasJoined() {
      const userInfo = uni.getStorageSync('userInfo')
      if (!userInfo || !userInfo.id) return false
      
      return this.participantList.some(p => p.user_id === userInfo.id)
    },
    
    hasCheckedIn() {
      const userInfo = uni.getStorageSync('userInfo')
      if (!userInfo || !userInfo.id) return false
      
      const participant = this.participantList.find(p => p.user_id === userInfo.id)
      return participant ? participant.checkin_time !== null : false
    },
    
    canJoin() {
      const userInfo = uni.getStorageSync('userInfo')
      if (!userInfo || !userInfo.id) return false
      
      const isClubMember = this.clubMembers.some(member => member.user_id === userInfo.id)
      const isActivityActive = this.activityInfo.status === 'ACTIVE'
      
      return isClubMember && isActivityActive
    },
    
    canCheckIn() {
      const userInfo = uni.getStorageSync('userInfo')
      if (!userInfo || !userInfo.id) return false
      
      const isParticipant = this.participantList.some(p => p.user_id === userInfo.id)
      const isActivityActive = this.activityInfo.status === 'ACTIVE'
      
      return isParticipant && isActivityActive
    },
    
    maxCount() {
      const result = Math.max(this.statistics.sign_up_count || 0, this.statistics.check_in_count || 0, 1)
      console.log('maxCount计算:', { sign_up_count: this.statistics.sign_up_count, check_in_count: this.statistics.check_in_count, result })
      return result
    },
    
    signupBarHeight() {
      if (!this.statistics.sign_up_count || this.statistics.sign_up_count === 0) return '20rpx'
      const maxCount = this.maxCount
      const percentage = (this.statistics.sign_up_count / maxCount) * 100
      const height = Math.max(percentage, 20)
      console.log('报名柱状图高度计算:', { count: this.statistics.sign_up_count, maxCount, percentage, height: `${height}%` })
      return `${height}%`
    },
    
    checkinBarHeight() {
      if (!this.statistics.check_in_count || this.statistics.check_in_count === 0) return '20rpx'
      const maxCount = this.maxCount
      const percentage = (this.statistics.check_in_count / maxCount) * 100
      const height = Math.max(percentage, 20)
      console.log('签到柱状图高度计算:', { count: this.statistics.check_in_count, maxCount, percentage, height: `${height}%` })
      return `${height}%`
    }
  },
  
  onLoad(options) {
    this.activityId = options.id
    // #ifdef H5
    this.cWidth = uni.upx2px(700)
    this.cHeight = uni.upx2px(500)
    // #endif
    // #ifndef H5
    this.cWidth = uni.upx2px(500)
    this.cHeight = uni.upx2px(350)
    // #endif
    this.loadActivityDetail()
    this.loadParticipants()
  },
  
  methods: {
    async loadActivityDetail() {
      try {
        const res = await getActivityDetail(this.activityId)
        console.log('活动详情响应:', res)
        
        if (res.success === true) {
          this.activityInfo = res.data
          this.loadClubDetail()
          this.checkParticipation()
        }
      } catch (error) {
        console.error('加载活动详情失败', error)
      }
    },
    
    async loadClubDetail() {
      try {
        const res = await getClubDetail(this.activityInfo.club_id)
        console.log('社团详情响应:', res)
        
        if (res.success === true) {
          this.clubInfo = res.data
          this.checkClubPresident()
          this.loadClubMembers()
        }
      } catch (error) {
        console.error('加载社团详情失败', error)
      }
    },
    
    async loadClubMembers() {
      try {
        const res = await getClubMembers(this.activityInfo.club_id, {
          page: 0,
          size: 100
        })
        console.log('社团成员响应:', res)
        
        if (res.success === true) {
          this.clubMembers = res.data.content || []
        }
      } catch (error) {
        console.error('加载社团成员失败', error)
      }
    },
    
    checkClubPresident() {
      const userInfo = uni.getStorageSync('userInfo')
      if (userInfo && this.clubInfo.president_id) {
        this.isClubPresident = userInfo.id === this.clubInfo.president_id
      }
    },
    
    async loadParticipants() {
      try {
        const res = await getActivityParticipants(this.activityId, {
          page: 0,
          size: 100
        })
        console.log('参与者列表响应:', res)
        
        if (res.success === true) {
          this.participantList = res.data.content || []
        }
      } catch (error) {
        console.error('加载参与者列表失败', error)
      }
    },
    
    async loadStatistics() {
      try {
        const res = await getActivityStatistics(this.activityId)
        console.log('统计数据响应:', res)
        
        if (res.success === true) {
          this.statistics = res.data || {
            sign_up_count: 0,
            check_in_count: 0
          }
          this.statisticsLoaded = true
          this.$nextTick(() => {
            this.initBarChart()
            this.initPieChart()
          })
        }
      } catch (error) {
        console.error('加载统计数据失败', error)
        const errorMessage = error?.data?.message || error?.message || '加载统计数据失败'
        uni.showToast({
          title: errorMessage,
          icon: 'none'
        })
      }
    },
    
    checkParticipation() {
      const userInfo = uni.getStorageSync('userInfo')
      if (userInfo && this.participantList) {
        const participant = this.participantList.find(p => p.userId === userInfo.id)
        if (participant) {
          this.hasCheckedIn = participant.checked_in
        }
      }
    },
    
    switchTab(tab) {
      this.activeTab = tab
      if (tab === 'statistics') {
        this.loadStatistics()
      } else if (tab === 'comments') {
        this.loadComments()
        this.checkCanComment()
      }
    },
    
    async loadComments() {
      try {
        const res = await getActivityComments(this.activityId)
        console.log('评论列表响应:', res)
        
        if (res.success === true) {
          this.commentList = res.data
        }
      } catch (error) {
        console.error('加载评论列表失败', error)
      }
    },
    
    async checkCanComment() {
      try {
        const res = await checkCanComment(this.activityId)
        console.log('是否可以评论响应:', res)
        
        if (res.success === true) {
          this.canComment = res.data.canComment
        }
      } catch (error) {
        console.error('检查是否可以评论失败', error)
        this.canComment = false
      }
    },
    
    async submitComment() {
      if (!this.commentContent.trim()) {
        return
      }
      
      try {
        const res = await addActivityComment(this.activityId, this.commentContent)
        console.log('提交评论响应:', res)
        
        if (res.success === true) {
          uni.showToast({
            title: '评论成功',
            icon: 'success'
          })
          this.commentContent = ''
          this.loadComments()
        } else {
          uni.showToast({
            title: res.message || '评论失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('提交评论失败', error)
        const errorMessage = error?.message || error?.data?.message || '评论失败，请重试'
        uni.showToast({
          title: errorMessage,
          icon: 'none'
        })
      }
    },
    
    async joinActivity() {
      try {
        const res = await joinActivity(this.activityId, uni.getStorageSync('userInfo').id)
        console.log('报名响应:', res)
        
        if (res.success === true) {
          uni.showToast({
            title: '报名成功',
            icon: 'success'
          })
          this.loadParticipants()
        } else {
          uni.showToast({
            title: res.message || '报名失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('报名失败', error)
        const errorMessage = error?.message || error?.data?.message || '报名失败，请重试'
        uni.showToast({
          title: errorMessage,
          icon: 'none'
        })
      }
    },
    
    async checkInActivity() {
      try {
        const res = await checkInActivity(this.activityId, uni.getStorageSync('userInfo').id)
        console.log('签到响应:', res)
        
        if (res.success === true) {
          uni.showToast({
            title: '签到成功',
            icon: 'success'
          })
          this.loadParticipants()
        } else {
          uni.showToast({
            title: res.message || '签到失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('签到失败', error)
        const errorMessage = error?.message || error?.data?.message || '签到失败，请重试'
        uni.showToast({
          title: errorMessage,
          icon: 'none'
        })
      }
    },
    
    goToClubDetail() {
      uni.navigateTo({
        url: `/pages/club-detail/club-detail?id=${this.activityInfo.club_id}`
      })
    },
    
    editActivity() {
      uni.navigateTo({
        url: `/pages/activity-edit/activity-edit?id=${this.activityId}`
      })
    },
    
    archiveActivity() {
      uni.showModal({
        title: '提示',
        content: '确定要归档该活动吗？',
        success: async (res) => {
          if (res.confirm) {
            try {
              const res = await archiveActivity(this.activityId)
              console.log('归档响应:', res)
              
              if (res.success === true) {
                uni.showToast({
                  title: '已归档',
                  icon: 'success'
                })
                setTimeout(() => {
                  uni.navigateBack()
                }, 1500)
              } else {
                uni.showToast({
                  title: res.message || '归档失败',
                  icon: 'none'
                })
              }
            } catch (error) {
              console.error('归档失败', error)
              const errorMessage = error?.message || error?.data?.message || '归档失败，请重试'
              uni.showToast({
                title: errorMessage,
                icon: 'none'
              })
            }
          }
        }
      })
    },
    
    formatDate(dateStr) {
      if (!dateStr) return ''
      const date = new Date(dateStr)
      return `${date.getMonth() + 1}月${date.getDate()}日`
    },
    
    formatTimestamp(timestamp) {
      if (!timestamp) return ''
      const date = new Date(timestamp)
      return `${date.getMonth() + 1}月${date.getDate()}日 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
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
    
    getPieGradient() {
      return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    
    initBarChart() {
      new uCharts({
        $this: this,
        canvasId: 'barChart',
        type: 'column',
        padding: [10, 10, 0, 10],
        legend: {
          show: false
        },
        fontSize: 12,
        background: '#FFFFFF',
        pixelRatio: this.pixelRatio,
        animation: true,
        categories: ['报名', '签到'],
        series: [{
          name: '人数',
          data: [
            {
              value: this.statistics.sign_up_count || 0,
              color: '#f59e0b'
            },
            {
              value: this.statistics.check_in_count || 0,
              color: '#52c41a'
            }
          ]
        }],
        xAxis: {
          disableGrid: true,
          axisLine: true,
          axisLineColor: '#CCCCCC'
        },
        yAxis: {
          min: 0,
          gridType: 'dash',
          splitNumber: 5,
          format: (val) => {
            return val.toFixed(0)
          }
        },
        dataLabel: true,
        width: this.cWidth * this.pixelRatio,
        height: this.cHeight * this.pixelRatio,
        extra: {
          column: {
            type: 'group',
            width: this.cWidth * this.pixelRatio * 0.4 / 2,
            barBorderRadius: [8, 8, 8, 8]
          }
        }
      })
    },
    
    initPieChart() {
      new uCharts({
        $this: this,
        canvasId: 'pieChart',
        type: 'pie',
        fontSize: 12,
        padding: [10, 10, 0, 10],
        legend: {
          show: true,
          position: 'right',
          float: 'center',
          itemGap: 10,
          padding: 5,
          lineHeight: 20,
          margin: 5
        },
        background: '#FFFFFF',
        pixelRatio: this.pixelRatio,
        series: [{
          name: '报名',
          data: this.statistics.sign_up_count || 0,
          color: '#f59e0b'
        }, {
          name: '签到',
          data: this.statistics.check_in_count || 0,
          color: '#52c41a'
        }],
        animation: true,
        width: this.cWidth * this.pixelRatio,
        height: this.cHeight * this.pixelRatio,
        dataLabel: true,
        extra: {
          pie: {
            lableWidth: 15,
            offsetAngle: -90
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
  background: rgba(255, 240, 220, 0.6);
  padding-bottom: 120rpx;
}

.activity-header {
  background: linear-gradient(135deg, #ffb347, #ffcc80);
  padding: 60rpx 40rpx;
  color: #fff;
}

.activity-title {
  display: block;
  font-size: 40rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
}

.activity-desc {
  display: block;
  font-size: 28rpx;
  opacity: 0.9;
  margin-bottom: 30rpx;
}

.activity-meta {
  margin-bottom: 30rpx;
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 10rpx;
  margin-bottom: 15rpx;
}

.meta-label {
  font-size: 24rpx;
  opacity: 0.8;
  min-width: 120rpx;
}

.meta-value {
  font-size: 24rpx;
  opacity: 0.9;
}

.activity-status {
  margin-top: 20rpx;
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
  background: rgba(82, 196, 26, 0.3);
  color: #fff;
}

.audit-tag.required {
  background: rgba(250, 140, 22, 0.3);
  color: #fff;
}

.audit-tag.passed {
  background: rgba(82, 196, 26, 0.3);
  color: #fff;
}

.audit-tag.rejected {
  background: rgba(255, 77, 79, 0.3);
  color: #fff;
}

.status-tag.draft {
  background: #d9d9d9;
  color: #fff;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.status-tag.active {
  background: #52c41a;
  color: #fff;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.status-tag.published {
  background: #1890ff;
  color: #fff;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.status-tag.ongoing {
  background: #52c41a;
  color: #fff;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.status-tag.ended {
  background: #fa8c16;
  color: #fff;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.status-tag.completed {
  background: #fa8c16;
  color: #fff;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.status-tag.archived {
  background: #ff4d4f;
  color: #fff;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.audit-tag.not-required {
  background: #1890ff;
  color: #fff;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.audit-tag.required {
  background: #fa8c16;
  color: #fff;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.audit-tag.passed {
  background: #52c41a;
  color: #fff;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.audit-tag.rejected {
  background: #ff4d4f;
  color: #fff;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.status-tag.checked {
  background: #f6ffed;
  color: #52c41a;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
  border: 1rpx solid #52c41a;
}

.status-tag.unchecked {
  background: #fff7e6;
  color: #fa8c16;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
  border: 1rpx solid #fa8c16;
}

.tabs {
  display: flex;
  background: #fff;
  border-bottom: 1rpx solid #f0f0f0;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 30rpx 0;
  font-size: 28rpx;
  color: #666;
  position: relative;
}

.tab-item.active {
  color: #ffb347;
  font-weight: bold;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60rpx;
  height: 4rpx;
  background: #ffb347;
  border-radius: 2rpx;
}

.tab-content {
  padding: 20rpx;
}

.participant-item {
  background: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.participant-header {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-bottom: 10rpx;
}

.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  font-weight: bold;
}

.participant-info {
  flex: 1;
}

.participant-name {
  display: block;
  font-size: 30rpx;
  color: #333;
}

.join-time {
  display: block;
  font-size: 24rpx;
  color: #999;
}

.empty {
  text-align: center;
  padding: 60rpx;
  color: #999;
  font-size: 28rpx;
}

.statistics-content {
  padding: 20rpx;
}

.chart-container {
  background: #fff;
  border-radius: 16rpx;
  padding: 40rpx;
}

.chart-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
}

.stats-cards {
  display: flex;
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.stats-card {
  flex: 1;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12rpx;
  padding: 30rpx;
  text-align: center;
}

.signup-card {
  background: linear-gradient(135deg, #f59e0b 0%, #f59e0b 100%);
}

.checkin-card {
  background: linear-gradient(135deg, #52c41a 0%, #52c41a 100%);
}

.stats-label {
  display: block;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 10rpx;
}

.stats-value {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
}

.chart-section {
  margin-top: 30rpx;
}

.echarts-container {
  background: #f8f8f8;
  border-radius: 12rpx;
  padding: 20rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.echarts-item {
  background: #FFFFFF;
}
/* #ifdef H5 */
.echarts-item {
  width: 700rpx;
  height: 500rpx;
}
/* #endif */
/* #ifndef H5 */
.echarts-item {
  width: 500rpx;
  height: 350rpx;
}
/* #endif */

.pie-chart {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40rpx;
  background: #f8f8f8;
  border-radius: 12rpx;
}

.bottom-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #fff;
  padding: 20rpx 40rpx;
  display: flex;
  gap: 20rpx;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.bottom-actions .action-btn {
  flex: 1;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 28rpx;
  border-radius: 40rpx;
  border: none;
}

.action-btn.join {
  background: linear-gradient(135deg, #ffb347, #ffcc80);
  color: #fff;
}

.action-btn.checkin {
  background: #52c41a;
  color: #fff;
}

.action-btn.edit {
  background: #1890ff;
  color: #fff;
}

.action-btn.archive {
  background: #ff4d4f;
  color: #fff;
}

.action-btn.join-club {
  background: #d9d9d9;
  color: #fff;
}

.comments-content {
  padding: 20rpx;
  position: relative;
  min-height: 500rpx;
  padding-bottom: 140rpx;
}

.comment-form-container {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #fff;
  border-top: 1rpx solid #e8e8e8;
  padding: 20rpx;
  z-index: 10;
}

.comment-form {
  display: flex;
  align-items: stretch;
  gap: 15rpx;
  width: 100%;
  max-width: 750rpx;
  margin: 0 auto;
  box-sizing: border-box;
}

.comment-input {
  flex: 1;
  min-height: 80rpx;
  max-height: 150rpx;
  padding: 20rpx;
  border: 1rpx solid #e8e8e8;
  border-radius: 40rpx;
  font-size: 28rpx;
  resize: none;
  box-sizing: border-box;
}

.comment-input.disabled {
  background: #f5f5f5;
  color: #999;
}

.comment-btn {
  min-height: 80rpx;
  padding: 0 40rpx;
  background: linear-gradient(135deg, #ffb347, #ffcc80);
  color: #fff;
  border: none;
  border-radius: 40rpx;
  font-size: 26rpx;
  font-weight: bold;
  white-space: nowrap;
  display: flex;
  align-items: center;
  justify-content: center;
}

.comment-btn.disabled {
  background: #d9d9d9;
  color: #fff;
}

.comment-btn:disabled {
  opacity: 0.6;
}

.comment-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.comment-item {
  background: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
  display: flex;
  gap: 20rpx;
}

.comment-avatar {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  font-weight: bold;
  flex-shrink: 0;
}

.comment-info {
  flex: 1;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10rpx;
}

.comment-username {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
}

.comment-time {
  font-size: 22rpx;
  color: #999;
}

.comment-content {
  font-size: 26rpx;
  color: #333;
  line-height: 1.5;
}
</style>
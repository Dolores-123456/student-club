<template>
  <view class="container">
    <view class="club-header">
      <text class="club-name">{{ clubInfo.name }}</text>
      <text class="club-desc">{{ clubInfo.description }}</text>
      <view class="club-meta">
          <view class="meta-item">
            <uni-icons type="person" size="14" color="rgba(255,255,255,0.8)"></uni-icons>
            <text>{{ clubInfo.president_name || '未设置' }}</text>
          </view>
          <view class="meta-item">
            <uni-icons type="calendar" size="14" color="rgba(255,255,255,0.8)"></uni-icons>
            <text>{{ formatDate(clubInfo.create_time) }}</text>
          </view>
          <view class="meta-item">
            <uni-icons type="personadd" size="14" color="rgba(255,255,255,0.8)"></uni-icons>
            <text>{{ memberCount }}人</text>
          </view>
          <view class="meta-item">
            <text class="status-tag" :class="getStatusClass(clubInfo.status)">{{ getStatusText(clubInfo.status) }}</text>
          </view>
        </view>
    </view>
    
    <view class="tabs">
      <view 
        class="tab-item" 
        :class="{ active: activeTab === 'members' }"
        @click="switchTab('members')"
      >
        <text>成员</text>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: activeTab === 'activities' }"
        @click="switchTab('activities')"
      >
        <text>活动</text>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: activeTab === 'applications' }"
        @click="switchTab('applications')"
      >
        <text>申请</text>
      </view>
    </view>
    
    <view class="tab-content">
        <view v-if="activeTab === 'members'" class="member-list">
          <view class="member-item" v-for="member in memberList" :key="member.id">
            <view class="member-info">
              <view class="member-header">
                <view class="avatar">{{ member.username.charAt(0) }}</view>
                <text class="member-name">{{ member.username }}</text>
              </view>
              <text class="member-time">{{ formatDate(member.join_time) }}</text>
            </view>
            <view class="member-actions" v-if="isPresident && member.user_id !== clubInfo.president_id">
              <button class="action-btn remove" size="mini" @click="removeMember(member.user_id)">移除</button>
            </view>
          </view>
        
        <view class="empty" v-if="memberList.length === 0 && !loading">
          <text>暂无成员</text>
        </view>
      </view>
      
      <view v-if="activeTab === 'activities'" class="activity-list">
        <view class="activity-item" v-for="activity in activityList" :key="activity.id" @click="goToActivityDetail(activity.id)">
          <view class="activity-info">
            <text class="activity-name">{{ activity.title }}</text>
            <text class="activity-desc">{{ activity.content }}</text>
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
              <text class="status-tag" :class="getActivityStatusClass(activity.status)">{{ getActivityStatusText(activity.status) }}</text>
              <text class="audit-tag" :class="getAuditStatusClass(activity.audit_status)">{{ getAuditStatusText(activity.audit_status) }}</text>
            </view>
          </view>
          <text class="activity-arrow">›</text>
        </view>
        
        <view class="empty" v-if="activityList.length === 0 && !loading">
          <text>暂无活动</text>
        </view>
      </view>
      
      <view v-if="activeTab === 'applications'" class="application-list">
        <view class="application-item" v-for="app in applicationList" :key="app.id">
          <view class="application-info">
            <view class="applicant-header">
              <view class="avatar">{{ app.applicant_name.charAt(0) }}</view>
              <text class="applicant-name">{{ app.applicant_name }}</text>
            </view>
            <view class="application-details">
              <text class="apply-desc">{{ app.description }}</text>
              <view class="apply-meta">
                <text class="apply-time">{{ formatDate(app.create_time) }}</text>
                <text class="apply-status" :class="getStatusClass(app.status)">{{ getStatusText(app.status) }}</text>
              </view>
            </view>
          </view>
          <view class="application-actions" v-if="isPresident && app.status === 'PENDING'">
            <button class="action-btn approve" size="mini" @click="approveApplication(app.id)">同意</button>
            <button class="action-btn reject" size="mini" @click="rejectApplication(app.id)">拒绝</button>
          </view>
        </view>
        
        <view class="empty" v-if="applicationList.length === 0 && !loading">
          <text>暂无申请</text>
        </view>
      </view>
    </view>
    
    <view class="bottom-actions">
      <button class="action-btn apply" @click="showApplyModal" v-if="!isMember && !isPresident && !isAdmin">申请加入</button>
      <button class="action-btn edit" @click="editClub" v-if="isPresident || isAdmin">编辑社团</button>
      <button class="action-btn dissolve" @click="dissolveClub" v-if="isAdmin">解散社团</button>
      <button class="action-btn publish" @click="publishActivity" v-if="isPresident">发布活动</button>
    </view>
    
    <uni-popup ref="applyPopup" type="dialog">
      <view class="popup-content">
        <!-- <view class="popup-header">
          <text class="popup-title">申请加入社团</text>
        </view> -->
        <view class="popup-body">
          <text class="label">申请理由</text>
          <uni-easyinput 
            v-model="applyReason" 
            placeholder="请输入申请理由"
            type="textarea"
            :maxlength="200"
            :clearable="true"
          ></uni-easyinput>
        </view>
        <view class="popup-footer">
          <button class="popup-btn cancel" @click="closeApplyModal">取消</button>
          <button class="popup-btn confirm" @click="applyClub">确认</button>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script>
import { getClubDetail, getClubMembers, getClubApplications, applyClub, approveClubApplication, rejectClubApplication, removeClubMember, dissolveClub, getActivityList } from '@/api/index.js'

export default {
  data() {
    return {
      clubId: null,
      clubInfo: {},
      memberList: [],
      memberCount: 0,
      applicationList: [],
      activityList: [],
      activeTab: 'members',
      loading: false,
      isMember: false,
      isPresident: false,
      isAdmin: false,
      applyReason: ''
    }
  },
  
  onLoad(options) {
    this.clubId = options.id
    this.checkAdmin()
    this.loadClubDetail()
    this.loadMembers().then(() => {
      this.loadActivities()
    })
    this.loadApplications()
  },
  
  onShow() {
    this.loadClubDetail()
    this.loadMembers().then(() => {
      this.loadActivities()
    })
    this.loadApplications()
  },
  
  methods: {
    async loadClubDetail() {
      try {
        const res = await getClubDetail(this.clubId)
        console.log('社团详情响应:', res)
        
        if (res.success === true) {
          this.clubInfo = res.data
        }
      } catch (error) {
        console.error('加载社团详情失败', error)
      }
    },
    
    async loadMembers() {
      try {
        const res = await getClubMembers(this.clubId, {
          page: 0,
          size: 100
        })
        console.log('社团成员响应:', res)
        
        if (res.success === true) {
          this.memberList = res.data.content || []
          this.memberCount = res.data.total_elements || 0
          this.checkMembership()
        }
        return res
      } catch (error) {
        console.error('加载成员列表失败', error)
        throw error
      }
    },
    
    async loadApplications() {
      try {
        const res = await getClubApplications(this.clubId, {
          page: 0,
          size: 100
        })
        console.log('社团申请响应:', res)
        
        if (res.success === true) {
          this.applicationList = res.data.content || []
        }
      } catch (error) {
        console.error('加载申请列表失败', error)
      }
    },
    
    async loadActivities() {
      try {
        const params = {
          club_id: this.clubId,
          page: 0,
          size: 100
        }
        
        if (!this.isPresident && !this.isAdmin) {
          params.audit_status = 'NOT_REQUIRED,PASSED'
        }
        
        const res = await getActivityList(params)
        console.log('社团活动响应:', res)
        
        if (res.success === true) {
          this.activityList = res.data.content || []
        }
      } catch (error) {
        console.error('加载活动列表失败', error)
      }
    },
    
    checkMembership() {
      const userInfo = uni.getStorageSync('userInfo')
      if (userInfo && this.memberList) {
        const member = this.memberList.find(m => m.user_id === userInfo.id)
        if (member) {
          this.isMember = true
        } else {
          this.isMember = false
        }
      }
      
      if (userInfo && this.clubInfo.president_id) {
        this.isPresident = userInfo.id === this.clubInfo.president_id
      }
    },
    
    checkAdmin() {
      const userInfo = uni.getStorageSync('userInfo')
      console.log('checkAdmin - userInfo:', userInfo)
      console.log('checkAdmin - userInfo.role:', userInfo?.role)
      
      if (userInfo && userInfo.role) {
        this.isAdmin = userInfo.role === 'ADMIN'
        console.log('checkAdmin - isAdmin:', this.isAdmin)
      }
    },
    
    switchTab(tab) {
      this.activeTab = tab
    },
    
    showApplyModal() {
      this.applyReason = ''
      this.$refs.applyPopup.open()
    },
    
    closeApplyModal() {
      this.$refs.applyPopup.close()
    },
    
    async applyClub() {
      if (!this.applyReason || this.applyReason.trim() === '') {
        uni.showToast({
          title: '请输入申请理由',
          icon: 'none'
        })
        return
      }
      
      try {
        const res = await applyClub(this.clubId, {
          user_id: uni.getStorageSync('userInfo').id,
          description: this.applyReason
        })
        console.log('申请加入响应:', res)
        
        if (res.success === true) {
          uni.showToast({
            title: '申请已提交',
            icon: 'success'
          })
          this.applyReason = ''
          this.closeApplyModal()
          this.loadApplications()
        } else {
          uni.showToast({
            title: res.message || '申请失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('申请失败', error)
        const errorMessage = error?.message || error?.data?.message || '申请失败，请重试'
        uni.showToast({
          title: errorMessage,
          icon: 'none'
        })
      }
    },
    
    async approveApplication(applicationId) {
      try {
        const res = await approveClubApplication(applicationId)
        console.log('同意申请响应:', res)
        
        if (res.success === true) {
          uni.showToast({
            title: '已同意申请',
            icon: 'success'
          })
          this.loadApplications()
          this.loadMembers()
        } else {
          uni.showToast({
            title: res.message || '操作失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('同意申请失败', error)
        uni.showToast({
          title: '操作失败，请重试',
          icon: 'none'
        })
      }
    },
    
    async rejectApplication(applicationId) {
      try {
        const res = await rejectClubApplication(applicationId)
        console.log('拒绝申请响应:', res)
        
        if (res.success === true) {
          uni.showToast({
            title: '已拒绝申请',
            icon: 'success'
          })
          this.loadApplications()
        } else {
          uni.showToast({
            title: res.message || '操作失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('拒绝申请失败', error)
        uni.showToast({
          title: '操作失败，请重试',
          icon: 'none'
        })
      }
    },
    
    async removeMember(userId) {
      uni.showModal({
        title: '提示',
        content: '确定要移除该成员吗？',
        success: async (res) => {
          if (res.confirm) {
            try {
              const res = await removeClubMember(this.clubId, userId)
              console.log('移除成员响应:', res)
              
              if (res.success === true) {
                uni.showToast({
                  title: '已移除成员',
                  icon: 'success'
                })
                this.loadMembers()
              } else {
                uni.showToast({
                  title: res.message || '操作失败',
                  icon: 'none'
                })
              }
            } catch (error) {
              console.error('移除成员失败', error)
              uni.showToast({
                title: '操作失败，请重试',
                icon: 'none'
              })
            }
          }
        }
      })
    },
    
    publishActivity() {
      uni.switchTab({
        url: '/pages/activities/activities'
      })
    },
    
    editClub() {
      uni.navigateTo({
        url: `/pages/club-edit/club-edit?id=${this.clubId}`
      })
    },
    
    dissolveClub() {
      uni.showModal({
        title: '警告',
        content: '确定要解散社团吗？此操作不可恢复！',
        success: async (res) => {
          if (res.confirm) {
            try {
              const res = await dissolveClub(this.clubId)
              console.log('解散社团响应:', res)
              
              if (res.success === true) {
                uni.showToast({
                  title: '社团已解散',
                  icon: 'success'
                })
                setTimeout(() => {
                  uni.switchTab({
                    url: '/pages/clubs/clubs'
                  })
                }, 1500)
              } else {
                uni.showToast({
                  title: res.message || '操作失败',
                  icon: 'none'
                })
              }
            } catch (error) {
              console.error('解散社团失败', error)
              uni.showToast({
                title: '操作失败，请重试',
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
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    },
    
    getStatusText(status) {
      const clubStatusMap = {
        'ACTIVE': '活跃',
        'DISBANDED': '已解散',
        'INACTIVE': '未激活'
      }
      
      const applicationStatusMap = {
        'PENDING': '待审核',
        'APPROVED': '已同意',
        'REJECTED': '已拒绝'
      }
      
      return clubStatusMap[status] || applicationStatusMap[status] || status
    },
    
    getStatusClass(status) {
      const clubClassMap = {
        'ACTIVE': 'active',
        'DISBANDED': 'disbanded',
        'INACTIVE': 'inactive'
      }
      
      const applicationClassMap = {
        'PENDING': 'pending',
        'APPROVED': 'approved',
        'REJECTED': 'rejected'
      }
      
      return clubClassMap[status] || applicationClassMap[status] || ''
    },
    
    goToActivityDetail(activityId) {
      uni.navigateTo({
        url: `/pages/activity-detail/activity-detail?id=${activityId}`
      })
    },
    
    formatTimestamp(timestamp) {
      if (!timestamp) return ''
      const date = new Date(timestamp)
      return `${date.getMonth() + 1}月${date.getDate()}日 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
    },
    
    getActivityStatusText(status) {
      const statusMap = {
        'ACTIVE': '活跃',
        'ENDED': '已结束'
      }
      return statusMap[status] || status
    },
    
    getActivityStatusClass(status) {
      const classMap = {
        'ACTIVE': 'active',
        'ENDED': 'ended'
      }
      return classMap[status] || ''
    },
    
    getAuditStatusText(status) {
      const statusMap = {
        'NOT_REQUIRED': '无需审核',
        'REQUIRED': '需要审核',
        'PASSED': '已通过',
        'REJECTED': '已拒绝'
      }
      return statusMap[status] || status
    },
    
    getAuditStatusClass(status) {
      const classMap = {
        'NOT_REQUIRED': 'not-required',
        'REQUIRED': 'required',
        'PASSED': 'passed',
        'REJECTED': 'rejected'
      }
      return classMap[status] || ''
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

.club-header {
  background: linear-gradient(135deg, #ffb347, #ffcc80);
  padding: 60rpx 40rpx;
  color: #fff;
}

.club-name {
  display: block;
  font-size: 40rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
}

.club-desc {
  display: block;
  font-size: 28rpx;
  opacity: 0.9;
  margin-bottom: 30rpx;
}

.status-tag {
  padding: 4rpx 16rpx;
  border-radius: 12rpx;
  font-size: 22rpx;
}

.status-tag.active {
  background: rgba(255, 255, 255, 0.2);
}

.status-tag.disbanded {
  background: rgba(255, 77, 79, 0.2);
}

.status-tag.inactive {
  background: rgba(153, 153, 153, 0.2);
}

.club-meta {
  display: flex;
  gap: 30rpx;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 10rpx;
  font-size: 24rpx;
  opacity: 0.8;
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

.member-item, .application-item {
  background: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.member-info, .application-info {
  flex: 1;
}

.applicant-header {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-bottom: 20rpx;
}

.member-header {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-bottom: 10rpx;
}

.avatar {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  font-size: 32rpx;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
}

.member-name, .applicant-name {
  display: block;
  font-size: 30rpx;
  color: #333;
}

.application-details {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.apply-desc {
  display: block;
  font-size: 26rpx;
  color: #666;
}

.apply-meta {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.apply-status {
  display: inline-block;
  padding: 4rpx 16rpx;
  border-radius: 12rpx;
  font-size: 22rpx;
}

.apply-status.pending {
  background: #fff7e6;
  color: #fa8c16;
}

.apply-status.approved {
  background: #f6ffed;
  color: #52c41a;
}

.apply-status.rejected {
  background: #fff1f0;
  color: #ff4d4f;
}

.member-time, .member-role, .apply-time {
  display: block;
  font-size: 24rpx;
  color: #999;
}

.member-actions, .application-actions {
  display: flex;
  gap: 20rpx;
}

.action-btn {
  padding: 10rpx 30rpx;
  font-size: 24rpx;
  border-radius: 20rpx;
  border: none;
}

.action-btn.approve {
  background: #52c41a;
  color: #fff;
}

.action-btn.reject {
  background: #ff4d4f;
  color: #fff;
}

.action-btn.remove {
  background: #ff4d4f;
  color: #fff;
}

.empty {
  text-align: center;
  padding: 60rpx;
  color: #999;
  font-size: 28rpx;
}

.popup-content {
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  width: 600rpx;
  max-width: 90%;
}

.popup-header {
  padding: 40rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.popup-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.popup-body {
  padding: 40rpx;
}

.popup-footer {
  padding: 30rpx 40rpx;
  display: flex;
  gap: 20rpx;
  border-top: 1rpx solid #f0f0f0;
}

.popup-btn {
  flex: 1;
  height: 88rpx;
  line-height: 88rpx;
  font-size: 30rpx;
  border-radius: 12rpx;
  border: none;
}

.popup-btn.cancel {
  background: #f5f5f5;
  color: #666;
}

.popup-btn.confirm {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.activity-item {
  background: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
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

.activity-meta .meta-item {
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

.activity-status .status-tag {
  display: inline-block;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  font-size: 22rpx;
}

.activity-status .status-tag.active {
  background: #f6ffed;
  color: #52c41a;
}

.activity-status .status-tag.draft {
  background: #f0f0f0;
  color: #999;
}

.activity-status .status-tag.published {
  background: #e6f7ff;
  color: #1890ff;
}

.activity-status .status-tag.ongoing {
  background: #f6ffed;
  color: #52c41a;
}

.activity-status .status-tag.ended {
  background: #fff7e6;
  color: #fa8c16;
}

.activity-status .status-tag.archived {
  background: #fff1f0;
  color: #ff4d4f;
}

.activity-status .audit-tag {
  display: inline-block;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  font-size: 22rpx;
}

.activity-status .audit-tag.not-required {
  background: #f6ffed;
  color: #52c41a;
}

.activity-status .audit-tag.required {
  background: #fff7e6;
  color: #fa8c16;
}

.activity-status .audit-tag.passed {
  background: #f6ffed;
  color: #52c41a;
}

.activity-status .audit-tag.rejected {
  background: #fff1f0;
  color: #ff4d4f;
}

.activity-arrow {
  font-size: 48rpx;
  color: #999;
  margin-left: 20rpx;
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
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-btn.apply {
  background: linear-gradient(135deg, #ffb347, #ffcc80);
  color: #fff;
}

.action-btn.publish {
  background: #52c41a;
  color: #fff;
}

.action-btn.edit {
  background: #1890ff;
  color: #fff;
}

.action-btn.dissolve {
  background: #ff4d4f;
  color: #fff;
}
</style>
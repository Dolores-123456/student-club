<template>
  <view class="container">
    <view class="form">
      <view class="form-item">
        <text class="label">活动标题</text>
        <uni-easyinput 
          v-model="formData.title" 
          placeholder="请输入活动标题"
          :clearable="true"
        ></uni-easyinput>
      </view>
      
      <view class="form-item">
        <text class="label">活动内容</text>
        <uni-easyinput 
          v-model="formData.content" 
          placeholder="请输入活动内容"
          type="textarea"
          :maxlength="500"
          :clearable="true"
        ></uni-easyinput>
      </view>
      
      <view class="form-item">
        <text class="label">所属社团</text>
        <uni-data-select 
          v-model="formData.club_id" 
          :localdata="clubOptions"
          placeholder="请选择所属社团"
        ></uni-data-select>
      </view>
      
      <view class="form-item">
        <text class="label">开始时间</text>
        <uni-datetime-picker 
          type="datetime" 
          v-model="formData.start_time"
          placeholder="请选择开始时间"
        ></uni-datetime-picker>
      </view>
      
      <view class="form-item">
        <text class="label">活动地点</text>
        <uni-easyinput 
          v-model="formData.location" 
          placeholder="请输入活动地点"
          :clearable="true"
        ></uni-easyinput>
      </view>
      
      <view class="form-item">
        <text class="label">审核状态</text>
        <uni-data-select 
          v-model="formData.audit_status" 
          :localdata="auditStatusOptions"
          placeholder="请选择审核状态"
        ></uni-data-select>
      </view>
      
      <button class="submit-btn" @click="handleSubmit" :loading="loading">发布活动</button>
    </view>
  </view>
</template>

<script>
import { createActivity, getClubList } from '@/api/index.js'

export default {
  data() {
    return {
      formData: {
        title: '',
        content: '',
        club_id: '',
        start_time: '',
        location: '',
        audit_status: 'NOT_REQUIRED'
      },
      clubOptions: [],
      auditStatusOptions: [
        { value: 'NOT_REQUIRED', text: '无需审核' },
        { value: 'REQUIRED', text: '需要审核' }
      ],
      loading: false
    }
  },
  
  onLoad(options) {
    if (options.club_id) {
      this.formData.club_id = options.club_id
    }
    this.loadClubList()
  },
  
  methods: {
    async loadClubList() {
      try {
        const userInfo = uni.getStorageSync('userInfo')
        if (!userInfo || !userInfo.id) return
        
        const res = await getClubList({
          president_id: userInfo.id,
          page: 0,
          size: 100
        })
        console.log('社团列表响应:', res)
        
        if (res.success === true) {
          this.clubOptions = (res.data.content || []).map(club => ({
            value: club.id,
            text: club.name
          }))
        }
      } catch (error) {
        console.error('加载社团列表失败', error)
      }
    },
    
    async handleSubmit() {
      if (!this.formData.title) {
        uni.showToast({
          title: '请输入活动标题',
          icon: 'none'
        })
        return
      }
      
      if (!this.formData.content) {
        uni.showToast({
          title: '请输入活动内容',
          icon: 'none'
        })
        return
      }
      
      if (!this.formData.club_id) {
        uni.showToast({
          title: '请选择所属社团',
          icon: 'none'
        })
        return
      }
      
      if (!this.formData.start_time) {
        uni.showToast({
          title: '请选择开始时间',
          icon: 'none'
        })
        return
      }
      
      if (!this.formData.location) {
        uni.showToast({
          title: '请输入活动地点',
          icon: 'none'
        })
        return
      }
      
      if (!this.formData.audit_status) {
        uni.showToast({
          title: '请选择审核状态',
          icon: 'none'
        })
        return
      }
      
      const submitData = {
        ...this.formData,
        start_time: new Date(this.formData.start_time).getTime()
      }
      
      this.loading = true
      try {
        const res = await createActivity(submitData)
        console.log('发布活动响应:', res)
        
        if (res.success === true) {
          uni.showToast({
            title: '发布成功',
            icon: 'success'
          })
          
          setTimeout(() => {
            uni.switchTab({
              url: '/pages/activities/activities'
            })
          }, 1500)
        } else {
          uni.showToast({
            title: res.message || '发布失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('发布活动失败', error)
        const errorMessage = error?.message || error?.data?.message || '发布失败，请重试'
        uni.showToast({
          title: errorMessage,
          icon: 'none'
        })
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20rpx;
}

.form {
  background: #fff;
  border-radius: 16rpx;
  padding: 40rpx;
}

.form-item {
  margin-bottom: 40rpx;
}

.label {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 20rpx;
  font-weight: bold;
}

.submit-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  font-size: 32rpx;
  border: none;
  border-radius: 44rpx;
  margin-top: 40rpx;
}
</style>
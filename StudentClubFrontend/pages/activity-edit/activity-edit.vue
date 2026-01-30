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
      
      <!-- <view class="form-item">
        <text class="label">审核状态</text>
        <uni-data-select 
          v-model="formData.audit_status" 
          :localdata="auditStatusOptions"
          placeholder="请选择审核状态"
        ></uni-data-select>
      </view> -->
      
      <button class="submit-btn" @click="handleSubmit" :loading="loading">保存修改</button>
    </view>
  </view>
</template>

<script>
import { getActivityDetail, updateActivity } from '@/api/index.js'

export default {
  data() {
    return {
      activityId: null,
      formData: {
        title: '',
        content: '',
        start_time: '',
        location: '',
        audit_status: 'NOT_REQUIRED'
      },
      auditStatusOptions: [
        { value: 'NOT_REQUIRED', text: '无需审核' },
        { value: 'REQUIRED', text: '需要审核' },
        { value: 'PASSED', text: '已通过' },
        { value: 'REJECTED', text: '已拒绝' }
      ],
      loading: false
    }
  },
  
  onLoad(options) {
    this.activityId = options.id
    this.loadActivityDetail()
  },
  
  methods: {
    async loadActivityDetail() {
      try {
        const res = await getActivityDetail(this.activityId)
        if (res.success === true) {
          this.formData.title = res.data.title
          this.formData.content = res.data.content
          this.formData.start_time = res.data.start_time
          this.formData.location = res.data.location
          this.formData.audit_status = res.data.audit_status
        }
      } catch (error) {
        console.error('加载活动详情失败', error)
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
      
      this.loading = true
      try {
        const submitData = {
          title: this.formData.title,
          content: this.formData.content,
          start_time: new Date(this.formData.start_time).getTime(),
          location: this.formData.location,
          audit_status: this.formData.audit_status
        }
        
        const res = await updateActivity(this.activityId, submitData)
        if (res.success === true) {
          uni.showToast({
            title: '修改成功',
            icon: 'success'
          })
          
          setTimeout(() => {
            uni.redirectTo({
              url: `/pages/activity-detail/activity-detail?id=${this.activityId}`
            })
          }, 1500)
        } else {
          uni.showToast({
            title: res.message || '修改失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('修改活动失败', error)
        const errorMessage = error?.message || error?.data?.message || '修改失败，请重试'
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
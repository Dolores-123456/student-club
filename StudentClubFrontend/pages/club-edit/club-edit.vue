<template>
  <view class="container">
    <view class="form">
      <view class="form-item">
        <text class="label">社团名称</text>
        <uni-easyinput 
          v-model="formData.name" 
          placeholder="请输入社团名称"
          :clearable="true"
        ></uni-easyinput>
      </view>
      
      <view class="form-item">
        <text class="label">社团描述</text>
        <uni-easyinput 
          v-model="formData.description" 
          placeholder="请输入社团描述"
          type="textarea"
          :maxlength="200"
          :clearable="true"
        ></uni-easyinput>
      </view>
      
      <view class="form-item">
        <text class="label">社团负责人</text>
        <uni-data-select 
          v-model="formData.president_id" 
          :localdata="userList" 
          placeholder="请选择社团负责人"
          :clear="true"
        ></uni-data-select>
      </view>
      
      <button class="submit-btn" @click="handleSubmit" :loading="loading">保存修改</button>
    </view>
  </view>
</template>

<script>
import { getClubDetail, updateClub, getUserList } from '@/api/index.js'

export default {
  data() {
    return {
      clubId: null,
      formData: {
        name: '',
        description: '',
        president_id: null
      },
      loading: false,
      userList: []
    }
  },
  
  onLoad(options) {
    this.clubId = options.id
    this.loadUserList()
    this.loadClubDetail()
  },
  
  methods: {
    async loadUserList() {
      try {
        const res = await getUserList({
          keyword: ''
        })
        console.log('用户列表响应:', res)
        
        if (res.success === true) {
          this.userList = (res.data || []).map(user => ({
            value: user.id,
            text: user.nickname || user.username
          }))
        }
      } catch (error) {
        console.error('加载用户列表失败', error)
      }
    },
    
    async loadClubDetail() {
      try {
        const res = await getClubDetail(this.clubId)
        console.log('社团详情响应:', res)
        
        if (res.success === true) {
          this.formData.name = res.data.name
          this.formData.description = res.data.description
          this.formData.president_id = res.data.president_id
        }
      } catch (error) {
        console.error('加载社团详情失败', error)
      }
    },
    
    async handleSubmit() {
      if (!this.formData.name) {
        uni.showToast({
          title: '请输入社团名称',
          icon: 'none'
        })
        return
      }
      
      if (!this.formData.description) {
        uni.showToast({
          title: '请输入社团描述',
          icon: 'none'
        })
        return
      }
      
      if (!this.formData.president_id) {
        uni.showToast({
          title: '请选择社团负责人',
          icon: 'none'
        })
        return
      }
      
      this.loading = true
      try {
        const res = await updateClub(this.clubId, this.formData)
        console.log('更新社团响应:', res)
        
        if (res.success === true) {
          uni.showToast({
            title: '修改成功',
            icon: 'success'
          })
          
          setTimeout(() => {
            uni.navigateBack()
          }, 1500)
        } else {
          uni.showToast({
            title: res.message || '修改失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('修改社团失败', error)
        uni.showToast({
          title: '修改失败，请重试',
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
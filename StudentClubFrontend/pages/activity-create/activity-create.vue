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
      
      <view class="form-item">
        <text class="label">活动图片</text>
        <view class="image-picker">
          <view class="image-preview" v-if="formData.image" @click="chooseImage">
            <image :src="formData.image" mode="aspectFill" class="preview-image"></image>
            <view class="image-mask">
              <text class="change-text">更换图片</text>
            </view>
          </view>
          <view class="image-placeholder" v-else @click="chooseImage">
            <uni-icons type="camera" size="40" color="#999"></uni-icons>
            <text class="placeholder-text">从本地选择图片</text>
            <text class="placeholder-tip">或使用下方按钮</text>
          </view>
        </view>
        <view class="image-actions">
          <button class="action-btn-small" @click.stop="randomImage">🎲 随机图片</button>
        </view>
      </view>
      
      <button class="submit-btn" @click="handleSubmit" :loading="loading">发布活动</button>
    </view>
  </view>
</template>

<script>
import { getClubList } from '@/api/index.js'
import { getImageByKeyword, getRandomImage } from '@/utils/imageLibrary.js'

export default {
  data() {
    return {
      formData: {
        title: '',
        content: '',
        club_id: '',
        start_time: '',
        location: '',
        audit_status: 'NOT_REQUIRED',
        image: ''
      },
      clubOptions: [],
      auditStatusOptions: [
        { value: 'NOT_REQUIRED', text: '无需审核' },
        { value: 'REQUIRED', text: '需要审核' }
      ],
      loading: false,
      isLocalImage: false
    }
  },
  
  onLoad(options) {
    if (options.club_id) {
      this.formData.club_id = options.club_id
    }
    this.loadClubList()
  },
  
  onImageSelected(url) {
    this.formData.image = url
    this.isLocalImage = false
    uni.showToast({
      title: '已选择图片',
      icon: 'success'
    })
  },
  
  methods: {
    async loadClubList() {
      try {
        const userInfo = uni.getStorageSync('userInfo')
        if (!userInfo || !userInfo.id) return
        
        const res = await getClubList({
          president_id: userInfo.id,
          status: 'ACTIVE',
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
      
      this.loading = true
      
      try {
        let imageUrl = this.formData.image
        
        if (!imageUrl) {
          imageUrl = getImageByKeyword(this.formData.title)
        }
        
        if (this.isLocalImage && imageUrl) {
          uni.showLoading({
            title: '上传图片中...'
          })
          const uploadedUrl = await this.uploadLocalImage(imageUrl)
          uni.hideLoading()
          if (uploadedUrl) {
            imageUrl = uploadedUrl
          } else {
            throw new Error('图片上传失败')
          }
        }
        
        const res = await this.createActivityWithImage(imageUrl)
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
        uni.showToast({
          title: error.message || '发布失败，请重试',
          icon: 'none'
        })
      } finally {
        this.loading = false
      }
    },
    
    chooseImage() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          this.formData.image = res.tempFilePaths[0]
          this.isLocalImage = true
        }
      })
    },
    
    randomImage() {
      this.formData.image = getRandomImage('activity')
      this.isLocalImage = false
      uni.showToast({
        title: '已随机选择图片',
        icon: 'success'
      })
    },
    
    uploadLocalImage(filePath) {
      return new Promise((resolve, reject) => {
        const token = uni.getStorageSync('token')
        const fullUrl = 'http://localhost:8080/api/upload/image'
        
        uni.uploadFile({
          url: fullUrl,
          filePath: filePath,
          name: 'file',
          header: {
            'Authorization': token ? `Bearer ${token}` : ''
          },
          success: (res) => {
            console.log('上传图片响应:', res)
            try {
              const data = JSON.parse(res.data)
              if (data.success && data.data) {
                resolve(data.data)
              } else {
                reject(new Error(data.message || '上传失败'))
              }
            } catch (e) {
              reject(new Error('解析响应失败'))
            }
          },
          fail: (err) => {
            console.error('上传图片失败:', err)
            reject(err)
          }
        })
      })
    },
    
    createActivityWithImage(imageUrl) {
      return new Promise((resolve, reject) => {
        const token = uni.getStorageSync('token')
        const fullUrl = 'http://localhost:8080/api/activities'
        
        const formData = new FormData()
        const requestBlob = new Blob([JSON.stringify({
          title: this.formData.title,
          content: this.formData.content,
          club_id: this.formData.club_id,
          start_time: new Date(this.formData.start_time).getTime(),
          location: this.formData.location,
          audit_status: this.formData.audit_status,
          image: imageUrl
        })], { type: 'application/json' })
        formData.append('request', requestBlob)
        
        const xhr = new XMLHttpRequest()
        xhr.open('POST', fullUrl)
        xhr.setRequestHeader('Authorization', token ? `Bearer ${token}` : '')
        
        xhr.onload = function() {
          if (xhr.status === 200) {
            try {
              const response = JSON.parse(xhr.responseText)
              resolve(response)
            } catch (e) {
              reject(new Error('解析响应失败'))
            }
          } else {
            reject(new Error('请求失败'))
          }
        }
        
        xhr.onerror = function() {
          reject(new Error('网络错误'))
        }
        
        xhr.send(formData)
      })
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

.image-picker {
  margin-top: 20rpx;
}

.image-preview {
  position: relative;
  width: 100%;
  height: 400rpx;
  border-radius: 16rpx;
  overflow: hidden;
  border: 2rpx dashed #ddd;
}

.preview-image {
  width: 100%;
  height: 100%;
  display: block;
}

.image-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.image-preview:active .image-mask {
  opacity: 1;
}

.change-text {
  color: #fff;
  font-size: 28rpx;
}

.image-placeholder {
  width: 100%;
  height: 400rpx;
  border-radius: 16rpx;
  border: 2rpx dashed #ddd;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #fafafa;
}

.placeholder-text {
  margin-top: 20rpx;
  font-size: 28rpx;
  color: #999;
}

.placeholder-tip {
  margin-top: 10rpx;
  font-size: 24rpx;
  color: #bbb;
}

.image-actions {
  display: flex;
  gap: 20rpx;
  margin-top: 20rpx;
}

.action-btn-small {
  flex: 1;
  height: 72rpx;
  line-height: 72rpx;
  background: #f5f5f5;
  color: #666;
  font-size: 26rpx;
  border: none;
  border-radius: 36rpx;
}

.action-btn-small:active {
  background: #e8e8e8;
}
</style>

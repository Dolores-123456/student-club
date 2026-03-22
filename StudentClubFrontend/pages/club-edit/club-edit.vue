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
      
      <view class="form-item">
        <text class="label">社团图片</text>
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
      
      <button class="submit-btn" @click="handleSubmit" :loading="loading">保存修改</button>
    </view>
  </view>
</template>

<script>
import { getClubDetail, getUserList } from '@/api/index.js'
import { getRandomImage, getImageByKeyword } from '@/utils/imageLibrary.js'

export default {
  data() {
    return {
      clubId: null,
      formData: {
        name: '',
        description: '',
        president_id: null,
        image: ''
      },
      loading: false,
      userList: [],
      isLocalImage: false
    }
  },
  
  onLoad(options) {
    this.clubId = options.id
    this.loadUserList()
    this.loadClubDetail()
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
          this.formData.image = res.data.image || ''
          this.isLocalImage = false
        }
      } catch (error) {
        console.error('加载社团详情失败', error)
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
          console.log('选择的图片:', this.formData.image)
        }
      })
    },
    
    randomImage() {
      this.formData.image = getRandomImage('club')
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
    
    updateClubWithImage(imageUrl) {
      return new Promise((resolve, reject) => {
        const token = uni.getStorageSync('token')
        const fullUrl = 'http://localhost:8080/api/clubs/' + this.clubId
        
        const requestData = {
          name: this.formData.name,
          description: this.formData.description,
          president_id: this.formData.president_id,
          image: imageUrl
        }
        
        console.log('更新社团请求数据:', JSON.stringify(requestData))
        
        uni.request({
          url: fullUrl,
          method: 'PUT',
          data: requestData,
          header: {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : ''
          },
          success: (res) => {
            console.log('更新社团响应:', res)
            if (res.data) {
              resolve(res.data)
            } else {
              reject(new Error('更新失败'))
            }
          },
          fail: (err) => {
            console.error('更新社团失败:', err)
            reject(err)
          }
        })
      })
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
        let imageUrl = this.formData.image
        console.log('初始图片URL:', imageUrl, 'isLocalImage:', this.isLocalImage)
        
        if (!imageUrl) {
          imageUrl = getImageByKeyword(this.formData.name)
          console.log('自动生成图片URL:', imageUrl)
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
        
        console.log('最终图片URL:', imageUrl)
        const res = await this.updateClubWithImage(imageUrl)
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
          title: error.message || '修改失败，请重试',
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
  border: 2rpx dashed #ddd;
  border-radius: 16rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f9f9f9;
}

.placeholder-text {
  margin-top: 20rpx;
  color: #999;
  font-size: 28rpx;
}

.placeholder-tip {
  margin-top: 10rpx;
  color: #bbb;
  font-size: 24rpx;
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

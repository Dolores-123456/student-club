<template>
  <view class="image-library">
    <view class="header">
      <text class="title">📸 图片库</text>
      <text class="subtitle">长按图片复制链接或保存到手机</text>
    </view>
    
    <view class="category-tabs">
      <scroll-view scroll-x class="tab-scroll">
        <view class="tab-item" :class="{ active: currentCategory === 'all' }" @click="switchCategory('all')">
          <text>全部</text>
        </view>
        <view class="tab-item" :class="{ active: currentCategory === 'club' }" @click="switchCategory('club')">
          <text>社团</text>
        </view>
        <view class="tab-item" :class="{ active: currentCategory === 'activity' }" @click="switchCategory('activity')">
          <text>活动</text>
        </view>
        <view class="tab-item" :class="{ active: currentCategory === 'sports' }" @click="switchCategory('sports')">
          <text>体育</text>
        </view>
        <view class="tab-item" :class="{ active: currentCategory === 'academic' }" @click="switchCategory('academic')">
          <text>学术</text>
        </view>
        <view class="tab-item" :class="{ active: currentCategory === 'arts' }" @click="switchCategory('arts')">
          <text>艺术</text>
        </view>
        <view class="tab-item" :class="{ active: currentCategory === 'music' }" @click="switchCategory('music')">
          <text>音乐</text>
        </view>
        <view class="tab-item" :class="{ active: currentCategory === 'social' }" @click="switchCategory('social')">
          <text>社交</text>
        </view>
      </scroll-view>
    </view>
    
    <view class="image-grid">
      <view class="image-card" v-for="(image, index) in displayedImages" :key="index" @click="selectImage(image.url)" @longpress="showImageOptions(image)">
        <image :src="image.url" mode="aspectFill" class="image-thumb" />
        <view class="image-overlay">
          <text class="image-index">{{ index + 1 }}</text>
        </view>
      </view>
    </view>
    
    <view class="gradient-section">
      <text class="section-title">🎨 渐变背景库</text>
      <view class="gradient-grid">
        <view 
          class="gradient-card" 
          v-for="(gradient, index) in gradients" 
          :key="index"
          :style="{ background: gradient }"
          @longpress="copyGradient(gradient)"
        >
          <text class="gradient-index">{{ index + 1 }}</text>
        </view>
      </view>
    </view>
    
    <view class="tips">
      <text class="tips-title">💡 使用提示：</text>
      <text class="tips-text">• 长按图片可复制链接或保存到手机</text>
      <text class="tips-text">• 创建社团/活动时会自动分配图片</text>
      <text class="tips-text">• 根据标题关键词智能匹配图片类型</text>
    </view>
    
    <uni-popup ref="imagePopup" type="bottom">
      <view class="popup-content">
        <view class="popup-actions">
          <button class="popup-btn" @click="copyImageUrl">📋 复制链接</button>
          <button class="popup-btn" @click="saveImageToPhone">💾 保存到手机</button>
          <button class="popup-btn cancel" @click="closePopup">取消</button>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script>
import { getRandomImage, getImageByKeyword, getStableImage, getRandomGradient } from '@/utils/imageLibrary.js'

export default {
  data() {
    return {
      currentCategory: 'all',
      selectedImage: null,
      categories: {
        club: 10,
        activity: 10,
        sports: 5,
        academic: 5,
        arts: 5,
        music: 5,
        social: 5
      },
      gradients: []
    }
  },
  
  computed: {
    displayedImages() {
      if (this.currentCategory === 'all') {
        const allImages = []
        for (const [category, count] of Object.entries(this.categories)) {
          for (let i = 0; i < count; i++) {
            allImages.push({
              url: getRandomImage(category),
              category
            })
          }
        }
        return allImages
      } else {
        const images = []
        const count = this.categories[this.currentCategory] || 10
        for (let i = 0; i < count; i++) {
          images.push({
            url: getRandomImage(this.currentCategory),
            category: this.currentCategory
          })
        }
        return images
      }
    }
  },
  
  created() {
    this.gradients = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      'linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)',
      'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
      'linear-gradient(135deg, #f8b500 0%, #fceabb 100%)',
      'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
      'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
      'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    ]
  },
  
  methods: {
    switchCategory(category) {
      this.currentCategory = category
    },
    
    selectImage(url) {
      // 返回选中的图片 URL 到上一个页面
      const pages = getCurrentPages()
      if (pages.length > 1) {
        const prevPage = pages[pages.length - 2]
        // 调用上一页面的图片选择回调
        if (prevPage && prevPage.onImageSelected) {
          prevPage.onImageSelected(url)
        }
      }
      uni.navigateBack()
    },
    
    showImageOptions(image) {
      this.selectedImage = image
      this.$refs.imagePopup.open()
    },
    
    closePopup() {
      this.$refs.imagePopup.close()
      this.selectedImage = null
    },
    
    copyImageUrl() {
      if (this.selectedImage) {
        uni.setClipboardData({
          data: this.selectedImage.url,
          success: () => {
            uni.showToast({
              title: '链接已复制',
              icon: 'success'
            })
          }
        })
      }
      this.closePopup()
    },
    
    saveImageToPhone() {
      if (this.selectedImage) {
        uni.showLoading({
          title: '保存中...'
        })
        
        uni.downloadFile({
          url: this.selectedImage.url,
          success: (res) => {
            if (res.statusCode === 200) {
              uni.saveImageToPhotosAlbum({
                filePath: res.tempFilePath,
                success: () => {
                  uni.hideLoading()
                  uni.showToast({
                    title: '已保存到相册',
                    icon: 'success'
                  })
                },
                fail: (err) => {
                  uni.hideLoading()
                  console.error('保存失败', err)
                  uni.showToast({
                    title: '保存失败',
                    icon: 'none'
                  })
                }
              })
            } else {
              uni.hideLoading()
              uni.showToast({
                title: '下载失败',
                icon: 'none'
              })
            }
          },
          fail: (err) => {
            uni.hideLoading()
            console.error('下载失败', err)
            uni.showToast({
              title: '下载失败',
              icon: 'none'
            })
          }
        })
      }
      this.closePopup()
    },
    
    copyGradient(gradient) {
      uni.setClipboardData({
        data: gradient,
        success: () => {
          uni.showToast({
            title: '渐变样式已复制',
            icon: 'success'
          })
        }
      })
    }
  }
}
</script>

<style scoped>
.image-library {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 40rpx;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60rpx 30rpx 40rpx;
  text-align: center;
}

.title {
  display: block;
  font-size: 48rpx;
  color: #fff;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.subtitle {
  display: block;
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.9);
}

.category-tabs {
  background: #fff;
  padding: 20rpx 0;
  margin-bottom: 20rpx;
}

.tab-scroll {
  white-space: nowrap;
}

.tab-item {
  display: inline-block;
  padding: 12rpx 30rpx;
  margin: 0 10rpx;
  border-radius: 30rpx;
  background: #f5f5f5;
  transition: all 0.3s;
}

.tab-item text {
  font-size: 28rpx;
  color: #666;
}

.tab-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.tab-item.active text {
  color: #fff;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  padding: 20rpx;
}

.image-card {
  position: relative;
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.image-thumb {
  width: 100%;
  height: 300rpx;
  display: block;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.image-card:active .image-overlay {
  opacity: 1;
}

.image-index {
  color: #fff;
  font-size: 32rpx;
  font-weight: bold;
}

.gradient-section {
  padding: 30rpx 20rpx;
}

.section-title {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.gradient-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15rpx;
}

.gradient-card {
  height: 150rpx;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.1);
}

.gradient-index {
  color: #fff;
  font-size: 24rpx;
  font-weight: bold;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.3);
}

.tips {
  margin: 40rpx 20rpx;
  padding: 30rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.tips-title {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 15rpx;
}

.tips-text {
  display: block;
  font-size: 26rpx;
  color: #666;
  line-height: 1.8;
}

.popup-content {
  background: #fff;
  border-radius: 30rpx 30rpx 0 0;
  padding: 40rpx 30rpx;
}

.popup-actions {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.popup-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  font-size: 32rpx;
  border: none;
  border-radius: 44rpx;
}

.popup-btn.cancel {
  background: #f5f5f5;
  color: #666;
}
</style>

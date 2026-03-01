<template>
  <view class="container">
    <view class="header">
      <text class="header-title">社团统计分析</text>
      <text class="header-desc">查看社团数据统计</text>
    </view>
    
    <view class="stats-cards">
      <view class="stats-card total-card">
        <text class="stats-label">社团总数</text>
        <text class="stats-value">{{ statistics.total || 0 }}</text>
      </view>
      <view class="stats-card active-card">
        <text class="stats-label">活跃社团</text>
        <text class="stats-value">{{ statistics.active || 0 }}</text>
      </view>
      <view class="stats-card disbanded-card">
        <text class="stats-label">已解散</text>
        <text class="stats-value">{{ statistics.disbanded || 0 }}</text>
      </view>
    </view>
    
    <view class="chart-section">
      <view class="chart-title">社团状态柱状图</view>
      <view class="echarts-container">
        <canvas canvas-id="barChart" id="barChart" class="echarts-item" v-if="statisticsLoaded"></canvas>
      </view>
    </view>
    
    <view class="chart-section">
      <view class="chart-title">社团状态饼图</view>
      <view class="echarts-container">
        <canvas canvas-id="pieChart" id="pieChart" class="echarts-item" v-if="statisticsLoaded"></canvas>
      </view>
    </view>
  </view>
</template>

<script>
import { getClubStatistics } from '@/api/index.js'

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
      statistics: {
        total: 0,
        active: 0,
        disbanded: 0
      },
      statisticsLoaded: false,
      cWidth: 0,
      cHeight: 0,
      pixelRatio: 1
    }
  },
  
  onLoad() {
    // #ifdef H5
    this.cWidth = uni.upx2px(650)
    this.cHeight = uni.upx2px(400)
    // #endif
    // #ifndef H5
    this.cWidth = uni.upx2px(450)
    this.cHeight = uni.upx2px(300)
    // #endif
    this.loadStatistics()
  },
  
  methods: {
    async loadStatistics() {
      try {
        const res = await getClubStatistics()
        console.log('社团统计数据响应:', res)
        
        if (res.success === true) {
          this.statistics = res.data || {
            total: 0,
            active: 0,
            disbanded: 0
          }
          this.statisticsLoaded = true
          this.$nextTick(() => {
            this.initBarChart()
            this.initPieChart()
          })
        }
      } catch (error) {
        console.error('加载社团统计数据失败', error)
        uni.showToast({
          title: '加载统计数据失败',
          icon: 'none'
        })
      }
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
        categories: ['活跃', '已解散'],
        series: [{
          name: '社团数量',
          data: [
            {
              value: this.statistics.active || 0,
              color: '#52c41a'
            },
            {
              value: this.statistics.disbanded || 0,
              color: '#ff4d4f'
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
          name: '活跃',
          data: this.statistics.active || 0,
          color: '#52c41a'
        }, {
          name: '已解散',
          data: this.statistics.disbanded || 0,
          color: '#ff4d4f'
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
  background: #f5f5f5;
  padding: 20rpx;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40rpx;
  border-radius: 16rpx;
  margin-bottom: 30rpx;
}

.header-title {
  display: block;
  font-size: 36rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 10rpx;
}

.header-desc {
  display: block;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.stats-cards {
  display: flex;
  gap: 20rpx;
  margin-bottom: 30rpx;
}

.stats-card {
  flex: 1;
  background: #fff;
  border-radius: 12rpx;
  padding: 30rpx 20rpx;
  text-align: center;
}

.stats-label {
  display: block;
  font-size: 24rpx;
  color: #666;
  margin-bottom: 15rpx;
}

.stats-value {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
}

.total-card .stats-value {
  color: #667eea;
}

.active-card .stats-value {
  color: #52c41a;
}

.disbanded-card .stats-value {
  color: #ff4d4f;
}

.chart-section {
  margin-top: 30rpx;
}

.chart-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  padding-left: 10rpx;
}

.echarts-container {
  background: #f8f8f8;
  border-radius: 12rpx;
  padding: 20rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: visible;
}

.echarts-item {
  background: #FFFFFF;
}
/* #ifdef H5 */
.echarts-item {
  width: 650rpx;
  height: 400rpx;
}
/* #endif */
/* #ifndef H5 */
.echarts-item {
  width: 450rpx;
  height: 300rpx;
}
/* #endif */
</style>

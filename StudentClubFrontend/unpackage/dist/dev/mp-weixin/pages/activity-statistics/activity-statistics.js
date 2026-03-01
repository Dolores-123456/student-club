"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const uChartsModule = require("../../static/js/u-charts.js");
const uCharts = uChartsModule.default || uChartsModule;
const _sfc_main = {
  data() {
    return {
      statistics: {
        total: 0,
        active: 0,
        ended: 0
      },
      statisticsLoaded: false,
      cWidth: 0,
      cHeight: 0,
      pixelRatio: 1
    };
  },
  onLoad() {
    this.cWidth = common_vendor.index.upx2px(450);
    this.cHeight = common_vendor.index.upx2px(300);
    this.loadStatistics();
  },
  methods: {
    async loadStatistics() {
      try {
        const res = await api_index.getActivityGlobalStatistics();
        common_vendor.index.__f__("log", "at pages/activity-statistics/activity-statistics.vue:81", "活动统计数据响应:", res);
        if (res.success === true) {
          this.statistics = res.data || {
            total: 0,
            active: 0,
            ended: 0
          };
          this.statisticsLoaded = true;
          this.$nextTick(() => {
            this.initBarChart();
            this.initPieChart();
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-statistics/activity-statistics.vue:96", "加载活动统计数据失败", error);
        common_vendor.index.showToast({
          title: "加载统计数据失败",
          icon: "none"
        });
      }
    },
    initBarChart() {
      new uCharts({
        $this: this,
        canvasId: "barChart",
        type: "column",
        padding: [10, 10, 0, 10],
        legend: {
          show: false
        },
        fontSize: 12,
        background: "#FFFFFF",
        pixelRatio: this.pixelRatio,
        animation: true,
        categories: ["进行中", "已结束"],
        series: [{
          name: "活动数量",
          data: [
            {
              value: this.statistics.active || 0,
              color: "#1890ff"
            },
            {
              value: this.statistics.ended || 0,
              color: "#fa8c16"
            }
          ]
        }],
        xAxis: {
          disableGrid: true,
          axisLine: true,
          axisLineColor: "#CCCCCC"
        },
        yAxis: {
          min: 0,
          gridType: "dash",
          splitNumber: 5,
          format: (val) => {
            return val.toFixed(0);
          }
        },
        dataLabel: true,
        width: this.cWidth * this.pixelRatio,
        height: this.cHeight * this.pixelRatio,
        extra: {
          column: {
            type: "group",
            width: this.cWidth * this.pixelRatio * 0.4 / 2,
            barBorderRadius: [8, 8, 8, 8]
          }
        }
      });
    },
    initPieChart() {
      new uCharts({
        $this: this,
        canvasId: "pieChart",
        type: "pie",
        fontSize: 12,
        padding: [10, 10, 0, 10],
        legend: {
          show: true,
          position: "right",
          float: "center",
          itemGap: 10,
          padding: 5,
          lineHeight: 20,
          margin: 5
        },
        background: "#FFFFFF",
        pixelRatio: this.pixelRatio,
        series: [{
          name: "进行中",
          data: this.statistics.active || 0,
          color: "#1890ff"
        }, {
          name: "已结束",
          data: this.statistics.ended || 0,
          color: "#fa8c16"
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
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.statistics.total || 0),
    b: common_vendor.t($data.statistics.active || 0),
    c: common_vendor.t($data.statistics.ended || 0),
    d: $data.statisticsLoaded
  }, $data.statisticsLoaded ? {} : {}, {
    e: $data.statisticsLoaded
  }, $data.statisticsLoaded ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-4d867e7e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/activity-statistics/activity-statistics.js.map

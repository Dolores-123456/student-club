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
        disbanded: 0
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
        const res = await api_index.getClubStatistics();
        common_vendor.index.__f__("log", "at pages/club-statistics/club-statistics.vue:81", "社团统计数据响应:", res);
        if (res.success === true) {
          this.statistics = res.data || {
            total: 0,
            active: 0,
            disbanded: 0
          };
          this.statisticsLoaded = true;
          this.$nextTick(() => {
            this.initBarChart();
            this.initPieChart();
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-statistics/club-statistics.vue:96", "加载社团统计数据失败", error);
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
        categories: ["活跃", "已解散"],
        series: [{
          name: "社团数量",
          data: [
            {
              value: this.statistics.active || 0,
              color: "#52c41a"
            },
            {
              value: this.statistics.disbanded || 0,
              color: "#ff4d4f"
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
          name: "活跃",
          data: this.statistics.active || 0,
          color: "#52c41a"
        }, {
          name: "已解散",
          data: this.statistics.disbanded || 0,
          color: "#ff4d4f"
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
    c: common_vendor.t($data.statistics.disbanded || 0),
    d: $data.statisticsLoaded
  }, $data.statisticsLoaded ? {} : {}, {
    e: $data.statisticsLoaded
  }, $data.statisticsLoaded ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-23fbe217"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/club-statistics/club-statistics.js.map

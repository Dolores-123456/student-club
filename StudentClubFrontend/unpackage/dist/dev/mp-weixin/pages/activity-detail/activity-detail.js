"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const uChartsModule = require("../../static/js/u-charts.js");
const uCharts = uChartsModule.default || uChartsModule;
const _sfc_main = {
  data() {
    return {
      activityId: null,
      activityInfo: {},
      clubInfo: {},
      clubMembers: [],
      participantList: [],
      activeTab: "participants",
      loading: false,
      hasCheckedIn: false,
      isClubPresident: false,
      statistics: {
        sign_up_count: 0,
        check_in_count: 0
      },
      statisticsLoaded: false,
      cWidth: 0,
      cHeight: 0,
      pixelRatio: 1
    };
  },
  computed: {
    hasJoined() {
      const userInfo = common_vendor.index.getStorageSync("userInfo");
      if (!userInfo || !userInfo.id)
        return false;
      return this.participantList.some((p) => p.user_id === userInfo.id);
    },
    hasCheckedIn() {
      const userInfo = common_vendor.index.getStorageSync("userInfo");
      if (!userInfo || !userInfo.id)
        return false;
      const participant = this.participantList.find((p) => p.user_id === userInfo.id);
      return participant ? participant.checkin_time !== null : false;
    },
    canJoin() {
      const userInfo = common_vendor.index.getStorageSync("userInfo");
      if (!userInfo || !userInfo.id)
        return false;
      const isClubMember = this.clubMembers.some((member) => member.user_id === userInfo.id);
      const isActivityActive = this.activityInfo.status === "ACTIVE";
      return isClubMember && isActivityActive;
    },
    canCheckIn() {
      const userInfo = common_vendor.index.getStorageSync("userInfo");
      if (!userInfo || !userInfo.id)
        return false;
      const isParticipant = this.participantList.some((p) => p.user_id === userInfo.id);
      const isActivityActive = this.activityInfo.status === "ACTIVE";
      return isParticipant && isActivityActive;
    },
    maxCount() {
      const result = Math.max(this.statistics.sign_up_count || 0, this.statistics.check_in_count || 0, 1);
      common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:178", "maxCount计算:", { sign_up_count: this.statistics.sign_up_count, check_in_count: this.statistics.check_in_count, result });
      return result;
    },
    signupBarHeight() {
      if (!this.statistics.sign_up_count || this.statistics.sign_up_count === 0)
        return "20rpx";
      const maxCount = this.maxCount;
      const percentage = this.statistics.sign_up_count / maxCount * 100;
      const height = Math.max(percentage, 20);
      common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:187", "报名柱状图高度计算:", { count: this.statistics.sign_up_count, maxCount, percentage, height: `${height}%` });
      return `${height}%`;
    },
    checkinBarHeight() {
      if (!this.statistics.check_in_count || this.statistics.check_in_count === 0)
        return "20rpx";
      const maxCount = this.maxCount;
      const percentage = this.statistics.check_in_count / maxCount * 100;
      const height = Math.max(percentage, 20);
      common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:196", "签到柱状图高度计算:", { count: this.statistics.check_in_count, maxCount, percentage, height: `${height}%` });
      return `${height}%`;
    }
  },
  onLoad(options) {
    this.activityId = options.id;
    this.cWidth = common_vendor.index.upx2px(500);
    this.cHeight = common_vendor.index.upx2px(350);
    this.loadActivityDetail();
    this.loadParticipants();
  },
  methods: {
    async loadActivityDetail() {
      try {
        const res = await api_index.getActivityDetail(this.activityId);
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:219", "活动详情响应:", res);
        if (res.success === true) {
          this.activityInfo = res.data;
          this.loadClubDetail();
          this.checkParticipation();
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:227", "加载活动详情失败", error);
      }
    },
    async loadClubDetail() {
      try {
        const res = await api_index.getClubDetail(this.activityInfo.club_id);
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:234", "社团详情响应:", res);
        if (res.success === true) {
          this.clubInfo = res.data;
          this.checkClubPresident();
          this.loadClubMembers();
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:242", "加载社团详情失败", error);
      }
    },
    async loadClubMembers() {
      try {
        const res = await api_index.getClubMembers(this.activityInfo.club_id, {
          page: 0,
          size: 100
        });
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:252", "社团成员响应:", res);
        if (res.success === true) {
          this.clubMembers = res.data.content || [];
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:258", "加载社团成员失败", error);
      }
    },
    checkClubPresident() {
      const userInfo = common_vendor.index.getStorageSync("userInfo");
      if (userInfo && this.clubInfo.president_id) {
        this.isClubPresident = userInfo.id === this.clubInfo.president_id;
      }
    },
    async loadParticipants() {
      try {
        const res = await api_index.getActivityParticipants(this.activityId, {
          page: 0,
          size: 100
        });
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:275", "参与者列表响应:", res);
        if (res.success === true) {
          this.participantList = res.data.content || [];
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:281", "加载参与者列表失败", error);
      }
    },
    async loadStatistics() {
      var _a;
      try {
        const res = await api_index.getActivityStatistics(this.activityId);
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:288", "统计数据响应:", res);
        if (res.success === true) {
          this.statistics = res.data || {
            sign_up_count: 0,
            check_in_count: 0
          };
          this.statisticsLoaded = true;
          this.$nextTick(() => {
            this.initBarChart();
            this.initPieChart();
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:302", "加载统计数据失败", error);
        const errorMessage = ((_a = error == null ? void 0 : error.data) == null ? void 0 : _a.message) || (error == null ? void 0 : error.message) || "加载统计数据失败";
        common_vendor.index.showToast({
          title: errorMessage,
          icon: "none"
        });
      }
    },
    checkParticipation() {
      const userInfo = common_vendor.index.getStorageSync("userInfo");
      if (userInfo && this.participantList) {
        const participant = this.participantList.find((p) => p.userId === userInfo.id);
        if (participant) {
          this.hasCheckedIn = participant.checked_in;
        }
      }
    },
    switchTab(tab) {
      this.activeTab = tab;
      if (tab === "statistics") {
        this.loadStatistics();
      }
    },
    async joinActivity() {
      var _a;
      try {
        const res = await api_index.joinActivity(this.activityId, common_vendor.index.getStorageSync("userInfo").id);
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:331", "报名响应:", res);
        if (res.success === true) {
          common_vendor.index.showToast({
            title: "报名成功",
            icon: "success"
          });
          this.loadParticipants();
        } else {
          common_vendor.index.showToast({
            title: res.message || "报名失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:346", "报名失败", error);
        const errorMessage = (error == null ? void 0 : error.message) || ((_a = error == null ? void 0 : error.data) == null ? void 0 : _a.message) || "报名失败，请重试";
        common_vendor.index.showToast({
          title: errorMessage,
          icon: "none"
        });
      }
    },
    async checkInActivity() {
      var _a;
      try {
        const res = await api_index.checkInActivity(this.activityId, common_vendor.index.getStorageSync("userInfo").id);
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:358", "签到响应:", res);
        if (res.success === true) {
          common_vendor.index.showToast({
            title: "签到成功",
            icon: "success"
          });
          this.loadParticipants();
        } else {
          common_vendor.index.showToast({
            title: res.message || "签到失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:373", "签到失败", error);
        const errorMessage = (error == null ? void 0 : error.message) || ((_a = error == null ? void 0 : error.data) == null ? void 0 : _a.message) || "签到失败，请重试";
        common_vendor.index.showToast({
          title: errorMessage,
          icon: "none"
        });
      }
    },
    goToClubDetail() {
      common_vendor.index.navigateTo({
        url: `/pages/club-detail/club-detail?id=${this.activityInfo.club_id}`
      });
    },
    editActivity() {
      common_vendor.index.navigateTo({
        url: `/pages/activity-edit/activity-edit?id=${this.activityId}`
      });
    },
    archiveActivity() {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要归档该活动吗？",
        success: async (res) => {
          var _a;
          if (res.confirm) {
            try {
              const res2 = await api_index.archiveActivity(this.activityId);
              common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:402", "归档响应:", res2);
              if (res2.success === true) {
                common_vendor.index.showToast({
                  title: "已归档",
                  icon: "success"
                });
                setTimeout(() => {
                  common_vendor.index.navigateBack();
                }, 1500);
              } else {
                common_vendor.index.showToast({
                  title: res2.message || "归档失败",
                  icon: "none"
                });
              }
            } catch (error) {
              common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:419", "归档失败", error);
              const errorMessage = (error == null ? void 0 : error.message) || ((_a = error == null ? void 0 : error.data) == null ? void 0 : _a.message) || "归档失败，请重试";
              common_vendor.index.showToast({
                title: errorMessage,
                icon: "none"
              });
            }
          }
        }
      });
    },
    formatDate(dateStr) {
      if (!dateStr)
        return "";
      const date = new Date(dateStr);
      return `${date.getMonth() + 1}月${date.getDate()}日`;
    },
    formatTimestamp(timestamp) {
      if (!timestamp)
        return "";
      const date = new Date(timestamp);
      return `${date.getMonth() + 1}月${date.getDate()}日 ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    },
    formatDateTime(dateStr) {
      if (!dateStr)
        return "";
      const date = new Date(dateStr);
      return `${date.getMonth() + 1}月${date.getDate()}日 ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    },
    getStatusText(status) {
      const statusMap = {
        "ACTIVE": "活跃",
        "ENDED": "已结束"
      };
      return statusMap[status] || status;
    },
    getStatusClass(status) {
      const classMap = {
        "ACTIVE": "active",
        "ENDED": "ended"
      };
      return classMap[status] || "";
    },
    getAuditText(status) {
      const statusMap = {
        "NOT_REQUIRED": "无需审核",
        "REQUIRED": "需要审核",
        "PASSED": "已通过",
        "REJECTED": "已拒绝"
      };
      return statusMap[status] || status;
    },
    getAuditClass(status) {
      const classMap = {
        "NOT_REQUIRED": "not-required",
        "REQUIRED": "required",
        "PASSED": "passed",
        "REJECTED": "rejected"
      };
      return classMap[status] || "";
    },
    getPieGradient() {
      return "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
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
        categories: ["报名", "签到"],
        series: [{
          name: "人数",
          data: [
            {
              value: this.statistics.sign_up_count || 0,
              color: "#f59e0b"
            },
            {
              value: this.statistics.check_in_count || 0,
              color: "#52c41a"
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
          name: "报名",
          data: this.statistics.sign_up_count || 0,
          color: "#f59e0b"
        }, {
          name: "签到",
          data: this.statistics.check_in_count || 0,
          color: "#52c41a"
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
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.activityInfo.title),
    b: common_vendor.t($data.activityInfo.content),
    c: common_vendor.p({
      type: "calendar",
      size: "16",
      color: "rgba(255,255,255,0.8)"
    }),
    d: common_vendor.t($options.formatDateTime($data.activityInfo.start_time)),
    e: common_vendor.p({
      type: "location",
      size: "16",
      color: "rgba(255,255,255,0.8)"
    }),
    f: common_vendor.t($data.activityInfo.location),
    g: $data.activityInfo.club_name
  }, $data.activityInfo.club_name ? {
    h: common_vendor.p({
      type: "home",
      size: "16",
      color: "rgba(255,255,255,0.8)"
    }),
    i: common_vendor.t($data.activityInfo.club_name)
  } : {}, {
    j: common_vendor.t($options.getStatusText($data.activityInfo.status)),
    k: common_vendor.n($options.getStatusClass($data.activityInfo.status)),
    l: common_vendor.t($options.getAuditText($data.activityInfo.audit_status)),
    m: common_vendor.n($options.getAuditClass($data.activityInfo.audit_status)),
    n: $data.activeTab === "participants" ? 1 : "",
    o: common_vendor.o(($event) => $options.switchTab("participants")),
    p: $data.activeTab === "statistics" ? 1 : "",
    q: common_vendor.o(($event) => $options.switchTab("statistics")),
    r: $data.activeTab === "participants"
  }, $data.activeTab === "participants" ? common_vendor.e({
    s: common_vendor.f($data.participantList, (participant, k0, i0) => {
      return {
        a: common_vendor.t(participant.username.charAt(0)),
        b: common_vendor.t(participant.username),
        c: common_vendor.t($options.formatTimestamp(participant.signup_time)),
        d: common_vendor.t(participant.checkin_time ? "已签到" : "未签到"),
        e: common_vendor.n(participant.checkin_time ? "checked" : "unchecked"),
        f: participant.id
      };
    }),
    t: $data.participantList.length === 0 && !$data.loading
  }, $data.participantList.length === 0 && !$data.loading ? {} : {}) : {}, {
    v: $data.activeTab === "statistics"
  }, $data.activeTab === "statistics" ? common_vendor.e({
    w: common_vendor.t($data.statistics.sign_up_count || 0),
    x: common_vendor.t($data.statistics.check_in_count || 0),
    y: $data.statisticsLoaded
  }, $data.statisticsLoaded ? {} : {}, {
    z: $data.statisticsLoaded
  }, $data.statisticsLoaded ? {} : {}) : {}, {
    A: $data.activityInfo.status !== "ENDED"
  }, $data.activityInfo.status !== "ENDED" ? common_vendor.e({
    B: !$options.hasJoined && $options.canJoin
  }, !$options.hasJoined && $options.canJoin ? {
    C: common_vendor.o((...args) => $options.joinActivity && $options.joinActivity(...args))
  } : {}, {
    D: !$options.hasJoined && !$options.canJoin && $data.activityInfo.status === "ACTIVE"
  }, !$options.hasJoined && !$options.canJoin && $data.activityInfo.status === "ACTIVE" ? {
    E: common_vendor.o((...args) => $options.goToClubDetail && $options.goToClubDetail(...args))
  } : {}, {
    F: $options.hasJoined && !$options.hasCheckedIn && $options.canCheckIn
  }, $options.hasJoined && !$options.hasCheckedIn && $options.canCheckIn ? {
    G: common_vendor.o((...args) => $options.checkInActivity && $options.checkInActivity(...args))
  } : {}, {
    H: $data.isClubPresident
  }, $data.isClubPresident ? {
    I: common_vendor.o((...args) => $options.editActivity && $options.editActivity(...args))
  } : {}, {
    J: $data.isClubPresident
  }, $data.isClubPresident ? {
    K: common_vendor.o((...args) => $options.archiveActivity && $options.archiveActivity(...args))
  } : {}) : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f886daa9"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/activity-detail/activity-detail.js.map

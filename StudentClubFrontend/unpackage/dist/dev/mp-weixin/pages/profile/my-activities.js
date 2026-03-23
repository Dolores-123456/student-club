"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const _sfc_main = {
  data() {
    return {
      activityList: [],
      loading: true
    };
  },
  onShow() {
    this.loadMyActivities();
  },
  methods: {
    async loadMyActivities() {
      try {
        this.loading = true;
        const userInfo = common_vendor.index.getStorageSync("userInfo");
        if (!userInfo || !userInfo.id) {
          this.loading = false;
          return;
        }
        const res = await api_index.getUserActivities(userInfo.id);
        if (res.success === true) {
          this.activityList = res.data;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/profile/my-activities.vue:69", "加载已参加活动失败", error);
      } finally {
        this.loading = false;
      }
    },
    goToActivityDetail(activityId) {
      common_vendor.index.navigateTo({
        url: `/pages/activity-detail/activity-detail?id=${activityId}`
      });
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
    a: $data.activityList.length > 0
  }, $data.activityList.length > 0 ? {
    b: common_vendor.f($data.activityList, (activity, k0, i0) => {
      return {
        a: common_vendor.t(activity.title),
        b: "4f105e06-0-" + i0,
        c: common_vendor.t($options.formatDateTime(activity.start_time)),
        d: "4f105e06-1-" + i0,
        e: common_vendor.t(activity.location),
        f: common_vendor.t($options.getStatusText(activity.status)),
        g: common_vendor.n($options.getStatusClass(activity.status)),
        h: activity.id,
        i: common_vendor.o(($event) => $options.goToActivityDetail(activity.id), activity.id)
      };
    }),
    c: common_vendor.p({
      type: "calendar",
      size: "16",
      color: "#999"
    }),
    d: common_vendor.p({
      type: "location",
      size: "16",
      color: "#999"
    })
  } : !$data.loading ? {} : {}, {
    e: !$data.loading,
    f: $data.loading
  }, $data.loading ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-4f105e06"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/my-activities.js.map

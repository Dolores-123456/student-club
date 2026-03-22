"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const utils_imageLibrary = require("../../utils/imageLibrary.js");
const _sfc_main = {
  data() {
    return {
      activityList: [],
      keyword: "",
      loading: false,
      page: 0,
      size: 10,
      hasMore: true,
      searchTimer: null,
      isClubPresident: false,
      isAdmin: false
    };
  },
  onLoad() {
    this.checkAdmin();
    this.checkClubPresident();
    this.loadActivityList();
  },
  onShow() {
    this.loadActivityList();
  },
  onPullDownRefresh() {
    this.page = 1;
    this.hasMore = true;
    this.loadActivityList();
  },
  onReachBottom() {
    if (this.hasMore && !this.loading) {
      this.page++;
      this.loadActivityList();
    }
  },
  methods: {
    checkAdmin() {
      const userInfo = common_vendor.index.getStorageSync("userInfo");
      if (userInfo && userInfo.role) {
        this.isAdmin = userInfo.role === "ADMIN" || userInfo.role === "admin";
      }
    },
    async checkClubPresident() {
      try {
        const userInfo = common_vendor.index.getStorageSync("userInfo");
        if (!userInfo || !userInfo.id)
          return;
        const res = await api_index.getClubList({
          president_id: userInfo.id,
          page: 0,
          size: 1
        });
        common_vendor.index.__f__("log", "at pages/activities/activities.vue:140", "社团列表响应:", res);
        if (res.success === true) {
          this.isClubPresident = res.data.content && res.data.content.length > 0;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activities/activities.vue:146", "检查社团负责人失败", error);
      }
    },
    async loadActivityList() {
      if (this.loading)
        return;
      this.loading = true;
      try {
        const params = {
          keyword: this.keyword,
          page: this.page,
          size: this.size
        };
        if (!this.isAdmin) {
          params.status = "ACTIVE";
          params.audit_status = ["PASSED", "NOT_REQUIRED"];
        }
        const res = await api_index.getActivityList(params);
        common_vendor.index.__f__("log", "at pages/activities/activities.vue:168", "活动列表响应:", res);
        if (res.success === true) {
          if (this.page === 1) {
            this.activityList = res.data.content || [];
          } else {
            this.activityList = [...this.activityList, ...res.data.content || []];
          }
          this.hasMore = !res.data.last;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activities/activities.vue:180", "加载活动列表失败", error);
      } finally {
        this.loading = false;
        common_vendor.index.stopPullDownRefresh();
      }
    },
    handleSearch() {
      this.page = 1;
      this.hasMore = true;
      this.loadActivityList();
    },
    handleInput(value) {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer);
      }
      this.searchTimer = setTimeout(() => {
        this.page = 0;
        this.hasMore = true;
        this.loadActivityList();
      }, 500);
    },
    handleCancel() {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer);
      }
      this.keyword = "";
      this.page = 0;
      this.hasMore = true;
      this.loadActivityList();
    },
    handleClear() {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer);
      }
      this.keyword = "";
      this.page = 0;
      this.hasMore = true;
      this.loadActivityList();
    },
    goToDetail(id) {
      common_vendor.index.navigateTo({
        url: `/pages/activity-detail/activity-detail?id=${id}`
      });
    },
    goToCreate() {
      common_vendor.index.navigateTo({
        url: "/pages/activity-create/activity-create"
      });
    },
    backToTop() {
      this.activityList = [];
      this.page = 0;
      this.hasMore = true;
      this.loadActivityList();
    },
    async approveActivity(activityId) {
      try {
        const res = await api_index.approveActivity(activityId);
        common_vendor.index.__f__("log", "at pages/activities/activities.vue:247", "同意活动响应:", res);
        if (res.success === true) {
          common_vendor.index.showToast({
            title: "已同意",
            icon: "success"
          });
          this.loadActivityList();
        } else {
          common_vendor.index.showToast({
            title: res.message || "操作失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activities/activities.vue:262", "同意活动失败", error);
        common_vendor.index.showToast({
          title: "操作失败",
          icon: "none"
        });
      }
    },
    async rejectActivity(activityId) {
      try {
        const res = await api_index.rejectActivity(activityId);
        common_vendor.index.__f__("log", "at pages/activities/activities.vue:273", "拒绝活动响应:", res);
        if (res.success === true) {
          common_vendor.index.showToast({
            title: "已拒绝",
            icon: "success"
          });
          this.loadActivityList();
        } else {
          common_vendor.index.showToast({
            title: res.message || "操作失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activities/activities.vue:288", "拒绝活动失败", error);
        common_vendor.index.showToast({
          title: "操作失败",
          icon: "none"
        });
      }
    },
    formatTimestamp(timestamp) {
      if (!timestamp)
        return "";
      const date = new Date(timestamp);
      return `${date.getMonth() + 1}月${date.getDate()}日 ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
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
    getDefaultActivityImage(title) {
      return utils_imageLibrary.getStableImage(title, "activity");
    }
  }
};
if (!Array) {
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  (_easycom_uni_search_bar2 + _easycom_uni_icons2)();
}
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_uni_search_bar + _easycom_uni_icons)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o($options.handleSearch),
    b: common_vendor.o($options.handleInput),
    c: common_vendor.o($options.handleCancel),
    d: common_vendor.o($options.handleClear),
    e: common_vendor.o(($event) => $data.keyword = $event),
    f: common_vendor.p({
      placeholder: "搜索活动",
      modelValue: $data.keyword
    }),
    g: common_vendor.f($data.activityList, (activity, k0, i0) => {
      return common_vendor.e({
        a: activity.image || $options.getDefaultActivityImage(activity.title),
        b: common_vendor.t($options.getStatusText(activity.status)),
        c: common_vendor.n($options.getStatusClass(activity.status)),
        d: common_vendor.t(activity.title),
        e: common_vendor.t($options.getAuditText(activity.audit_status)),
        f: common_vendor.n($options.getAuditClass(activity.audit_status)),
        g: common_vendor.t(activity.content || activity.description),
        h: "aeaf27eb-1-" + i0,
        i: common_vendor.t($options.formatTimestamp(activity.start_time)),
        j: "aeaf27eb-2-" + i0,
        k: common_vendor.t(activity.location),
        l: "aeaf27eb-3-" + i0,
        m: common_vendor.t(activity.registered_count || 0),
        n: common_vendor.t(activity.max_participants || "∞"),
        o: "aeaf27eb-4-" + i0,
        p: common_vendor.t(activity.credit || 0),
        q: $data.isAdmin && activity.audit_status === "REQUIRED" && activity.status !== "ENDED"
      }, $data.isAdmin && activity.audit_status === "REQUIRED" && activity.status !== "ENDED" ? {
        r: common_vendor.o(($event) => $options.approveActivity(activity.id), activity.id),
        s: common_vendor.o(($event) => $options.rejectActivity(activity.id), activity.id)
      } : {}, {
        t: activity.id,
        v: common_vendor.o(($event) => $options.goToDetail(activity.id), activity.id)
      });
    }),
    h: common_vendor.p({
      type: "calendar",
      size: "14",
      color: "#999"
    }),
    i: common_vendor.p({
      type: "location",
      size: "14",
      color: "#999"
    }),
    j: common_vendor.p({
      type: "person",
      size: "14",
      color: "#999"
    }),
    k: common_vendor.p({
      type: "star",
      size: "14",
      color: "#ff9500"
    }),
    l: $data.activityList.length === 0 && !$data.loading
  }, $data.activityList.length === 0 && !$data.loading ? {} : {}, {
    m: $data.loading
  }, $data.loading ? {} : {}, {
    n: $data.isClubPresident
  }, $data.isClubPresident ? {
    o: common_vendor.p({
      type: "plusempty",
      size: "50",
      color: "#fff"
    }),
    p: common_vendor.o((...args) => $options.goToCreate && $options.goToCreate(...args))
  } : {}, {
    q: $data.page > 0
  }, $data.page > 0 ? {
    r: common_vendor.p({
      type: "top",
      size: "50",
      color: "#667eea"
    }),
    s: common_vendor.o((...args) => $options.backToTop && $options.backToTop(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-aeaf27eb"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/activities/activities.js.map

"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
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
      isClubPresident: false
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
    }
  },
  onLoad(options) {
    this.activityId = options.id;
    this.loadActivityDetail();
    this.loadParticipants();
  },
  methods: {
    async loadActivityDetail() {
      try {
        const res = await api_index.getActivityDetail(this.activityId);
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:131", "活动详情响应:", res);
        if (res.success === true) {
          this.activityInfo = res.data;
          this.loadClubDetail();
          this.checkParticipation();
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:139", "加载活动详情失败", error);
      }
    },
    async loadClubDetail() {
      try {
        const res = await api_index.getClubDetail(this.activityInfo.club_id);
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:146", "社团详情响应:", res);
        if (res.success === true) {
          this.clubInfo = res.data;
          this.checkClubPresident();
          this.loadClubMembers();
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:154", "加载社团详情失败", error);
      }
    },
    async loadClubMembers() {
      try {
        const res = await api_index.getClubMembers(this.activityInfo.club_id, {
          page: 0,
          size: 100
        });
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:164", "社团成员响应:", res);
        if (res.success === true) {
          this.clubMembers = res.data.content || [];
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:170", "加载社团成员失败", error);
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
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:187", "参与者列表响应:", res);
        if (res.success === true) {
          this.participantList = res.data.content || [];
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:193", "加载参与者列表失败", error);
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
    },
    async joinActivity() {
      var _a;
      try {
        const res = await api_index.joinActivity(this.activityId, common_vendor.index.getStorageSync("userInfo").id);
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:214", "报名响应:", res);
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
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:229", "报名失败", error);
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
        common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:241", "签到响应:", res);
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
        common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:256", "签到失败", error);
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
              common_vendor.index.__f__("log", "at pages/activity-detail/activity-detail.vue:285", "归档响应:", res2);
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
              common_vendor.index.__f__("error", "at pages/activity-detail/activity-detail.vue:302", "归档失败", error);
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
    p: common_vendor.f($data.participantList, (participant, k0, i0) => {
      return {
        a: common_vendor.t(participant.username),
        b: common_vendor.t($options.formatTimestamp(participant.signup_time)),
        c: common_vendor.t(participant.checkin_time ? "已签到" : "未签到"),
        d: common_vendor.n(participant.checkin_time ? "checked" : "unchecked"),
        e: participant.id
      };
    }),
    q: $data.participantList.length === 0 && !$data.loading
  }, $data.participantList.length === 0 && !$data.loading ? {} : {}, {
    r: $data.activityInfo.status !== "ENDED"
  }, $data.activityInfo.status !== "ENDED" ? common_vendor.e({
    s: !$options.hasJoined && $options.canJoin
  }, !$options.hasJoined && $options.canJoin ? {
    t: common_vendor.o((...args) => $options.joinActivity && $options.joinActivity(...args))
  } : {}, {
    v: !$options.hasJoined && !$options.canJoin && $data.activityInfo.status === "ACTIVE"
  }, !$options.hasJoined && !$options.canJoin && $data.activityInfo.status === "ACTIVE" ? {
    w: common_vendor.o((...args) => $options.goToClubDetail && $options.goToClubDetail(...args))
  } : {}, {
    x: $options.hasJoined && !$options.hasCheckedIn && $options.canCheckIn
  }, $options.hasJoined && !$options.hasCheckedIn && $options.canCheckIn ? {
    y: common_vendor.o((...args) => $options.checkInActivity && $options.checkInActivity(...args))
  } : {}, {
    z: $data.isClubPresident
  }, $data.isClubPresident ? {
    A: common_vendor.o((...args) => $options.editActivity && $options.editActivity(...args))
  } : {}, {
    B: $data.isClubPresident
  }, $data.isClubPresident ? {
    C: common_vendor.o((...args) => $options.archiveActivity && $options.archiveActivity(...args))
  } : {}) : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f886daa9"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/activity-detail/activity-detail.js.map

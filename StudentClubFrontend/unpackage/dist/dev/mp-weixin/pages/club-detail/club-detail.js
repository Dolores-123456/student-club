"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const _sfc_main = {
  data() {
    return {
      clubId: null,
      clubInfo: {},
      memberList: [],
      memberCount: 0,
      applicationList: [],
      activityList: [],
      activeTab: "members",
      loading: false,
      isMember: false,
      isPresident: false,
      isAdmin: false,
      applyReason: ""
    };
  },
  onLoad(options) {
    this.clubId = options.id;
    this.checkAdmin();
    this.loadClubDetail();
    this.loadMembers().then(() => {
      this.loadActivities();
    });
    this.loadApplications();
  },
  onShow() {
    this.loadClubDetail();
    this.loadMembers().then(() => {
      this.loadActivities();
    });
    this.loadApplications();
  },
  methods: {
    async loadClubDetail() {
      try {
        const res = await api_index.getClubDetail(this.clubId);
        common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:198", "社团详情响应:", res);
        if (res.success === true) {
          this.clubInfo = res.data;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-detail/club-detail.vue:204", "加载社团详情失败", error);
      }
    },
    async loadMembers() {
      try {
        const res = await api_index.getClubMembers(this.clubId, {
          page: 0,
          size: 100
        });
        common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:214", "社团成员响应:", res);
        if (res.success === true) {
          this.memberList = res.data.content || [];
          this.memberCount = res.data.total_elements || 0;
          this.checkMembership();
        }
        return res;
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-detail/club-detail.vue:223", "加载成员列表失败", error);
        throw error;
      }
    },
    async loadApplications() {
      try {
        const res = await api_index.getClubApplications(this.clubId, {
          page: 0,
          size: 100
        });
        common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:234", "社团申请响应:", res);
        if (res.success === true) {
          this.applicationList = res.data.content || [];
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-detail/club-detail.vue:240", "加载申请列表失败", error);
      }
    },
    async loadActivities() {
      try {
        const params = {
          club_id: this.clubId,
          page: 0,
          size: 100
        };
        if (!this.isPresident && !this.isAdmin) {
          params.audit_status = "NOT_REQUIRED,PASSED";
        }
        const res = await api_index.getActivityList(params);
        common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:257", "社团活动响应:", res);
        if (res.success === true) {
          this.activityList = res.data.content || [];
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-detail/club-detail.vue:263", "加载活动列表失败", error);
      }
    },
    checkMembership() {
      const userInfo = common_vendor.index.getStorageSync("userInfo");
      if (userInfo && this.memberList) {
        const member = this.memberList.find((m) => m.user_id === userInfo.id);
        if (member) {
          this.isMember = true;
        } else {
          this.isMember = false;
        }
      }
      if (userInfo && this.clubInfo.president_id) {
        this.isPresident = userInfo.id === this.clubInfo.president_id;
      }
    },
    checkAdmin() {
      const userInfo = common_vendor.index.getStorageSync("userInfo");
      common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:285", "checkAdmin - userInfo:", userInfo);
      common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:286", "checkAdmin - userInfo.role:", userInfo == null ? void 0 : userInfo.role);
      if (userInfo && userInfo.role) {
        this.isAdmin = userInfo.role === "ADMIN";
        common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:290", "checkAdmin - isAdmin:", this.isAdmin);
      }
    },
    switchTab(tab) {
      this.activeTab = tab;
    },
    showApplyModal() {
      this.applyReason = "";
      this.$refs.applyPopup.open();
    },
    closeApplyModal() {
      this.$refs.applyPopup.close();
    },
    async applyClub() {
      var _a;
      if (!this.applyReason || this.applyReason.trim() === "") {
        common_vendor.index.showToast({
          title: "请输入申请理由",
          icon: "none"
        });
        return;
      }
      try {
        const res = await api_index.applyClub(this.clubId, {
          user_id: common_vendor.index.getStorageSync("userInfo").id,
          description: this.applyReason
        });
        common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:321", "申请加入响应:", res);
        if (res.success === true) {
          common_vendor.index.showToast({
            title: "申请已提交",
            icon: "success"
          });
          this.applyReason = "";
          this.closeApplyModal();
          this.loadApplications();
        } else {
          common_vendor.index.showToast({
            title: res.message || "申请失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-detail/club-detail.vue:338", "申请失败", error);
        const errorMessage = (error == null ? void 0 : error.message) || ((_a = error == null ? void 0 : error.data) == null ? void 0 : _a.message) || "申请失败，请重试";
        common_vendor.index.showToast({
          title: errorMessage,
          icon: "none"
        });
      }
    },
    async approveApplication(applicationId) {
      try {
        const res = await api_index.approveClubApplication(applicationId);
        common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:350", "同意申请响应:", res);
        if (res.success === true) {
          common_vendor.index.showToast({
            title: "已同意申请",
            icon: "success"
          });
          this.loadApplications();
          this.loadMembers();
        } else {
          common_vendor.index.showToast({
            title: res.message || "操作失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-detail/club-detail.vue:366", "同意申请失败", error);
        common_vendor.index.showToast({
          title: "操作失败，请重试",
          icon: "none"
        });
      }
    },
    async rejectApplication(applicationId) {
      try {
        const res = await api_index.rejectClubApplication(applicationId);
        common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:377", "拒绝申请响应:", res);
        if (res.success === true) {
          common_vendor.index.showToast({
            title: "已拒绝申请",
            icon: "success"
          });
          this.loadApplications();
        } else {
          common_vendor.index.showToast({
            title: res.message || "操作失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-detail/club-detail.vue:392", "拒绝申请失败", error);
        common_vendor.index.showToast({
          title: "操作失败，请重试",
          icon: "none"
        });
      }
    },
    async removeMember(userId) {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要移除该成员吗？",
        success: async (res) => {
          if (res.confirm) {
            try {
              const res2 = await api_index.removeClubMember(this.clubId, userId);
              common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:408", "移除成员响应:", res2);
              if (res2.success === true) {
                common_vendor.index.showToast({
                  title: "已移除成员",
                  icon: "success"
                });
                this.loadMembers();
              } else {
                common_vendor.index.showToast({
                  title: res2.message || "操作失败",
                  icon: "none"
                });
              }
            } catch (error) {
              common_vendor.index.__f__("error", "at pages/club-detail/club-detail.vue:423", "移除成员失败", error);
              common_vendor.index.showToast({
                title: "操作失败，请重试",
                icon: "none"
              });
            }
          }
        }
      });
    },
    publishActivity() {
      common_vendor.index.switchTab({
        url: "/pages/activities/activities"
      });
    },
    editClub() {
      common_vendor.index.navigateTo({
        url: `/pages/club-edit/club-edit?id=${this.clubId}`
      });
    },
    dissolveClub() {
      common_vendor.index.showModal({
        title: "警告",
        content: "确定要解散社团吗？此操作不可恢复！",
        success: async (res) => {
          if (res.confirm) {
            try {
              const res2 = await api_index.dissolveClub(this.clubId);
              common_vendor.index.__f__("log", "at pages/club-detail/club-detail.vue:454", "解散社团响应:", res2);
              if (res2.success === true) {
                common_vendor.index.showToast({
                  title: "社团已解散",
                  icon: "success"
                });
                setTimeout(() => {
                  common_vendor.index.switchTab({
                    url: "/pages/clubs/clubs"
                  });
                }, 1500);
              } else {
                common_vendor.index.showToast({
                  title: res2.message || "操作失败",
                  icon: "none"
                });
              }
            } catch (error) {
              common_vendor.index.__f__("error", "at pages/club-detail/club-detail.vue:473", "解散社团失败", error);
              common_vendor.index.showToast({
                title: "操作失败，请重试",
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
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    },
    getStatusText(status) {
      const clubStatusMap = {
        "ACTIVE": "活跃",
        "DISBANDED": "已解散",
        "INACTIVE": "未激活"
      };
      const applicationStatusMap = {
        "PENDING": "待审核",
        "APPROVED": "已同意",
        "REJECTED": "已拒绝"
      };
      return clubStatusMap[status] || applicationStatusMap[status] || status;
    },
    getStatusClass(status) {
      const clubClassMap = {
        "ACTIVE": "active",
        "DISBANDED": "disbanded",
        "INACTIVE": "inactive"
      };
      const applicationClassMap = {
        "PENDING": "pending",
        "APPROVED": "approved",
        "REJECTED": "rejected"
      };
      return clubClassMap[status] || applicationClassMap[status] || "";
    },
    goToActivityDetail(activityId) {
      common_vendor.index.navigateTo({
        url: `/pages/activity-detail/activity-detail?id=${activityId}`
      });
    },
    formatTimestamp(timestamp) {
      if (!timestamp)
        return "";
      const date = new Date(timestamp);
      return `${date.getMonth() + 1}月${date.getDate()}日 ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    },
    getActivityStatusText(status) {
      const statusMap = {
        "ACTIVE": "活跃",
        "ENDED": "已结束"
      };
      return statusMap[status] || status;
    },
    getActivityStatusClass(status) {
      const classMap = {
        "ACTIVE": "active",
        "ENDED": "ended"
      };
      return classMap[status] || "";
    },
    getAuditStatusText(status) {
      const statusMap = {
        "NOT_REQUIRED": "无需审核",
        "REQUIRED": "需要审核",
        "PASSED": "已通过",
        "REJECTED": "已拒绝"
      };
      return statusMap[status] || status;
    },
    getAuditStatusClass(status) {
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
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  (_easycom_uni_icons2 + _easycom_uni_easyinput2 + _easycom_uni_popup2)();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_popup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
if (!Math) {
  (_easycom_uni_icons + _easycom_uni_easyinput + _easycom_uni_popup)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.clubInfo.name),
    b: common_vendor.t($data.clubInfo.description),
    c: common_vendor.p({
      type: "person",
      size: "14",
      color: "rgba(255,255,255,0.8)"
    }),
    d: common_vendor.t($data.clubInfo.president_name || "未设置"),
    e: common_vendor.p({
      type: "calendar",
      size: "14",
      color: "rgba(255,255,255,0.8)"
    }),
    f: common_vendor.t($options.formatDate($data.clubInfo.create_time)),
    g: common_vendor.p({
      type: "personadd",
      size: "14",
      color: "rgba(255,255,255,0.8)"
    }),
    h: common_vendor.t($data.memberCount),
    i: common_vendor.t($options.getStatusText($data.clubInfo.status)),
    j: common_vendor.n($options.getStatusClass($data.clubInfo.status)),
    k: $data.activeTab === "members" ? 1 : "",
    l: common_vendor.o(($event) => $options.switchTab("members")),
    m: $data.activeTab === "activities" ? 1 : "",
    n: common_vendor.o(($event) => $options.switchTab("activities")),
    o: $data.activeTab === "applications" ? 1 : "",
    p: common_vendor.o(($event) => $options.switchTab("applications")),
    q: $data.activeTab === "members"
  }, $data.activeTab === "members" ? common_vendor.e({
    r: common_vendor.f($data.memberList, (member, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(member.username.charAt(0)),
        b: common_vendor.t(member.username),
        c: common_vendor.t($options.formatDate(member.join_time)),
        d: $data.isPresident && member.user_id !== $data.clubInfo.president_id
      }, $data.isPresident && member.user_id !== $data.clubInfo.president_id ? {
        e: common_vendor.o(($event) => $options.removeMember(member.user_id), member.id)
      } : {}, {
        f: member.id
      });
    }),
    s: $data.memberList.length === 0 && !$data.loading
  }, $data.memberList.length === 0 && !$data.loading ? {} : {}) : {}, {
    t: $data.activeTab === "activities"
  }, $data.activeTab === "activities" ? common_vendor.e({
    v: common_vendor.f($data.activityList, (activity, k0, i0) => {
      return {
        a: common_vendor.t(activity.title),
        b: common_vendor.t(activity.content),
        c: "45a088e7-3-" + i0,
        d: common_vendor.t($options.formatTimestamp(activity.start_time)),
        e: "45a088e7-4-" + i0,
        f: common_vendor.t(activity.location),
        g: common_vendor.t($options.getActivityStatusText(activity.status)),
        h: common_vendor.n($options.getActivityStatusClass(activity.status)),
        i: common_vendor.t($options.getAuditStatusText(activity.audit_status)),
        j: common_vendor.n($options.getAuditStatusClass(activity.audit_status)),
        k: activity.id,
        l: common_vendor.o(($event) => $options.goToActivityDetail(activity.id), activity.id)
      };
    }),
    w: common_vendor.p({
      type: "calendar",
      size: "14",
      color: "#999"
    }),
    x: common_vendor.p({
      type: "location",
      size: "14",
      color: "#999"
    }),
    y: $data.activityList.length === 0 && !$data.loading
  }, $data.activityList.length === 0 && !$data.loading ? {} : {}) : {}, {
    z: $data.activeTab === "applications"
  }, $data.activeTab === "applications" ? common_vendor.e({
    A: common_vendor.f($data.applicationList, (app, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(app.applicant_name.charAt(0)),
        b: common_vendor.t(app.applicant_name),
        c: common_vendor.t(app.description),
        d: common_vendor.t($options.formatDate(app.create_time)),
        e: common_vendor.t($options.getStatusText(app.status)),
        f: common_vendor.n($options.getStatusClass(app.status)),
        g: $data.isPresident && app.status === "PENDING"
      }, $data.isPresident && app.status === "PENDING" ? {
        h: common_vendor.o(($event) => $options.approveApplication(app.id), app.id),
        i: common_vendor.o(($event) => $options.rejectApplication(app.id), app.id)
      } : {}, {
        j: app.id
      });
    }),
    B: $data.applicationList.length === 0 && !$data.loading
  }, $data.applicationList.length === 0 && !$data.loading ? {} : {}) : {}, {
    C: !$data.isMember && !$data.isPresident && !$data.isAdmin
  }, !$data.isMember && !$data.isPresident && !$data.isAdmin ? {
    D: common_vendor.o((...args) => $options.showApplyModal && $options.showApplyModal(...args))
  } : {}, {
    E: $data.isPresident || $data.isAdmin
  }, $data.isPresident || $data.isAdmin ? {
    F: common_vendor.o((...args) => $options.editClub && $options.editClub(...args))
  } : {}, {
    G: $data.isAdmin
  }, $data.isAdmin ? {
    H: common_vendor.o((...args) => $options.dissolveClub && $options.dissolveClub(...args))
  } : {}, {
    I: $data.isPresident
  }, $data.isPresident ? {
    J: common_vendor.o((...args) => $options.publishActivity && $options.publishActivity(...args))
  } : {}, {
    K: common_vendor.o(($event) => $data.applyReason = $event),
    L: common_vendor.p({
      placeholder: "请输入申请理由",
      type: "textarea",
      maxlength: 200,
      clearable: true,
      modelValue: $data.applyReason
    }),
    M: common_vendor.o((...args) => $options.closeApplyModal && $options.closeApplyModal(...args)),
    N: common_vendor.o((...args) => $options.applyClub && $options.applyClub(...args)),
    O: common_vendor.sr("applyPopup", "45a088e7-5"),
    P: common_vendor.p({
      type: "dialog"
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-45a088e7"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/club-detail/club-detail.js.map

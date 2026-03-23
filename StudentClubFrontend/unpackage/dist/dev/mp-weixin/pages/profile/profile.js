"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      userInfo: {},
      isLogin: false
    };
  },
  computed: {
    isAdmin() {
      return this.userInfo && (this.userInfo.role === "ADMIN" || this.userInfo.role === "ROLE_ADMIN");
    }
  },
  onShow() {
    this.checkLoginStatus();
  },
  methods: {
    checkLoginStatus() {
      const token = common_vendor.index.getStorageSync("token");
      const userInfo = common_vendor.index.getStorageSync("userInfo");
      common_vendor.index.__f__("log", "at pages/profile/profile.vue:98", "检查登录状态:", {
        hasToken: !!token,
        hasUserInfo: !!userInfo,
        userInfo
      });
      if (token && userInfo && userInfo.id) {
        this.isLogin = true;
        this.userInfo = userInfo;
      } else {
        this.isLogin = false;
        this.userInfo = {};
      }
    },
    async refreshUserInfo() {
      try {
        const userInfo = common_vendor.index.getStorageSync("userInfo");
        const res = await api_index.getUserInfo(userInfo.id);
        if (res.code === 200) {
          this.userInfo = res.data;
          common_vendor.index.setStorageSync("userInfo", res.data);
          common_vendor.index.showToast({
            title: "刷新成功",
            icon: "success"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/profile/profile.vue:126", "获取用户信息失败", error);
      }
    },
    goToLogin() {
      common_vendor.index.navigateTo({
        url: "/pages/login/login"
      });
    },
    goToRegister() {
      common_vendor.index.navigateTo({
        url: "/pages/register/register"
      });
    },
    goToClubStatistics() {
      common_vendor.index.navigateTo({
        url: "/pages/club-statistics/club-statistics"
      });
    },
    goToActivityStatistics() {
      common_vendor.index.navigateTo({
        url: "/pages/activity-statistics/activity-statistics"
      });
    },
    goToMyActivities() {
      common_vendor.index.navigateTo({
        url: "/pages/profile/my-activities"
      });
    },
    goToMyClubs() {
      common_vendor.index.navigateTo({
        url: "/pages/profile/my-clubs"
      });
    },
    logout() {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要退出登录吗？",
        success: (res) => {
          if (res.confirm) {
            common_vendor.index.removeStorageSync("token");
            common_vendor.index.removeStorageSync("userInfo");
            this.isLogin = false;
            this.userInfo = {};
            common_vendor.index.showToast({
              title: "已退出登录",
              icon: "success"
            });
            setTimeout(() => {
              common_vendor.index.reLaunch({
                url: "/pages/login/login"
              });
            }, 1500);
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
    a: common_assets._imports_0,
    b: common_vendor.t($data.userInfo.nickname ? $data.userInfo.nickname.charAt(0) : "U"),
    c: common_vendor.t($data.userInfo.username || "未登录"),
    d: common_vendor.t($data.userInfo.role || ""),
    e: !$data.isLogin
  }, !$data.isLogin ? {
    f: common_vendor.p({
      type: "person",
      size: "24",
      color: "#ffb347"
    }),
    g: common_vendor.o((...args) => $options.goToLogin && $options.goToLogin(...args))
  } : {}, {
    h: !$data.isLogin
  }, !$data.isLogin ? {
    i: common_vendor.p({
      type: "compose",
      size: "24",
      color: "#ffb347"
    }),
    j: common_vendor.o((...args) => $options.goToRegister && $options.goToRegister(...args))
  } : {}, {
    k: $data.isLogin && $options.isAdmin
  }, $data.isLogin && $options.isAdmin ? {
    l: common_vendor.p({
      type: "bars",
      size: "24",
      color: "#ffb347"
    }),
    m: common_vendor.o((...args) => $options.goToClubStatistics && $options.goToClubStatistics(...args))
  } : {}, {
    n: $data.isLogin && $options.isAdmin
  }, $data.isLogin && $options.isAdmin ? {
    o: common_vendor.p({
      type: "flag",
      size: "24",
      color: "#ffb347"
    }),
    p: common_vendor.o((...args) => $options.goToActivityStatistics && $options.goToActivityStatistics(...args))
  } : {}, {
    q: $data.isLogin && !$options.isAdmin
  }, $data.isLogin && !$options.isAdmin ? {
    r: common_vendor.p({
      type: "calendar",
      size: "24",
      color: "#ffb347"
    }),
    s: common_vendor.o((...args) => $options.goToMyActivities && $options.goToMyActivities(...args))
  } : {}, {
    t: $data.isLogin && !$options.isAdmin
  }, $data.isLogin && !$options.isAdmin ? {
    v: common_vendor.p({
      type: "home",
      size: "24",
      color: "#ffb347"
    }),
    w: common_vendor.o((...args) => $options.goToMyClubs && $options.goToMyClubs(...args))
  } : {}, {
    x: $data.isLogin
  }, $data.isLogin ? {
    y: common_vendor.p({
      type: "refresh",
      size: "24",
      color: "#ffb347"
    }),
    z: common_vendor.o((...args) => $options.refreshUserInfo && $options.refreshUserInfo(...args))
  } : {}, {
    A: $data.isLogin
  }, $data.isLogin ? {
    B: common_vendor.p({
      type: "close",
      size: "24",
      color: "#ff6b6b"
    }),
    C: common_vendor.o((...args) => $options.logout && $options.logout(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-dd383ca2"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/profile.js.map

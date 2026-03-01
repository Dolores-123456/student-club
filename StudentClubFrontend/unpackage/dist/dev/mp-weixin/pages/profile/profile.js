"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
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
      common_vendor.index.__f__("log", "at pages/profile/profile.vue:82", "检查登录状态:", {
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
        common_vendor.index.__f__("error", "at pages/profile/profile.vue:110", "获取用户信息失败", error);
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
    a: common_vendor.t($data.userInfo.nickname ? $data.userInfo.nickname.charAt(0) : "U"),
    b: common_vendor.t($data.userInfo.username || "未登录"),
    c: common_vendor.t($data.userInfo.role || ""),
    d: !$data.isLogin
  }, !$data.isLogin ? {
    e: common_vendor.p({
      type: "person",
      size: "20",
      color: "#666"
    }),
    f: common_vendor.o((...args) => $options.goToLogin && $options.goToLogin(...args))
  } : {}, {
    g: !$data.isLogin
  }, !$data.isLogin ? {
    h: common_vendor.p({
      type: "compose",
      size: "20",
      color: "#666"
    }),
    i: common_vendor.o((...args) => $options.goToRegister && $options.goToRegister(...args))
  } : {}, {
    j: $data.isLogin && $options.isAdmin
  }, $data.isLogin && $options.isAdmin ? {
    k: common_vendor.p({
      type: "bars",
      size: "20",
      color: "#666"
    }),
    l: common_vendor.o((...args) => $options.goToClubStatistics && $options.goToClubStatistics(...args))
  } : {}, {
    m: $data.isLogin && $options.isAdmin
  }, $data.isLogin && $options.isAdmin ? {
    n: common_vendor.p({
      type: "flag",
      size: "20",
      color: "#666"
    }),
    o: common_vendor.o((...args) => $options.goToActivityStatistics && $options.goToActivityStatistics(...args))
  } : {}, {
    p: $data.isLogin
  }, $data.isLogin ? {
    q: common_vendor.p({
      type: "refresh",
      size: "20",
      color: "#666"
    }),
    r: common_vendor.o((...args) => $options.refreshUserInfo && $options.refreshUserInfo(...args))
  } : {}, {
    s: $data.isLogin
  }, $data.isLogin ? {
    t: common_vendor.o((...args) => $options.logout && $options.logout(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-dd383ca2"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/profile.js.map

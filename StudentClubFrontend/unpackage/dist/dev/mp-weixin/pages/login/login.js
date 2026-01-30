"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const _sfc_main = {
  data() {
    return {
      formData: {
        username: "",
        password: ""
      },
      loading: false
    };
  },
  methods: {
    async handleLogin() {
      if (!this.formData.username || !this.formData.password) {
        common_vendor.index.showToast({
          title: "请输入用户名和密码",
          icon: "none"
        });
        return;
      }
      this.loading = true;
      try {
        const res = await api_index.login({
          username: this.formData.username,
          password: this.formData.password
        });
        common_vendor.index.__f__("log", "at pages/login/login.vue:67", "登录响应:", res);
        if (res.success) {
          common_vendor.index.__f__("log", "at pages/login/login.vue:70", "保存 token:", res.data.token);
          common_vendor.index.setStorageSync("token", res.data.token);
          try {
            const userInfoRes = await api_index.getUserInfo(res.data.user_id);
            common_vendor.index.__f__("log", "at pages/login/login.vue:76", "获取用户信息响应:", userInfoRes);
            if (userInfoRes.success) {
              common_vendor.index.__f__("log", "at pages/login/login.vue:79", "保存 userInfo:", userInfoRes.data);
              common_vendor.index.setStorageSync("userInfo", userInfoRes.data);
              common_vendor.index.showToast({
                title: "登录成功",
                icon: "success"
              });
              setTimeout(() => {
                common_vendor.index.switchTab({
                  url: "/pages/clubs/clubs"
                });
              }, 1500);
            } else {
              common_vendor.index.showToast({
                title: "获取用户信息失败",
                icon: "none"
              });
            }
          } catch (error) {
            common_vendor.index.__f__("error", "at pages/login/login.vue:99", "获取用户信息失败", error);
            common_vendor.index.showToast({
              title: "获取用户信息失败",
              icon: "none"
            });
          }
        } else {
          common_vendor.index.showToast({
            title: res.message || "登录失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/login/login.vue:112", "登录失败", error);
        common_vendor.index.showToast({
          title: "登录失败，请重试",
          icon: "none"
        });
      } finally {
        this.loading = false;
      }
    },
    goToRegister() {
      common_vendor.index.navigateTo({
        url: "/pages/register/register"
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  _easycom_uni_easyinput2();
}
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
if (!Math) {
  _easycom_uni_easyinput();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(($event) => $data.formData.username = $event),
    b: common_vendor.p({
      placeholder: "请输入用户名",
      clearable: true,
      modelValue: $data.formData.username
    }),
    c: common_vendor.o(($event) => $data.formData.password = $event),
    d: common_vendor.p({
      placeholder: "请输入密码",
      type: "password",
      clearable: true,
      passwordIcon: true,
      modelValue: $data.formData.password
    }),
    e: common_vendor.o((...args) => $options.handleLogin && $options.handleLogin(...args)),
    f: $data.loading,
    g: common_vendor.o((...args) => $options.goToRegister && $options.goToRegister(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e4e4508d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/login.js.map

"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      formData: {
        username: "",
        password: "",
        confirmPassword: "",
        role: "STUDENT"
      },
      loading: false
    };
  },
  methods: {
    async handleRegister() {
      if (!this.formData.username || !this.formData.password || !this.formData.confirmPassword) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      if (this.formData.password !== this.formData.confirmPassword) {
        common_vendor.index.showToast({
          title: "两次密码不一致",
          icon: "none"
        });
        return;
      }
      if (this.formData.password.length < 6) {
        common_vendor.index.showToast({
          title: "密码长度不能少于6位",
          icon: "none"
        });
        return;
      }
      this.loading = true;
      try {
        const res = await api_index.register({
          username: this.formData.username,
          password: this.formData.password,
          role: this.formData.role
        });
        if (res.success === true || res.success === "true") {
          common_vendor.index.showToast({
            title: "注册成功，正在登录...",
            icon: "success"
          });
          try {
            const loginRes = await api_index.login({
              username: this.formData.username,
              password: this.formData.password
            });
            common_vendor.index.__f__("log", "at pages/register/register.vue:124", "自动登录响应:", loginRes);
            if (loginRes.success === true) {
              common_vendor.index.setStorageSync("token", loginRes.data.token);
              try {
                const userInfoRes = await api_index.getUserInfo(loginRes.data.user_id);
                common_vendor.index.__f__("log", "at pages/register/register.vue:131", "获取用户信息响应:", userInfoRes);
                if (userInfoRes.success === true) {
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
                  setTimeout(() => {
                    common_vendor.index.navigateBack();
                  }, 1500);
                }
              } catch (error) {
                common_vendor.index.__f__("error", "at pages/register/register.vue:156", "获取用户信息失败", error);
                common_vendor.index.showToast({
                  title: "获取用户信息失败",
                  icon: "none"
                });
                setTimeout(() => {
                  common_vendor.index.navigateBack();
                }, 1500);
              }
            } else {
              common_vendor.index.showToast({
                title: "自动登录失败",
                icon: "none"
              });
              setTimeout(() => {
                common_vendor.index.navigateBack();
              }, 1500);
            }
          } catch (error) {
            common_vendor.index.__f__("error", "at pages/register/register.vue:175", "自动登录失败", error);
            common_vendor.index.showToast({
              title: "注册成功，请登录",
              icon: "success"
            });
            setTimeout(() => {
              common_vendor.index.navigateBack();
            }, 1500);
          }
        } else {
          common_vendor.index.showToast({
            title: res.message || "注册失败",
            icon: "none",
            duration: 2e3
          });
        }
      } catch (error) {
        let errorMessage = "注册失败，请重试";
        if (error.data && error.data.message) {
          errorMessage = error.data.message;
        } else if (error.statusCode) {
          errorMessage = `网络请求失败: ${error.statusCode}`;
        } else if (error.message) {
          errorMessage = error.message;
        }
        common_vendor.index.showToast({
          title: errorMessage,
          icon: "none",
          duration: 2e3
        });
      } finally {
        this.loading = false;
      }
    },
    goToLogin() {
      common_vendor.index.navigateTo({
        url: "/pages/login/login"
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
    a: common_assets._imports_0,
    b: common_vendor.o(($event) => $data.formData.username = $event),
    c: common_vendor.p({
      placeholder: "请输入用户名",
      clearable: true,
      modelValue: $data.formData.username
    }),
    d: common_vendor.o(($event) => $data.formData.password = $event),
    e: common_vendor.p({
      placeholder: "请输入密码",
      type: "password",
      clearable: true,
      passwordIcon: true,
      modelValue: $data.formData.password
    }),
    f: common_vendor.o(($event) => $data.formData.confirmPassword = $event),
    g: common_vendor.p({
      placeholder: "请确认密码",
      type: "password",
      clearable: true,
      passwordIcon: true,
      modelValue: $data.formData.confirmPassword
    }),
    h: $data.formData.role === "STUDENT" ? 1 : "",
    i: common_vendor.o(($event) => $data.formData.role = "STUDENT"),
    j: common_vendor.o((...args) => $options.handleRegister && $options.handleRegister(...args)),
    k: $data.loading,
    l: common_vendor.o((...args) => $options.goToLogin && $options.goToLogin(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-bac4a35d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/register/register.js.map

"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const _sfc_main = {
  data() {
    return {
      formData: {
        username: "",
        password: "",
        confirmPassword: "",
        nickname: ""
      },
      loading: false
    };
  },
  methods: {
    async handleRegister() {
      if (!this.formData.username || !this.formData.password || !this.formData.nickname) {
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
          nickname: this.formData.nickname,
          role: "STUDENT"
        });
        common_vendor.index.__f__("log", "at pages/register/register.vue:106", "注册响应:", res);
        if (res.success) {
          common_vendor.index.showToast({
            title: "注册成功，正在登录...",
            icon: "success"
          });
          try {
            const loginRes = await api_index.login({
              username: this.formData.username,
              password: this.formData.password
            });
            common_vendor.index.__f__("log", "at pages/register/register.vue:120", "自动登录响应:", loginRes);
            if (loginRes.success) {
              common_vendor.index.setStorageSync("token", loginRes.data.token);
              try {
                const userInfoRes = await api_index.getUserInfo(loginRes.data.user_id);
                common_vendor.index.__f__("log", "at pages/register/register.vue:127", "获取用户信息响应:", userInfoRes);
                if (userInfoRes.success) {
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
                common_vendor.index.__f__("error", "at pages/register/register.vue:152", "获取用户信息失败", error);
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
            common_vendor.index.__f__("error", "at pages/register/register.vue:171", "自动登录失败", error);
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
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/register/register.vue:187", "注册失败", error);
        common_vendor.index.showToast({
          title: "注册失败，请重试",
          icon: "none"
        });
      } finally {
        this.loading = false;
      }
    },
    goToLogin() {
      common_vendor.index.navigateBack();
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
    e: common_vendor.o(($event) => $data.formData.confirmPassword = $event),
    f: common_vendor.p({
      placeholder: "请确认密码",
      type: "password",
      clearable: true,
      passwordIcon: true,
      modelValue: $data.formData.confirmPassword
    }),
    g: common_vendor.o(($event) => $data.formData.nickname = $event),
    h: common_vendor.p({
      placeholder: "请输入昵称",
      clearable: true,
      modelValue: $data.formData.nickname
    }),
    i: common_vendor.o((...args) => $options.handleRegister && $options.handleRegister(...args)),
    j: $data.loading,
    k: common_vendor.o((...args) => $options.goToLogin && $options.goToLogin(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-bac4a35d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/register/register.js.map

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
      loading: false,
      showResetModal: false,
      resetForm: {
        username: "",
        userId: "",
        newPassword: "",
        confirmPassword: ""
      },
      resetLoading: false
    };
  },
  watch: {
    showResetModal(val) {
      if (val) {
        this.$refs.resetPopup.open();
      } else {
        this.$refs.resetPopup.close();
      }
    }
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
        common_vendor.index.__f__("log", "at pages/login/login.vue:137", "登录响应:", res);
        if (res.success) {
          common_vendor.index.__f__("log", "at pages/login/login.vue:140", "保存 token:", res.data.token);
          common_vendor.index.setStorageSync("token", res.data.token);
          try {
            const userInfoRes = await api_index.getUserInfo(res.data.user_id);
            common_vendor.index.__f__("log", "at pages/login/login.vue:146", "获取用户信息响应:", userInfoRes);
            if (userInfoRes.success) {
              common_vendor.index.__f__("log", "at pages/login/login.vue:149", "保存 userInfo:", userInfoRes.data);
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
            common_vendor.index.__f__("error", "at pages/login/login.vue:169", "获取用户信息失败", error);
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
        common_vendor.index.__f__("error", "at pages/login/login.vue:182", "登录失败", error);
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
    },
    closeResetModal() {
      this.showResetModal = false;
      this.resetForm = {
        username: "",
        userId: "",
        newPassword: "",
        confirmPassword: ""
      };
    },
    async handleResetPassword() {
      if (!this.resetForm.username) {
        common_vendor.index.showToast({
          title: "请输入用户名",
          icon: "none"
        });
        return;
      }
      if (!this.resetForm.userId) {
        common_vendor.index.showToast({
          title: "请输入用户ID",
          icon: "none"
        });
        return;
      }
      if (!this.resetForm.newPassword) {
        common_vendor.index.showToast({
          title: "请输入新密码",
          icon: "none"
        });
        return;
      }
      if (!this.resetForm.confirmPassword) {
        common_vendor.index.showToast({
          title: "请再次输入新密码",
          icon: "none"
        });
        return;
      }
      if (this.resetForm.newPassword !== this.resetForm.confirmPassword) {
        common_vendor.index.showToast({
          title: "两次输入的密码不一致",
          icon: "none"
        });
        return;
      }
      this.resetLoading = true;
      try {
        const res = await api_index.resetPassword({
          username: this.resetForm.username,
          user_id: Number(this.resetForm.userId),
          new_password: this.resetForm.newPassword
        });
        if (res.success) {
          common_vendor.index.showToast({
            title: "密码重置成功",
            icon: "success"
          });
          this.closeResetModal();
        } else {
          common_vendor.index.showToast({
            title: res.message || "密码重置失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/login/login.vue:270", "密码重置失败", error);
        common_vendor.index.showToast({
          title: "密码重置失败，请重试",
          icon: "none"
        });
      } finally {
        this.resetLoading = false;
      }
    }
  }
};
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  (_easycom_uni_easyinput2 + _easycom_uni_popup2)();
}
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_popup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_popup)();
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
    g: common_vendor.o((...args) => $options.goToRegister && $options.goToRegister(...args)),
    h: common_vendor.o(($event) => $data.showResetModal = true),
    i: common_vendor.o(($event) => $data.resetForm.username = $event),
    j: common_vendor.p({
      placeholder: "请输入用户名",
      clearable: true,
      modelValue: $data.resetForm.username
    }),
    k: common_vendor.o(($event) => $data.resetForm.userId = $event),
    l: common_vendor.p({
      placeholder: "请输入用户ID",
      type: "number",
      clearable: true,
      modelValue: $data.resetForm.userId
    }),
    m: common_vendor.o(($event) => $data.resetForm.newPassword = $event),
    n: common_vendor.p({
      placeholder: "请输入新密码",
      type: "password",
      clearable: true,
      passwordIcon: true,
      modelValue: $data.resetForm.newPassword
    }),
    o: common_vendor.o(($event) => $data.resetForm.confirmPassword = $event),
    p: common_vendor.p({
      placeholder: "请再次输入新密码",
      type: "password",
      clearable: true,
      passwordIcon: true,
      modelValue: $data.resetForm.confirmPassword
    }),
    q: common_vendor.o((...args) => $options.closeResetModal && $options.closeResetModal(...args)),
    r: common_vendor.o((...args) => $options.handleResetPassword && $options.handleResetPassword(...args)),
    s: $data.resetLoading,
    t: common_vendor.sr("resetPopup", "e4e4508d-2"),
    v: common_vendor.p({
      type: "center",
      ["mask-click"]: false
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e4e4508d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/login.js.map

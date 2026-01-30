"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const _sfc_main = {
  data() {
    return {
      activityId: null,
      formData: {
        title: "",
        content: "",
        start_time: "",
        location: "",
        audit_status: "NOT_REQUIRED"
      },
      auditStatusOptions: [
        { value: "NOT_REQUIRED", text: "无需审核" },
        { value: "REQUIRED", text: "需要审核" },
        { value: "PASSED", text: "已通过" },
        { value: "REJECTED", text: "已拒绝" }
      ],
      loading: false
    };
  },
  onLoad(options) {
    this.activityId = options.id;
    this.loadActivityDetail();
  },
  methods: {
    async loadActivityDetail() {
      try {
        const res = await api_index.getActivityDetail(this.activityId);
        if (res.success === true) {
          this.formData.title = res.data.title;
          this.formData.content = res.data.content;
          this.formData.start_time = res.data.start_time;
          this.formData.location = res.data.location;
          this.formData.audit_status = res.data.audit_status;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-edit/activity-edit.vue:97", "加载活动详情失败", error);
      }
    },
    async handleSubmit() {
      var _a;
      if (!this.formData.title) {
        common_vendor.index.showToast({
          title: "请输入活动标题",
          icon: "none"
        });
        return;
      }
      if (!this.formData.content) {
        common_vendor.index.showToast({
          title: "请输入活动内容",
          icon: "none"
        });
        return;
      }
      if (!this.formData.start_time) {
        common_vendor.index.showToast({
          title: "请选择开始时间",
          icon: "none"
        });
        return;
      }
      if (!this.formData.location) {
        common_vendor.index.showToast({
          title: "请输入活动地点",
          icon: "none"
        });
        return;
      }
      if (!this.formData.audit_status) {
        common_vendor.index.showToast({
          title: "请选择审核状态",
          icon: "none"
        });
        return;
      }
      this.loading = true;
      try {
        const submitData = {
          title: this.formData.title,
          content: this.formData.content,
          start_time: new Date(this.formData.start_time).getTime(),
          location: this.formData.location,
          audit_status: this.formData.audit_status
        };
        const res = await api_index.updateActivity(this.activityId, submitData);
        if (res.success === true) {
          common_vendor.index.showToast({
            title: "修改成功",
            icon: "success"
          });
          setTimeout(() => {
            common_vendor.index.redirectTo({
              url: `/pages/activity-detail/activity-detail?id=${this.activityId}`
            });
          }, 1500);
        } else {
          common_vendor.index.showToast({
            title: res.message || "修改失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-edit/activity-edit.vue:171", "修改活动失败", error);
        const errorMessage = (error == null ? void 0 : error.message) || ((_a = error == null ? void 0 : error.data) == null ? void 0 : _a.message) || "修改失败，请重试";
        common_vendor.index.showToast({
          title: errorMessage,
          icon: "none"
        });
      } finally {
        this.loading = false;
      }
    }
  }
};
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_datetime_picker2 = common_vendor.resolveComponent("uni-datetime-picker");
  (_easycom_uni_easyinput2 + _easycom_uni_datetime_picker2)();
}
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_datetime_picker = () => "../../uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_datetime_picker)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(($event) => $data.formData.title = $event),
    b: common_vendor.p({
      placeholder: "请输入活动标题",
      clearable: true,
      modelValue: $data.formData.title
    }),
    c: common_vendor.o(($event) => $data.formData.content = $event),
    d: common_vendor.p({
      placeholder: "请输入活动内容",
      type: "textarea",
      maxlength: 500,
      clearable: true,
      modelValue: $data.formData.content
    }),
    e: common_vendor.o(($event) => $data.formData.start_time = $event),
    f: common_vendor.p({
      type: "datetime",
      placeholder: "请选择开始时间",
      modelValue: $data.formData.start_time
    }),
    g: common_vendor.o(($event) => $data.formData.location = $event),
    h: common_vendor.p({
      placeholder: "请输入活动地点",
      clearable: true,
      modelValue: $data.formData.location
    }),
    i: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args)),
    j: $data.loading
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-0e8089b9"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/activity-edit/activity-edit.js.map

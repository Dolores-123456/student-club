"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const utils_imageLibrary = require("../../utils/imageLibrary.js");
const _sfc_main = {
  data() {
    return {
      formData: {
        title: "",
        content: "",
        club_id: "",
        start_time: "",
        location: "",
        audit_status: "NOT_REQUIRED",
        image: ""
      },
      clubOptions: [],
      auditStatusOptions: [
        { value: "NOT_REQUIRED", text: "无需审核" },
        { value: "REQUIRED", text: "需要审核" }
      ],
      loading: false
    };
  },
  onLoad(options) {
    if (options.club_id) {
      this.formData.club_id = options.club_id;
    }
    this.loadClubList();
  },
  methods: {
    async loadClubList() {
      try {
        const userInfo = common_vendor.index.getStorageSync("userInfo");
        if (!userInfo || !userInfo.id)
          return;
        const res = await api_index.getClubList({
          president_id: userInfo.id,
          page: 0,
          size: 100
        });
        common_vendor.index.__f__("log", "at pages/activity-create/activity-create.vue:129", "社团列表响应:", res);
        if (res.success === true) {
          this.clubOptions = (res.data.content || []).map((club) => ({
            value: club.id,
            text: club.name
          }));
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-create/activity-create.vue:138", "加载社团列表失败", error);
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
      if (!this.formData.club_id) {
        common_vendor.index.showToast({
          title: "请选择所属社团",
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
      if (!this.formData.image) {
        this.formData.image = utils_imageLibrary.getImageByKeyword(this.formData.title);
      }
      const submitData = {
        ...this.formData,
        start_time: new Date(this.formData.start_time).getTime()
      };
      this.loading = true;
      try {
        const res = await api_index.createActivity(submitData);
        common_vendor.index.__f__("log", "at pages/activity-create/activity-create.vue:204", "发布活动响应:", res);
        if (res.success === true) {
          common_vendor.index.showToast({
            title: "发布成功",
            icon: "success"
          });
          setTimeout(() => {
            common_vendor.index.switchTab({
              url: "/pages/activities/activities"
            });
          }, 1500);
        } else {
          common_vendor.index.showToast({
            title: res.message || "发布失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-create/activity-create.vue:224", "发布活动失败", error);
        const errorMessage = (error == null ? void 0 : error.message) || ((_a = error == null ? void 0 : error.data) == null ? void 0 : _a.message) || "发布失败，请重试";
        common_vendor.index.showToast({
          title: errorMessage,
          icon: "none"
        });
      } finally {
        this.loading = false;
      }
    },
    chooseImage() {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: ["album", "camera"],
        success: (res) => {
          this.formData.image = res.tempFilePaths[0];
        }
      });
    },
    openImageLibrary() {
      common_vendor.index.navigateTo({
        url: "/pages/image-library/image-library"
      });
    },
    randomImage() {
      this.formData.image = utils_imageLibrary.getRandomImage("activity");
      common_vendor.index.showToast({
        title: "已随机选择图片",
        icon: "success"
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_data_select2 = common_vendor.resolveComponent("uni-data-select");
  const _easycom_uni_datetime_picker2 = common_vendor.resolveComponent("uni-datetime-picker");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  (_easycom_uni_easyinput2 + _easycom_uni_data_select2 + _easycom_uni_datetime_picker2 + _easycom_uni_icons2)();
}
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_data_select = () => "../../uni_modules/uni-data-select/components/uni-data-select/uni-data-select.js";
const _easycom_uni_datetime_picker = () => "../../uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_data_select + _easycom_uni_datetime_picker + _easycom_uni_icons)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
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
    e: common_vendor.o(($event) => $data.formData.club_id = $event),
    f: common_vendor.p({
      localdata: $data.clubOptions,
      placeholder: "请选择所属社团",
      modelValue: $data.formData.club_id
    }),
    g: common_vendor.o(($event) => $data.formData.start_time = $event),
    h: common_vendor.p({
      type: "datetime",
      placeholder: "请选择开始时间",
      modelValue: $data.formData.start_time
    }),
    i: common_vendor.o(($event) => $data.formData.location = $event),
    j: common_vendor.p({
      placeholder: "请输入活动地点",
      clearable: true,
      modelValue: $data.formData.location
    }),
    k: common_vendor.o(($event) => $data.formData.audit_status = $event),
    l: common_vendor.p({
      localdata: $data.auditStatusOptions,
      placeholder: "请选择审核状态",
      modelValue: $data.formData.audit_status
    }),
    m: $data.formData.image
  }, $data.formData.image ? {
    n: $data.formData.image,
    o: common_vendor.o((...args) => $options.chooseImage && $options.chooseImage(...args))
  } : {
    p: common_vendor.p({
      type: "camera",
      size: "40",
      color: "#999"
    }),
    q: common_vendor.o((...args) => $options.chooseImage && $options.chooseImage(...args))
  }, {
    r: common_vendor.o((...args) => $options.openImageLibrary && $options.openImageLibrary(...args)),
    s: common_vendor.o((...args) => $options.randomImage && $options.randomImage(...args)),
    t: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args)),
    v: $data.loading
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-095a2a8e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/activity-create/activity-create.js.map

"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const utils_imageLibrary = require("../../utils/imageLibrary.js");
const _sfc_main = {
  data() {
    return {
      formData: {
        name: "",
        description: "",
        president_id: null,
        image: ""
      },
      loading: false,
      userList: []
    };
  },
  onLoad() {
    this.loadUserList();
  },
  methods: {
    async loadUserList() {
      try {
        const res = await api_index.getUserList({
          keyword: ""
        });
        common_vendor.index.__f__("log", "at pages/club-create/club-create.vue:89", "用户列表响应:", res);
        if (res.success === true) {
          this.userList = (res.data || []).map((user) => ({
            value: user.id,
            text: user.nickname || user.username
          }));
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-create/club-create.vue:98", "加载用户列表失败", error);
      }
    },
    async handleSubmit() {
      if (!this.formData.name) {
        common_vendor.index.showToast({
          title: "请输入社团名称",
          icon: "none"
        });
        return;
      }
      if (!this.formData.description) {
        common_vendor.index.showToast({
          title: "请输入社团描述",
          icon: "none"
        });
        return;
      }
      if (!this.formData.president_id) {
        common_vendor.index.showToast({
          title: "请选择社团负责人",
          icon: "none"
        });
        return;
      }
      if (!this.formData.image) {
        this.formData.image = utils_imageLibrary.getImageByKeyword(this.formData.name);
      }
      this.loading = true;
      try {
        const res = await api_index.createClub(this.formData);
        common_vendor.index.__f__("log", "at pages/club-create/club-create.vue:135", "创建社团响应:", res);
        if (res.success === true) {
          common_vendor.index.showToast({
            title: "创建成功",
            icon: "success"
          });
          setTimeout(() => {
            common_vendor.index.switchTab({
              url: "/pages/clubs/clubs"
            });
          }, 1500);
        } else {
          common_vendor.index.showToast({
            title: res.message || "创建失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-create/club-create.vue:155", "创建社团失败", error);
        common_vendor.index.showToast({
          title: "创建失败，请重试",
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
      this.formData.image = utils_imageLibrary.getRandomImage("club");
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
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  (_easycom_uni_easyinput2 + _easycom_uni_data_select2 + _easycom_uni_icons2)();
}
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_data_select = () => "../../uni_modules/uni-data-select/components/uni-data-select/uni-data-select.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_data_select + _easycom_uni_icons)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o(($event) => $data.formData.name = $event),
    b: common_vendor.p({
      placeholder: "请输入社团名称",
      clearable: true,
      modelValue: $data.formData.name
    }),
    c: common_vendor.o(($event) => $data.formData.description = $event),
    d: common_vendor.p({
      placeholder: "请输入社团描述",
      type: "textarea",
      maxlength: 200,
      clearable: true,
      modelValue: $data.formData.description
    }),
    e: common_vendor.o(($event) => $data.formData.president_id = $event),
    f: common_vendor.p({
      localdata: $data.userList,
      placeholder: "请选择社团负责人",
      clear: true,
      modelValue: $data.formData.president_id
    }),
    g: $data.formData.image
  }, $data.formData.image ? {
    h: $data.formData.image,
    i: common_vendor.o((...args) => $options.chooseImage && $options.chooseImage(...args))
  } : {
    j: common_vendor.p({
      type: "camera",
      size: "40",
      color: "#999"
    }),
    k: common_vendor.o((...args) => $options.chooseImage && $options.chooseImage(...args))
  }, {
    l: common_vendor.o((...args) => $options.openImageLibrary && $options.openImageLibrary(...args)),
    m: common_vendor.o((...args) => $options.randomImage && $options.randomImage(...args)),
    n: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args)),
    o: $data.loading
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-75efe82e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/club-create/club-create.js.map

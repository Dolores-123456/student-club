"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const utils_imageLibrary = require("../../utils/imageLibrary.js");
const _sfc_main = {
  data() {
    return {
      clubId: null,
      formData: {
        name: "",
        description: "",
        president_id: null,
        image: ""
      },
      loading: false,
      userList: [],
      isLocalImage: false
    };
  },
  onLoad(options) {
    this.clubId = options.id;
    this.loadUserList();
    this.loadClubDetail();
  },
  onImageSelected(url) {
    this.formData.image = url;
    this.isLocalImage = false;
    common_vendor.index.showToast({
      title: "已选择图片",
      icon: "success"
    });
  },
  methods: {
    async loadUserList() {
      try {
        const res = await api_index.getUserList({
          keyword: ""
        });
        common_vendor.index.__f__("log", "at pages/club-edit/club-edit.vue:100", "用户列表响应:", res);
        if (res.success === true) {
          this.userList = (res.data || []).map((user) => ({
            value: user.id,
            text: user.nickname || user.username
          }));
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-edit/club-edit.vue:109", "加载用户列表失败", error);
      }
    },
    async loadClubDetail() {
      try {
        const res = await api_index.getClubDetail(this.clubId);
        common_vendor.index.__f__("log", "at pages/club-edit/club-edit.vue:116", "社团详情响应:", res);
        if (res.success === true) {
          this.formData.name = res.data.name;
          this.formData.description = res.data.description;
          this.formData.president_id = res.data.president_id;
          this.formData.image = res.data.image || "";
          this.isLocalImage = false;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-edit/club-edit.vue:126", "加载社团详情失败", error);
      }
    },
    chooseImage() {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: ["album", "camera"],
        success: (res) => {
          this.formData.image = res.tempFilePaths[0];
          this.isLocalImage = true;
          common_vendor.index.__f__("log", "at pages/club-edit/club-edit.vue:138", "选择的图片:", this.formData.image);
        }
      });
    },
    randomImage() {
      this.formData.image = utils_imageLibrary.getRandomImage("club");
      this.isLocalImage = false;
      common_vendor.index.showToast({
        title: "已随机选择图片",
        icon: "success"
      });
    },
    uploadLocalImage(filePath) {
      return new Promise((resolve, reject) => {
        const token = common_vendor.index.getStorageSync("token");
        const fullUrl = "http://localhost:8080/api/upload/image";
        common_vendor.index.uploadFile({
          url: fullUrl,
          filePath,
          name: "file",
          header: {
            "Authorization": token ? `Bearer ${token}` : ""
          },
          success: (res) => {
            common_vendor.index.__f__("log", "at pages/club-edit/club-edit.vue:165", "上传图片响应:", res);
            try {
              const data = JSON.parse(res.data);
              if (data.success && data.data) {
                resolve(data.data);
              } else {
                reject(new Error(data.message || "上传失败"));
              }
            } catch (e) {
              reject(new Error("解析响应失败"));
            }
          },
          fail: (err) => {
            common_vendor.index.__f__("error", "at pages/club-edit/club-edit.vue:178", "上传图片失败:", err);
            reject(err);
          }
        });
      });
    },
    updateClubWithImage(imageUrl) {
      return new Promise((resolve, reject) => {
        const token = common_vendor.index.getStorageSync("token");
        const fullUrl = "http://localhost:8080/api/clubs/" + this.clubId;
        const requestData = {
          name: this.formData.name,
          description: this.formData.description,
          president_id: this.formData.president_id,
          image: imageUrl
        };
        common_vendor.index.__f__("log", "at pages/club-edit/club-edit.vue:197", "更新社团请求数据:", JSON.stringify(requestData));
        common_vendor.index.request({
          url: fullUrl,
          method: "PUT",
          data: requestData,
          header: {
            "Content-Type": "application/json",
            "Authorization": token ? `Bearer ${token}` : ""
          },
          success: (res) => {
            common_vendor.index.__f__("log", "at pages/club-edit/club-edit.vue:208", "更新社团响应:", res);
            if (res.data) {
              resolve(res.data);
            } else {
              reject(new Error("更新失败"));
            }
          },
          fail: (err) => {
            common_vendor.index.__f__("error", "at pages/club-edit/club-edit.vue:216", "更新社团失败:", err);
            reject(err);
          }
        });
      });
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
      this.loading = true;
      try {
        let imageUrl = this.formData.image;
        common_vendor.index.__f__("log", "at pages/club-edit/club-edit.vue:252", "初始图片URL:", imageUrl, "isLocalImage:", this.isLocalImage);
        if (!imageUrl) {
          imageUrl = utils_imageLibrary.getImageByKeyword(this.formData.name);
          common_vendor.index.__f__("log", "at pages/club-edit/club-edit.vue:256", "自动生成图片URL:", imageUrl);
        }
        if (this.isLocalImage && imageUrl) {
          common_vendor.index.showLoading({
            title: "上传图片中..."
          });
          const uploadedUrl = await this.uploadLocalImage(imageUrl);
          common_vendor.index.hideLoading();
          if (uploadedUrl) {
            imageUrl = uploadedUrl;
          } else {
            throw new Error("图片上传失败");
          }
        }
        common_vendor.index.__f__("log", "at pages/club-edit/club-edit.vue:272", "最终图片URL:", imageUrl);
        const res = await this.updateClubWithImage(imageUrl);
        common_vendor.index.__f__("log", "at pages/club-edit/club-edit.vue:274", "更新社团响应:", res);
        if (res.success === true) {
          common_vendor.index.showToast({
            title: "修改成功",
            icon: "success"
          });
          setTimeout(() => {
            common_vendor.index.navigateBack();
          }, 1500);
        } else {
          common_vendor.index.showToast({
            title: res.message || "修改失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/club-edit/club-edit.vue:292", "修改社团失败", error);
        common_vendor.index.showToast({
          title: error.message || "修改失败，请重试",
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
    l: common_vendor.o((...args) => $options.randomImage && $options.randomImage(...args)),
    m: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args)),
    n: $data.loading
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-26ce122b"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/club-edit/club-edit.js.map

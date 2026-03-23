"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const utils_imageLibrary = require("../../utils/imageLibrary.js");
const _sfc_main = {
  data() {
    return {
      activityId: null,
      formData: {
        title: "",
        content: "",
        start_time: "",
        location: "",
        audit_status: "NOT_REQUIRED",
        image: ""
      },
      loading: false,
      isLocalImage: false
    };
  },
  onLoad(options) {
    this.activityId = options.id;
    this.loadActivityDetail();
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
    async loadActivityDetail() {
      try {
        const res = await api_index.getActivityDetail(this.activityId);
        if (res.success === true) {
          this.formData.title = res.data.title;
          this.formData.content = res.data.content;
          this.formData.start_time = res.data.start_time;
          this.formData.location = res.data.location;
          this.formData.audit_status = res.data.audit_status;
          this.formData.image = res.data.image || "";
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-edit/activity-edit.vue:115", "加载活动详情失败", error);
      }
    },
    async handleSubmit() {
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
      this.loading = true;
      try {
        let imageUrl = this.formData.image;
        if (!imageUrl) {
          imageUrl = utils_imageLibrary.getImageByKeyword(this.formData.title);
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
        const res = await this.updateActivityWithImage(imageUrl);
        common_vendor.index.__f__("log", "at pages/activity-edit/activity-edit.vue:175", "更新活动响应:", res);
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
        common_vendor.index.__f__("error", "at pages/activity-edit/activity-edit.vue:195", "修改活动失败", error);
        common_vendor.index.showToast({
          title: error.message || "修改失败，请重试",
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
          this.isLocalImage = true;
        }
      });
    },
    randomImage() {
      this.formData.image = utils_imageLibrary.getRandomImage("activity");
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
            common_vendor.index.__f__("log", "at pages/activity-edit/activity-edit.vue:239", "上传图片响应:", res);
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
            common_vendor.index.__f__("error", "at pages/activity-edit/activity-edit.vue:252", "上传图片失败:", err);
            reject(err);
          }
        });
      });
    },
    updateActivityWithImage(imageUrl) {
      return new Promise((resolve, reject) => {
        const token = common_vendor.index.getStorageSync("token");
        const fullUrl = "http://localhost:8080/api/activities/" + this.activityId;
        const formData = new FormData();
        const requestBlob = new Blob([JSON.stringify({
          title: this.formData.title,
          content: this.formData.content,
          start_time: new Date(this.formData.start_time).getTime(),
          location: this.formData.location,
          audit_status: this.formData.audit_status,
          image: imageUrl
        })], { type: "application/json" });
        formData.append("request", requestBlob);
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", fullUrl);
        xhr.setRequestHeader("Authorization", token ? `Bearer ${token}` : "");
        xhr.onload = function() {
          if (xhr.status === 200) {
            try {
              const response = JSON.parse(xhr.responseText);
              resolve(response);
            } catch (e) {
              reject(new Error("解析响应失败"));
            }
          } else {
            reject(new Error("请求失败"));
          }
        };
        xhr.onerror = function() {
          reject(new Error("网络错误"));
        };
        xhr.send(formData);
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_datetime_picker2 = common_vendor.resolveComponent("uni-datetime-picker");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  (_easycom_uni_easyinput2 + _easycom_uni_datetime_picker2 + _easycom_uni_icons2)();
}
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_datetime_picker = () => "../../uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_datetime_picker + _easycom_uni_icons)();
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
    i: $data.formData.image
  }, $data.formData.image ? {
    j: $data.formData.image,
    k: common_vendor.o((...args) => $options.chooseImage && $options.chooseImage(...args))
  } : {
    l: common_vendor.p({
      type: "camera",
      size: "40",
      color: "#999"
    }),
    m: common_vendor.o((...args) => $options.chooseImage && $options.chooseImage(...args))
  }, {
    n: common_vendor.o((...args) => $options.randomImage && $options.randomImage(...args)),
    o: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args)),
    p: $data.loading
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-0e8089b9"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/activity-edit/activity-edit.js.map

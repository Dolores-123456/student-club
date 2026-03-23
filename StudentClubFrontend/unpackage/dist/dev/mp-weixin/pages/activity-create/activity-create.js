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
      loading: false,
      isLocalImage: false
    };
  },
  onLoad(options) {
    if (options.club_id) {
      this.formData.club_id = options.club_id;
    }
    this.loadClubList();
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
    async loadClubList() {
      try {
        const userInfo = common_vendor.index.getStorageSync("userInfo");
        if (!userInfo || !userInfo.id)
          return;
        const res = await api_index.getClubList({
          president_id: userInfo.id,
          status: "ACTIVE",
          page: 0,
          size: 100
        });
        common_vendor.index.__f__("log", "at pages/activity-create/activity-create.vue:139", "社团列表响应:", res);
        if (res.success === true) {
          this.clubOptions = (res.data.content || []).map((club) => ({
            value: club.id,
            text: club.name
          }));
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/activity-create/activity-create.vue:148", "加载社团列表失败", error);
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
        const res = await this.createActivityWithImage(imageUrl);
        common_vendor.index.__f__("log", "at pages/activity-create/activity-create.vue:224", "发布活动响应:", res);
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
        common_vendor.index.__f__("error", "at pages/activity-create/activity-create.vue:244", "发布活动失败", error);
        common_vendor.index.showToast({
          title: error.message || "发布失败，请重试",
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
            common_vendor.index.__f__("log", "at pages/activity-create/activity-create.vue:288", "上传图片响应:", res);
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
            common_vendor.index.__f__("error", "at pages/activity-create/activity-create.vue:301", "上传图片失败:", err);
            reject(err);
          }
        });
      });
    },
    createActivityWithImage(imageUrl) {
      return new Promise((resolve, reject) => {
        const token = common_vendor.index.getStorageSync("token");
        const fullUrl = "http://localhost:8080/api/activities";
        const formData = new FormData();
        const requestBlob = new Blob([JSON.stringify({
          title: this.formData.title,
          content: this.formData.content,
          club_id: this.formData.club_id,
          start_time: new Date(this.formData.start_time).getTime(),
          location: this.formData.location,
          audit_status: this.formData.audit_status,
          image: imageUrl
        })], { type: "application/json" });
        formData.append("request", requestBlob);
        const xhr = new XMLHttpRequest();
        xhr.open("POST", fullUrl);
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
    r: common_vendor.o((...args) => $options.randomImage && $options.randomImage(...args)),
    s: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args)),
    t: $data.loading
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-095a2a8e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/activity-create/activity-create.js.map

"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_imageLibrary = require("../../utils/imageLibrary.js");
const _sfc_main = {
  data() {
    return {
      currentCategory: "all",
      selectedImage: null,
      categories: {
        club: 10,
        activity: 10,
        sports: 5,
        academic: 5,
        arts: 5,
        music: 5,
        social: 5
      },
      gradients: []
    };
  },
  computed: {
    displayedImages() {
      if (this.currentCategory === "all") {
        const allImages = [];
        for (const [category, count] of Object.entries(this.categories)) {
          for (let i = 0; i < count; i++) {
            allImages.push({
              url: utils_imageLibrary.getRandomImage(category),
              category
            });
          }
        }
        return allImages;
      } else {
        const images = [];
        const count = this.categories[this.currentCategory] || 10;
        for (let i = 0; i < count; i++) {
          images.push({
            url: utils_imageLibrary.getRandomImage(this.currentCategory),
            category: this.currentCategory
          });
        }
        return images;
      }
    }
  },
  created() {
    this.gradients = [
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
      "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
      "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
      "linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)",
      "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
      "linear-gradient(135deg, #f8b500 0%, #fceabb 100%)",
      "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
      "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
      "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    ];
  },
  methods: {
    switchCategory(category) {
      this.currentCategory = category;
    },
    selectImage(url) {
      const pages = getCurrentPages();
      if (pages.length > 1) {
        const prevPage = pages[pages.length - 2];
        if (prevPage && prevPage.onImageSelected) {
          prevPage.onImageSelected(url);
        }
      }
      common_vendor.index.navigateBack();
    },
    showImageOptions(image) {
      this.selectedImage = image;
      this.$refs.imagePopup.open();
    },
    closePopup() {
      this.$refs.imagePopup.close();
      this.selectedImage = null;
    },
    copyImageUrl() {
      if (this.selectedImage) {
        common_vendor.index.setClipboardData({
          data: this.selectedImage.url,
          success: () => {
            common_vendor.index.showToast({
              title: "链接已复制",
              icon: "success"
            });
          }
        });
      }
      this.closePopup();
    },
    saveImageToPhone() {
      if (this.selectedImage) {
        common_vendor.index.showLoading({
          title: "保存中..."
        });
        common_vendor.index.downloadFile({
          url: this.selectedImage.url,
          success: (res) => {
            if (res.statusCode === 200) {
              common_vendor.index.saveImageToPhotosAlbum({
                filePath: res.tempFilePath,
                success: () => {
                  common_vendor.index.hideLoading();
                  common_vendor.index.showToast({
                    title: "已保存到相册",
                    icon: "success"
                  });
                },
                fail: (err) => {
                  common_vendor.index.hideLoading();
                  common_vendor.index.__f__("error", "at pages/image-library/image-library.vue:212", "保存失败", err);
                  common_vendor.index.showToast({
                    title: "保存失败",
                    icon: "none"
                  });
                }
              });
            } else {
              common_vendor.index.hideLoading();
              common_vendor.index.showToast({
                title: "下载失败",
                icon: "none"
              });
            }
          },
          fail: (err) => {
            common_vendor.index.hideLoading();
            common_vendor.index.__f__("error", "at pages/image-library/image-library.vue:229", "下载失败", err);
            common_vendor.index.showToast({
              title: "下载失败",
              icon: "none"
            });
          }
        });
      }
      this.closePopup();
    },
    copyGradient(gradient) {
      common_vendor.index.setClipboardData({
        data: gradient,
        success: () => {
          common_vendor.index.showToast({
            title: "渐变样式已复制",
            icon: "success"
          });
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  _easycom_uni_popup2();
}
const _easycom_uni_popup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
if (!Math) {
  _easycom_uni_popup();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.currentCategory === "all" ? 1 : "",
    b: common_vendor.o(($event) => $options.switchCategory("all")),
    c: $data.currentCategory === "club" ? 1 : "",
    d: common_vendor.o(($event) => $options.switchCategory("club")),
    e: $data.currentCategory === "activity" ? 1 : "",
    f: common_vendor.o(($event) => $options.switchCategory("activity")),
    g: $data.currentCategory === "sports" ? 1 : "",
    h: common_vendor.o(($event) => $options.switchCategory("sports")),
    i: $data.currentCategory === "academic" ? 1 : "",
    j: common_vendor.o(($event) => $options.switchCategory("academic")),
    k: $data.currentCategory === "arts" ? 1 : "",
    l: common_vendor.o(($event) => $options.switchCategory("arts")),
    m: $data.currentCategory === "music" ? 1 : "",
    n: common_vendor.o(($event) => $options.switchCategory("music")),
    o: $data.currentCategory === "social" ? 1 : "",
    p: common_vendor.o(($event) => $options.switchCategory("social")),
    q: common_vendor.f($options.displayedImages, (image, index, i0) => {
      return {
        a: image.url,
        b: common_vendor.t(index + 1),
        c: index,
        d: common_vendor.o(($event) => $options.selectImage(image.url), index),
        e: common_vendor.o(($event) => $options.showImageOptions(image), index)
      };
    }),
    r: common_vendor.f($data.gradients, (gradient, index, i0) => {
      return {
        a: common_vendor.t(index + 1),
        b: index,
        c: gradient,
        d: common_vendor.o(($event) => $options.copyGradient(gradient), index)
      };
    }),
    s: common_vendor.o((...args) => $options.copyImageUrl && $options.copyImageUrl(...args)),
    t: common_vendor.o((...args) => $options.saveImageToPhone && $options.saveImageToPhone(...args)),
    v: common_vendor.o((...args) => $options.closePopup && $options.closePopup(...args)),
    w: common_vendor.sr("imagePopup", "7bd217d8-0"),
    x: common_vendor.p({
      type: "bottom"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-7bd217d8"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/image-library/image-library.js.map

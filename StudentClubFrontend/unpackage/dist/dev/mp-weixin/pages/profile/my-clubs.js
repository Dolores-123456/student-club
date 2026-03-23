"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const _sfc_main = {
  data() {
    return {
      clubList: [],
      loading: true
    };
  },
  onShow() {
    this.loadMyClubs();
  },
  methods: {
    async loadMyClubs() {
      try {
        this.loading = true;
        const userInfo = common_vendor.index.getStorageSync("userInfo");
        if (!userInfo || !userInfo.id) {
          this.loading = false;
          return;
        }
        const res = await api_index.getUserClubs(userInfo.id);
        if (res.success === true) {
          this.clubList = res.data;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/profile/my-clubs.vue:63", "加载已加入社团失败", error);
      } finally {
        this.loading = false;
      }
    },
    goToClubDetail(clubId) {
      common_vendor.index.navigateTo({
        url: `/pages/club-detail/club-detail?id=${clubId}`
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.clubList.length > 0
  }, $data.clubList.length > 0 ? {
    b: common_vendor.f($data.clubList, (club, k0, i0) => {
      return {
        a: common_vendor.t(club.name),
        b: common_vendor.t(club.description),
        c: "ce19c8dd-0-" + i0,
        d: common_vendor.t(club.member_count || 0),
        e: club.id,
        f: common_vendor.o(($event) => $options.goToClubDetail(club.id), club.id)
      };
    }),
    c: common_vendor.p({
      type: "person",
      size: "16",
      color: "#999"
    })
  } : !$data.loading ? {} : {}, {
    d: !$data.loading,
    e: $data.loading
  }, $data.loading ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ce19c8dd"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/my-clubs.js.map

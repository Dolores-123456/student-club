"use strict";
const common_vendor = require("../../common/vendor.js");
const api_index = require("../../api/index.js");
const utils_imageLibrary = require("../../utils/imageLibrary.js");
const _sfc_main = {
  data() {
    return {
      clubList: [],
      keyword: "",
      loading: false,
      page: 0,
      size: 10,
      hasMore: true,
      searchTimer: null,
      isAdmin: false
    };
  },
  onLoad() {
    this.checkAdmin();
    this.loadClubList();
  },
  onShow() {
    this.page = 0;
    this.hasMore = true;
    this.clubList = [];
    this.loadClubList();
  },
  onPullDownRefresh() {
    this.page = 0;
    this.hasMore = true;
    this.loadClubList();
  },
  onReachBottom() {
    if (this.hasMore && !this.loading) {
      this.page++;
      this.loadClubList();
    }
  },
  methods: {
    checkAdmin() {
      const userInfo = common_vendor.index.getStorageSync("userInfo");
      if (userInfo && userInfo.role) {
        this.isAdmin = userInfo.role === "ADMIN" || userInfo.role === "admin";
      }
    },
    async loadClubList() {
      if (this.loading)
        return;
      this.loading = true;
      try {
        const params = {
          keyword: this.keyword,
          page: this.page,
          size: this.size
        };
        if (!this.isAdmin) {
          params.status = "ACTIVE";
        }
        const res = await api_index.getClubList(params);
        common_vendor.index.__f__("log", "at pages/clubs/clubs.vue:130", "社团列表响应:", res);
        if (res.success === true) {
          if (this.page === 0) {
            this.clubList = res.data.content || [];
          } else {
            this.clubList = [...this.clubList, ...res.data.content || []];
          }
          this.hasMore = !res.data.last;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/clubs/clubs.vue:142", "加载社团列表失败", error);
      } finally {
        this.loading = false;
        common_vendor.index.stopPullDownRefresh();
      }
    },
    handleSearch() {
      this.page = 0;
      this.hasMore = true;
      this.loadClubList();
    },
    handleInput(value) {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer);
      }
      this.searchTimer = setTimeout(() => {
        this.page = 0;
        this.hasMore = true;
        this.loadClubList();
      }, 500);
    },
    handleCancel() {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer);
      }
      this.keyword = "";
      this.page = 0;
      this.hasMore = true;
      this.loadClubList();
    },
    handleClear() {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer);
      }
      this.keyword = "";
      this.page = 0;
      this.hasMore = true;
      this.loadClubList();
    },
    goToDetail(id) {
      common_vendor.index.navigateTo({
        url: `/pages/club-detail/club-detail?id=${id}`
      });
    },
    goToCreate() {
      common_vendor.index.navigateTo({
        url: "/pages/club-create/club-create"
      });
    },
    backToTop() {
      this.clubList = [];
      this.page = 0;
      this.hasMore = true;
      this.loadClubList();
    },
    formatDate(dateStr) {
      if (!dateStr)
        return "";
      const date = new Date(dateStr);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    },
    getStatusText(status) {
      const statusMap = {
        "ACTIVE": "活跃",
        "DISBANDED": "已解散",
        "INACTIVE": "未激活"
      };
      return statusMap[status] || status;
    },
    getStatusClass(status) {
      const classMap = {
        "ACTIVE": "active",
        "DISBANDED": "disbanded",
        "INACTIVE": "inactive"
      };
      return classMap[status] || "";
    },
    getDefaultClubImage(name) {
      return utils_imageLibrary.getStableImage(name, "club");
    }
  }
};
if (!Array) {
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  (_easycom_uni_search_bar2 + _easycom_uni_icons2)();
}
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_uni_search_bar + _easycom_uni_icons)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o($options.handleSearch),
    b: common_vendor.o($options.handleInput),
    c: common_vendor.o($options.handleCancel),
    d: common_vendor.o($options.handleClear),
    e: common_vendor.o(($event) => $data.keyword = $event),
    f: common_vendor.p({
      placeholder: "搜索社团",
      modelValue: $data.keyword
    }),
    g: common_vendor.f($data.clubList, (club, k0, i0) => {
      return {
        a: club.image || $options.getDefaultClubImage(club.name),
        b: common_vendor.t(club.name),
        c: common_vendor.t($options.getStatusText(club.status)),
        d: common_vendor.n($options.getStatusClass(club.status)),
        e: common_vendor.t(club.description),
        f: "6ad3ed8e-1-" + i0,
        g: common_vendor.t($options.formatDate(club.create_time)),
        h: "6ad3ed8e-2-" + i0,
        i: common_vendor.t(club.member_count || 0),
        j: club.id,
        k: common_vendor.o(($event) => $options.goToDetail(club.id), club.id)
      };
    }),
    h: common_vendor.p({
      type: "calendar",
      size: "14",
      color: "#999"
    }),
    i: common_vendor.p({
      type: "person",
      size: "14",
      color: "#999"
    }),
    j: $data.clubList.length === 0 && !$data.loading
  }, $data.clubList.length === 0 && !$data.loading ? {} : {}, {
    k: $data.loading
  }, $data.loading ? {} : {}, {
    l: $data.isAdmin
  }, $data.isAdmin ? {
    m: common_vendor.p({
      type: "plusempty",
      size: "50",
      color: "#fff"
    }),
    n: common_vendor.o((...args) => $options.goToCreate && $options.goToCreate(...args))
  } : {}, {
    o: $data.page > 0
  }, $data.page > 0 ? {
    p: common_vendor.p({
      type: "top",
      size: "50",
      color: "#667eea"
    }),
    q: common_vendor.o((...args) => $options.backToTop && $options.backToTop(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6ad3ed8e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/clubs/clubs.js.map

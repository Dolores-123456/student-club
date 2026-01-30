"use strict";
const common_vendor = require("../common/vendor.js");
const config_index = require("../config/index.js");
const request = (options) => {
  return new Promise((resolve, reject) => {
    const token = common_vendor.index.getStorageSync("token");
    const fullUrl = config_index.config.BASE_URL + config_index.config.API_PREFIX + options.url;
    common_vendor.index.__f__("log", "at utils/request.js:8", "发起请求:", {
      url: fullUrl,
      method: options.method,
      data: options.data,
      hasToken: !!token
    });
    common_vendor.index.request({
      url: fullUrl,
      method: options.method || "GET",
      data: options.data || {},
      header: {
        "Content-Type": "application/json",
        "Authorization": token ? `Bearer ${token}` : ""
      },
      success: (res) => {
        common_vendor.index.__f__("log", "at utils/request.js:24", "请求成功:", {
          url: fullUrl,
          statusCode: res.statusCode,
          data: res.data,
          dataType: typeof res.data,
          dataKeys: res.data ? Object.keys(res.data) : []
        });
        if (res.statusCode === 200) {
          if (res.data.success === true) {
            common_vendor.index.__f__("log", "at utils/request.js:33", "请求成功，返回数据:", res.data.data);
            resolve(res.data);
          } else {
            common_vendor.index.showToast({
              title: res.data.message || "请求失败",
              icon: "none"
            });
            reject(res.data);
          }
        } else if (res.statusCode === 401) {
          common_vendor.index.removeStorageSync("token");
          common_vendor.index.removeStorageSync("userInfo");
          common_vendor.index.showToast({
            title: "登录已过期，请重新登录",
            icon: "none"
          });
          setTimeout(() => {
            common_vendor.index.navigateTo({
              url: "/pages/login/login"
            });
          }, 1500);
          reject(res);
        } else {
          common_vendor.index.showToast({
            title: `网络请求失败: ${res.statusCode}`,
            icon: "none"
          });
          reject(res);
        }
      },
      fail: (err) => {
        common_vendor.index.__f__("error", "at utils/request.js:64", "请求失败:", {
          url: fullUrl,
          method: options.method,
          data: options.data,
          error: err,
          errMsg: err.errMsg
        });
        common_vendor.index.showToast({
          title: `网络连接失败: ${err.errMsg || "未知错误"}`,
          icon: "none",
          duration: 3e3
        });
        reject(err);
      }
    });
  });
};
exports.request = request;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/request.js.map

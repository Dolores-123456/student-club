# 学生社团管理系统前端

基于 uni-app 框架开发的学生社团管理系统前端应用，支持浏览器和微信小程序运行。

## 功能模块

### 1. 社团模块
- 创建社团
- 查询社团详情
- 查询社团分页列表
- 修改社团
- 解散社团
- 查询社团成员
- 添加社团成员
- 移除社团成员
- 申请社团
- 查询申请社团列表
- 同意社团申请
- 拒绝社团申请

### 2. 活动模块
- 发布社团活动
- 修改社团活动
- 归档社团活动
- 查询社团活动分页列表
- 查询社团活动详情
- 报名社团活动
- 签到社团活动
- 查询社团活动参与者分页列表

### 3. 我的模块
- 查询个人信息
- 注册
- 登录

## 技术栈

- 框架：uni-app (Vue 3)
- UI组件：uni-ui
- 状态管理：Vuex
- 网络请求：uni.request

## 项目结构

```
StudentClubFrontend/
├── api/                    # API接口
│   └── index.js           # 接口定义
├── pages/                 # 页面
│   ├── login/             # 登录页
│   ├── register/          # 注册页
│   ├── clubs/             # 社团列表
│   ├── club-detail/       # 社团详情
│   ├── club-create/       # 创建社团
│   ├── club-edit/         # 编辑社团
│   ├── activities/        # 活动列表
│   ├── activity-detail/   # 活动详情
│   ├── activity-create/   # 发布活动
│   ├── activity-edit/     # 编辑活动
│   └── profile/           # 我的
├── static/               # 静态资源
│   └── tabbar/           # 底部导航图标
├── utils/                # 工具函数
│   └── request.js       # 网络请求封装
├── App.vue              # 应用入口
├── main.js              # 主入口文件
├── pages.json           # 页面配置
└── manifest.json        # 应用配置
```

## 开发环境要求

- HBuilderX 3.1.0+
- Node.js 14+
- 后端服务运行在 http://localhost:8080

## 安装依赖

使用 HBuilderX 打开项目即可，无需额外安装依赖。

## 运行项目

### 在浏览器中运行

1. 使用 HBuilderX 打开项目
2. 点击菜单：运行 -> 运行到浏览器 -> Chrome
3. 应用将在浏览器中自动打开

### 在微信小程序中运行

1. 使用 HBuilderX 打开项目
2. 点击菜单：运行 -> 运行到小程序模拟器 -> 微信开发者工具
3. 确保已安装微信开发者工具
4. 应用将在微信开发者工具中打开

## 配置说明

### API地址配置

在 `utils/request.js` 中修改 API 基础地址：

```javascript
const BASE_URL = 'http://localhost:8080/api'
```

### 微信小程序配置

在 `manifest.json` 中配置微信小程序的 appid：

```json
"mp-weixin": {
  "appid": "your-wechat-appid"
}
```

## 默认账号

- 管理员账号：admin
- 密码：admin@123

## 注意事项

1. 确保后端服务已启动并运行在 http://localhost:8080
2. 微信小程序需要配置服务器域名白名单
3. 浏览器运行时可能需要处理跨域问题
4. 建议使用 Chrome 浏览器进行开发调试

## 开发建议

1. 使用 HBuilderX 进行开发，可以获得最佳的开发体验
2. 使用 Chrome DevTools 进行调试
3. 定期保存代码，HBuilderX 会自动编译
4. 遵循 uni-app 官方文档进行开发

## 常见问题

### Q: 登录后无法跳转？
A: 检查 token 是否正确保存，以及 API 接口是否正常返回数据。

### Q: 图片无法显示？
A: 检查图片路径是否正确，确保图片文件存在于 static 目录中。

### Q: 网络请求失败？
A: 检查后端服务是否正常运行，API 地址是否配置正确。

## 许可证

MIT License
# 底部导航栏图标说明

## 图标配置

### 社团图标
- `clubs.png` - 社团图标（未选中状态）- 使用 group.png（群组图标）
- `clubs-active.png` - 社团图标（选中状态）- 使用 group.png（群组图标）

### 活动图标
- `activities.png` - 活动图标（未选中状态）- 使用 calendar.png（日历图标）
- `activities-active.png` - 活动图标（选中状态）- 使用 calendar.png（日历图标）

### 我的图标
- `profile.png` - 我的图标（未选中状态）- 使用 fav.png（收藏/个人图标）
- `profile-active.png` - 我的图标（选中状态）- 使用 fav.png（收藏/个人图标）

## 图标说明

### 社团模块
- **图标**：群组图标（group.png）
- **含义**：代表社团组织、团队、群体
- **来源**：uni-app 官方图标库

### 活动模块
- **图标**：日历图标（calendar.png）
- **含义**：代表活动日程、时间安排、事件
- **来源**：uni-app 官方图标库

### 我的模块
- **图标**：收藏/个人图标（fav.png）
- **含义**：代表个人中心、收藏、用户信息
- **来源**：uni-app 官方图标库

## 图标规格
- 尺寸：81px * 81px
- 格式：PNG
- 背景：透明背景

## 配置文件

底部导航栏配置在 `pages.json` 文件中：

```json
{
  "tabBar": {
    "color": "#7A7E83",
    "selectedColor": "#667eea",
    "borderStyle": "black",
    "backgroundColor": "#ffffff",
    "list": [
      {
        "pagePath": "pages/clubs/clubs",
        "iconPath": "static/tabbar/clubs.png",
        "selectedIconPath": "static/tabbar/clubs-active.png",
        "text": "社团"
      },
      {
        "pagePath": "pages/activities/activities",
        "iconPath": "static/tabbar/activities.png",
        "selectedIconPath": "static/tabbar/activities-active.png",
        "text": "活动"
      },
      {
        "pagePath": "pages/profile/profile",
        "iconPath": "static/tabbar/profile.png",
        "selectedIconPath": "static/tabbar/profile-active.png",
        "text": "我的"
      }
    ]
  }
}
```

## 如何更换图标

如果您想更换图标，请按照以下步骤：

1. 准备新的图标文件（PNG格式，81px * 81px）
2. 将图标文件复制到 `static/tabbar/` 目录
3. 更新 `pages.json` 中的图标路径
4. 重新编译运行应用

## 推荐图标资源

以下是一些推荐的图标资源网站：
- [iconfont](https://www.iconfont.cn/) - 阿里巴巴图标库
- [IconPark](https://iconpark.oceanengine.com/) - 字节跳动图标库
- [Flaticon](https://www.flaticon.com/) - 免费图标库
- [FontAwesome](https://fontawesome.com/) - 开源图标库

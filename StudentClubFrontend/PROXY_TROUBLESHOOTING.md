# 跨域问题解决方案说明

## 问题现象
修改 manifest.json 中的代理配置后，出现动态加载失败：
```
Failed to fetch dynamically imported module: http://localhost:5173/pages/login/login.vue
```

## 原因分析

### 1. 代理配置的作用范围
**代理配置（devServer.proxy）只影响 API 请求的转发**，不应该影响前端页面的加载。

- ✅ **API 请求**：`/api/users/login` → 转发到 `http://localhost:8080/api/users/login`
- ❌ **页面加载**：`/pages/login/login.vue` → 不应该被代理处理

### 2. 为什么会出现动态加载失败？

#### 可能原因：
1. **浏览器缓存**：浏览器缓存了旧的配置或编译结果
2. **开发服务器未重启**：修改 manifest.json 后需要重启开发服务器
3. **配置文件编译错误**：manifest.json 格式错误导致编译失败
4. **路由模式冲突**：history 模式与代理配置冲突

## 正确的解决方案

### 方案1：清除缓存并硬刷新（最简单）

在浏览器中：
- **Mac**: `Cmd + Shift + R`
- **Windows**: `Ctrl + Shift + R`

或在开发者工具中：
1. 打开开发者工具（F12）
2. 右键点击刷新按钮
3. 选择"清空缓存并硬性重新加载"

### 方案2：使用隐私模式测试

1. 打开新的隐私/无痕窗口
2. 访问 `http://localhost:5173`
3. 查看是否能正常加载

### 方案3：完全重启开发服务器

1. 在 HBuilderX 中停止运行
2. 等待 3-5 秒
3. 重新点击：**运行 -> 运行到浏览器 -> Chrome**

### 方案4：检查代理配置

确保代理配置正确：

```json
"h5" : {
    "devServer" : {
        "proxy" : {
            "/api" : {
                "target" : "http://localhost:8080",
                "changeOrigin" : true,
                "secure" : false
            }
        }
    }
}
```

**关键点**：
- ✅ 只代理 `/api` 开头的请求
- ✅ 不要使用 `pathRewrite`（除非需要重写路径）
- ✅ 使用 `hash` 路由模式（避免 history 模式的服务器配置问题）

## 验证代理是否生效

### 方法1：查看网络请求

1. 打开浏览器开发者工具（F12）
2. 切换到 Network 标签
3. 尝试登录
4. 查看 `/api/users/login` 请求：
   - ✅ 如果请求成功，说明代理生效
   - ❌ 如果请求失败，检查后端服务是否启动

### 方法2：查看请求头

成功的 API 请求应该：
- URL: `http://localhost:5173/api/users/login`
- Status: 200
- Response: 包含 token 和用户信息

## 常见问题

### Q1: 为什么不直接使用 CORS？

A: 开发环境使用代理更简单，生产环境需要在后端配置 CORS。

### Q2: 代理配置会影响页面加载吗？

A: 不会。代理只处理 API 请求，不会影响前端页面的动态加载。

### Q3: 为什么会出现动态加载失败？

A: 通常是因为：
- 浏览器缓存了旧的配置
- 开发服务器没有正确重启
- manifest.json 配置格式错误

### Q4: 如何确认问题是否与代理相关？

A: 
1. 临时移除代理配置
2. 重启开发服务器
3. 如果问题仍然存在，说明与代理无关
4. 如果问题消失，说明代理配置有问题

## 最佳实践

### 开发环境
1. 使用代理解决跨域问题
2. 使用 hash 路由模式
3. 定期清除浏览器缓存

### 生产环境
1. 后端配置 CORS
2. 使用 history 路由模式（需要服务器配置）
3. 使用 CDN 加速静态资源

## 当前配置说明

### manifest.json 配置
```json
"h5" : {
    "router" : {
        "mode" : "hash",
        "base" : ""
    },
    "devServer" : {
        "proxy" : {
            "/api" : {
                "target" : "http://localhost:8080",
                "changeOrigin" : true,
                "secure" : false
            }
        }
    }
}
```

### config/index.js 配置
```javascript
export default {
  BASE_URL: 'http://localhost:8080',
  API_PREFIX: '/api',
  TIMEOUT: 30000
}
```

### 实际请求路径
- 前端请求：`http://localhost:5173/api/users/login`
- 代理转发到：`http://localhost:8080/api/users/login`

## 总结

代理配置本身不会导致动态加载失败。如果出现这个问题，请：

1. ✅ 清除浏览器缓存并硬刷新
2. ✅ 完全重启开发服务器
3. ✅ 检查 manifest.json 配置格式
4. ✅ 确保使用 hash 路由模式
5. ✅ 使用隐私模式测试排除缓存问题

如果问题仍然存在，请检查浏览器控制台的完整错误信息，并确认后端服务是否正常运行。

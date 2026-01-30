# 网络请求失败排查指南

## 错误信息
```
request:fail
```

这个错误表示网络请求失败，可能的原因如下：

## 1. 后端服务未运行

### 检查方法
1. 在浏览器中访问：`http://localhost:8080`
2. 检查是否能正常访问
3. 如果无法访问，说明后端服务未启动

### 解决方法
- 启动后端服务
- 确保后端服务运行在 8080 端口

## 2. H5 跨域问题（浏览器运行）

### 检查方法
1. 打开浏览器开发者工具（F12）
2. 查看 Console 标签页
3. 查看是否有 CORS 错误

### 解决方法

#### 方法1：配置 HBuilderX 代理
在 `manifest.json` 中添加代理配置：

```json
{
  "h5": {
    "devServer": {
      "proxy": {
        "/api": {
          "target": "http://localhost:8080",
          "changeOrigin": true,
          "pathRewrite": {
            "^/api": "/api"
          }
        }
      }
    }
  }
}
```

#### 方法2：后端配置 CORS
在后端添加 CORS 配置，允许前端访问：

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping(CorsConfigurationBuilder
            .corsConfiguration("*")
            .allowedOrigins("*")
            .allowedMethods("*")
            .allowedHeaders("*")
            .maxAge(3600);
    }
}
```

## 3. URL 格式问题

### 检查方法
查看控制台日志，确认完整的请求 URL：
```
发起请求: {
  url: "http://localhost:8080/api/users/login",
  method: "POST",
  data: {...}
}
```

### 解决方法
如果 URL 不正确，检查：
1. [config/index.js](file:///Users/bytedance/HBuilderXProjects/StudentClubFrontend/config/index.js) 中的 BASE_URL
2. [api/index.js](file:///Users/bytedance/HBuilderXProjects/StudentClubFrontend/api/index.js) 中的接口路径

## 4. 网络连接问题

### 检查方法
1. 检查网络连接
2. 尝试 ping localhost
3. 检查防火墙设置

### 解决方法
- 确保网络连接正常
- 关闭防火墙或添加例外
- 尝试使用 127.0.0.1 代替 localhost

## 5. 微信小程序配置

### 检查方法
1. 在 `manifest.json` 中检查 `mp-weixin` 配置
2. 确认 appid 是否正确
3. 在微信开发者工具中查看网络请求

### 解决方法
```json
{
  "mp-weixin": {
    "appid": "your-appid",
    "setting": {
      "urlCheck": false,
      "es6": false,
      "postmessage": false
    }
  }
}
```

## 调试步骤

### 1. 查看详细日志
现在已添加详细日志，在控制台查看：
- 发起的请求信息
- 请求成功/失败的详细信息
- 错误消息

### 2. 使用浏览器开发者工具
1. 按 F12 打开开发者工具
2. 切换到 Network 标签页
3. 查看请求详情
4. 查看响应状态码和响应内容

### 3. 测试 API 直接访问
使用 curl 或 Postman 测试后端接口：

```bash
# 测试登录接口
curl --location 'http://localhost:8080/api/users/login' \
  --header 'Content-Type: application/json' \
  --data-raw '{
    "username": "admin",
    "password": "admin@123"
  }'
```

## 常见错误及解决

### request:fail
- **原因**：网络请求失败
- **解决**：检查后端服务、网络连接、跨域配置

### net::ERR_CONNECTION_REFUSED
- **原因**：连接被拒绝
- **解决**：检查后端服务是否运行

### net::ERR_NAME_NOT_RESOLVED
- **原因**：域名解析失败
- **解决**：检查 URL 是否正确

### 404 Not Found
- **原因**：接口路径不存在
- **解决**：检查 API 路径是否正确

## 快速测试

### 测试后端是否运行
```bash
# 在终端执行
curl http://localhost:8080
```

### 测试登录接口
```bash
curl -X POST http://localhost:8080/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin@123"}'
```

## 联系支持

如果以上方法都无法解决问题，请提供：
1. 控制台完整错误日志
2. 浏览器 Network 标签页的请求详情
3. 后端服务日志
4. 运行环境（H5/微信小程序）
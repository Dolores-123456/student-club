# API接口修改总结

根据后端API文档，已完成所有接口的修改。

## 修改内容

### 1. 配置文件修改

#### config/index.js
- 添加了 `/api` 前缀
- 完整的API基础路径：`http://localhost:8080/api`

### 2. API接口修改 (api/index.js)

#### 用户相关
- 登录：`POST /users/login`
  - 参数：username, password
  - 返回：token, 用户信息
  
- 注册：`POST /users/register`
  - 参数：username, password, role (默认STUDENT)
  
- 获取用户信息：`GET /users/{userId}`

#### 社团相关
- 创建社团：`POST /clubs`
  - 参数：name, description, president_id
  
- 查询社团列表：`GET /clubs?page={page}&size={size}`
  
- 查询社团详情：`GET /clubs/{id}`
  
- 修改社团：`PUT /clubs/{id}`
  - 参数：name, description, president_id
  
- 解散社团：`POST /clubs/{id}/disband`
  
- 查询社团成员：`GET /clubs/{clubId}/members?page={page}&size={size}`
  
- 添加社团成员：`POST /clubs/{clubId}/join?userId={userId}`
  
- 移除社团成员：`POST /clubs/{clubId}/leave?userId={userId}`
  
- 申请社团：`POST /clubs/{clubId}/apply`
  - 参数：user_id, description
  
- 查询社团申请列表：`GET /clubs/{clubId}/applications?page={page}&size={size}`
  
- 同意社团申请：`POST /clubs/applications/{applicationId}/approve`
  
- 拒绝社团申请：`POST /clubs/applications/{applicationId}/reject`

#### 活动相关
- 发布活动：`POST /activities`
  - 参数：club_id, title, content, start_time, location, audit_status
  
- 查询活动列表：`GET /activities?page={page}&size={size}&club_id={clubId}&status={status}&audit_status={audit_status}`
  
- 查询活动详情：`GET /activities/{id}`
  
- 修改活动：`PUT /activities/{id}`
  - 参数：title, content, start_time, location, audit_status
  
- 归档活动：`POST /activities/{id}/archive`
  
- 报名活动：`POST /activities/{activityId}/signup?user_id={userId}`
  
- 签到活动：`POST /activities/{activityId}/checkin?user_id={userId}`
  
- 查询活动参与者：`GET /activities/{activityId}/registrations?page={page}&size={size}`

### 3. 页面修改

#### 登录页 (pages/login/login.vue)
- 修改登录参数传递方式
- 修改返回数据处理（res.data 而不是 res.data.userInfo）

#### 注册页 (pages/register/register.vue)
- 移除nickname字段
- 添加role字段（默认STUDENT）

#### 社团创建页 (pages/club-create/club-create.vue)
- 移除type字段
- 添加president_id字段（自动获取当前用户ID）
- 移除社团类型选择器

#### 社团编辑页 (pages/club-edit/club-edit.vue)
- 移除type字段
- 添加president_id字段

#### 活动创建页 (pages/activity-create/activity-create.vue)
- description改为content
- clubId改为club_id
- startTime改为start_time
- 移除endTime字段
- 移除maxParticipants字段
- 添加audit_status字段（审核状态选择）

#### 活动编辑页 (pages/activity-edit/activity-edit.vue)
- description改为content
- startTime改为start_time
- 移除endTime字段
- 移除maxParticipants字段
- 添加audit_status字段（审核状态选择）

#### 社团列表页 (pages/clubs/clubs.vue)
- pageNum改为page
- pageSize改为size

#### 活动列表页 (pages/activities/activities.vue)
- pageNum改为page
- pageSize改为size

#### 社团详情页 (pages/club-detail/club-detail.vue)
- 申请社团参数：添加user_id字段
- 成员列表分页：page从0开始
- 申请列表分页：page从0开始
- 移除成员角色显示

#### 活动详情页 (pages/activity-detail/activity-detail.vue)
- 报名参数：改为user_id（通过URL参数）
- 签到参数：改为user_id（通过URL参数）
- 参与者列表分页：page从1开始
- description改为content
- startTime改为start_time
- 移除endTime和maxParticipants显示
- creatorId改为creator_id
- checkedIn改为checked_in
- joinTime改为signup_time

#### 个人中心页 (pages/profile/profile.vue)
- 获取用户信息：需要传递userId参数

### 4. 字段映射

#### 时间戳格式
- 后端使用时间戳（毫秒）
- 前端需要将日期转换为时间戳

#### 分页参数
- page: 页码（从0或1开始，根据接口）
- size: 每页数量

#### 状态字段
- 活动：status (ACTIVE, COMPLETED等)
- 审核状态：audit_status (NOT_REQUIRED, REQUIRED, PASSED, REJECTED)
- 签到状态：checked_in (true/false)

## 测试建议

1. **测试登录**
   - 用户名：admin
   - 密码：admin@123

2. **测试注册**
   - 用户名：任意
   - 密码：任意（至少6位）
   - 角色：自动设置为STUDENT

3. **测试社团功能**
   - 创建社团
   - 查询社团列表
   - 查看社团详情
   - 申请加入社团
   - 管理员同意/拒绝申请
   - 移除成员
   - 解散社团

4. **测试活动功能**
   - 发布活动
   - 查询活动列表
   - 查看活动详情
   - 报名活动
   - 签到活动
   - 查看参与者列表
   - 归档活动

## 注意事项

1. 所有接口都包含 `/api` 前缀
2. 登录后需要保存token到本地存储
3. 请求时需要在header中携带token
4. 时间字段使用时间戳格式
5. 分页参数使用page和size
6. 社团申请需要user_id和description字段
7. 活动报名和签到通过URL参数传递user_id
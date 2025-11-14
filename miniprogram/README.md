# AI教育平台 - 小程序版

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 安装 Markdown 渲染组件

```bash
npm install mp-html
```

### 3. 配置 API 地址

编辑 `utils/api.js`，修改 `BASE_URL`：

```javascript
const BASE_URL = 'https://your-domain.com/api'; // 生产环境
// const BASE_URL = 'http://localhost:8360/api'; // 开发环境（需要配置域名白名单）
```

### 4. 运行项目

#### 方式一：使用 HBuilderX（推荐）

1. 下载 HBuilderX：https://www.dcloud.io/hbuilderx.html
2. 打开项目：文件 -> 打开目录 -> 选择 `miniprogram` 文件夹
3. 运行 -> 运行到小程序模拟器 -> 微信开发者工具

#### 方式二：使用命令行

```bash
# 开发环境
npm run dev:mp-weixin

# 构建生产版本
npm run build:mp-weixin
```

然后使用微信开发者工具打开 `dist/dev/mp-weixin` 目录。

## 微信小程序配置

### 1. 配置域名白名单

在微信公众平台（https://mp.weixin.qq.com）：
1. 登录小程序后台
2. 开发 -> 开发管理 -> 开发设置
3. 服务器域名 -> 配置合法域名
4. 添加你的 API 域名（如：`https://your-domain.com`）

### 2. 配置 AppID

编辑 `manifest.json`，填入你的小程序 AppID：

```json
{
  "mp-weixin": {
    "appid": "你的小程序AppID"
  }
}
```

## 项目结构

```
miniprogram/
├── pages/              # 页面
│   └── index/         # 首页
│       └── index.vue
├── utils/             # 工具函数
│   └── api.js         # API 封装
├── static/            # 静态资源
├── App.vue            # 应用入口
├── main.js            # 入口文件
├── manifest.json      # 配置文件
├── pages.json         # 页面配置
└── package.json       # 依赖配置
```

## 主要功能

- ✅ 题目讲解
- ✅ 生成练习题
- ✅ 答案解析
- ✅ 作文批改
- ✅ 数学过程评分

## 注意事项

1. **域名配置**：小程序必须配置合法域名才能访问 API
2. **文件大小**：单个包不能超过 2MB，总包不能超过 20MB
3. **样式限制**：部分 CSS 属性在小程序中不支持
4. **网络请求**：必须使用 HTTPS（生产环境）

## 部署流程

1. 构建项目：`npm run build:mp-weixin`
2. 使用微信开发者工具打开 `dist/build/mp-weixin`
3. 上传代码：工具 -> 上传
4. 在微信公众平台提交审核

## 技术支持

- uni-app 文档：https://uniapp.dcloud.net.cn/
- mp-html 文档：https://github.com/jin-yufeng/mp-html


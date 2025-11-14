# 小程序开发指南

## 方案选择

推荐使用 **uni-app**，原因：
- ✅ 一套代码，多端运行（微信、支付宝、抖音、H5等）
- ✅ 基于 Vue 3 语法，迁移成本低
- ✅ 丰富的 UI 组件库（uView UI）
- ✅ 完善的文档和社区支持

## 项目结构

```
miniprogram/
├── pages/              # 页面
│   └── index/         # 首页
├── components/         # 组件
├── utils/             # 工具函数
│   └── api.js         # API 封装
├── static/            # 静态资源
├── App.vue            # 应用入口
├── main.js            # 入口文件
├── manifest.json      # 配置文件
└── pages.json         # 页面配置
```

## 快速开始

### 1. 安装 HBuilderX 或使用 Vue CLI

**方式一：使用 HBuilderX（推荐）**
1. 下载 HBuilderX：https://www.dcloud.io/hbuilderx.html
2. 新建 uni-app 项目
3. 选择 Vue 3 模板

**方式二：使用 Vue CLI**
```bash
npm install -g @vue/cli
vue create -p dcloudio/uni-preset-vue miniprogram
```

### 2. 安装依赖

```bash
cd miniprogram
npm install
```

### 3. 配置 API 地址

在 `utils/api.js` 中配置后端 API 地址：
```javascript
const BASE_URL = 'https://your-domain.com/api'; // 生产环境
// const BASE_URL = 'http://localhost:8360/api'; // 开发环境
```

### 4. 运行项目

- **微信小程序**：使用微信开发者工具打开 `dist/dev/mp-weixin`
- **H5**：`npm run dev:h5`
- **其他平台**：参考 uni-app 文档

## 主要改动点

### 1. 网络请求
- 使用 `uni.request` 替代 `axios`
- 需要配置域名白名单（小程序后台）

### 2. UI 组件
- 使用 `uView UI` 替代 `Element Plus`
- 或使用 uni-app 内置组件

### 3. 路由
- 使用 `uni.navigateTo` 等 API
- 或使用 uni-simple-router

### 4. Markdown 渲染
- 使用 `mp-html` 组件渲染 Markdown
- 安装：`npm install mp-html`
- 在 `pages.json` 中配置 easycom：
```json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^mp-html": "mp-html/components/mp-html/mp-html"
    }
  }
}
```

## 注意事项

1. **域名配置**：小程序需要在后台配置合法域名
2. **文件大小**：单个包不能超过 2MB
3. **样式限制**：部分 CSS 属性不支持
4. **生命周期**：使用 uni-app 的生命周期

## 部署

1. 构建：`npm run build:mp-weixin`
2. 使用微信开发者工具上传
3. 在微信公众平台提交审核


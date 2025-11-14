# 项目结构说明

## 目录结构

```
ai教育/
├── src/                          # ThinkJS后端代码
│   ├── config/                   # 配置文件
│   │   ├── adapter.js           # 数据库和缓存适配器
│   │   ├── config.js            # 主配置文件
│   │   └── middleware.js        # 中间件配置
│   ├── controller/               # 控制器
│   │   └── api/                 # API控制器
│   │       ├── base.js          # 基础控制器
│   │       ├── question.js      # 题目相关API
│   │       ├── exercise.js      # 练习题API
│   │       ├── essay.js         # 作文API
│   │       └── math.js          # 数学评分API
│   ├── model/                    # 数据模型
│   │   ├── question.js          # 题目模型
│   │   ├── answer.js            # 答案模型
│   │   ├── essay.js             # 作文模型
│   │   └── api_log.js           # API日志模型
│   └── common/                   # 公共代码
│       └── service/             # 服务层
│           └── aiService.js      # AI服务（调用GPT/DeepSeek）
├── frontend/                     # Vue前端代码
│   ├── src/
│   │   ├── api/                 # API调用封装
│   │   │   └── index.js
│   │   ├── views/               # 页面组件
│   │   │   └── Home.vue        # 主页面（包含所有功能）
│   │   ├── router/              # 路由配置
│   │   │   └── index.js
│   │   ├── App.vue             # 根组件
│   │   ├── main.js             # 入口文件
│   │   └── style.css           # 全局样式
│   ├── index.html               # HTML模板
│   ├── vite.config.js          # Vite配置
│   └── package.json             # 前端依赖
├── database/                     # 数据库脚本
│   └── schema.sql               # 数据库结构
├── runtime/                      # 运行时文件（自动生成）
│   ├── cache/                   # 缓存文件
│   └── logs/                    # 日志文件
├── .env                         # 环境变量（需自己创建）
├── .env.example                 # 环境变量示例
├── .gitignore                   # Git忽略文件
├── package.json                 # 后端依赖
├── development.js               # 开发环境启动文件
├── production.js                # 生产环境启动文件
├── README.md                    # 项目说明
├── QUICKSTART.md                # 快速开始指南
├── DEPLOY.md                    # 部署指南
└── PROJECT_STRUCTURE.md         # 本文件

```

## 核心文件说明

### 后端核心

1. **src/common/service/aiService.js**
   - AI服务核心类
   - 封装GPT/DeepSeek API调用
   - 提供5个主要功能方法

2. **src/controller/api/**
   - 所有API接口控制器
   - 处理请求、调用服务、返回响应

3. **src/config/adapter.js**
   - 数据库连接配置
   - 使用MySQL存储数据

### 前端核心

1. **frontend/src/views/Home.vue**
   - 主页面组件
   - 包含5个功能标签页
   - 使用Element Plus UI组件

2. **frontend/src/api/index.js**
   - API调用封装
   - 统一处理HTTP请求

## 数据流

```
用户操作 → Vue前端 → API请求 → ThinkJS控制器 → AI服务 → GPT/DeepSeek API
                                                      ↓
                                              数据库存储 ← 返回结果
                                                      ↓
                                              前端展示
```

## 功能模块

### 1. 题目讲解
- 前端：`Home.vue` - explain标签页
- 后端：`question.js` - explainAction
- AI：`aiService.js` - explainQuestion

### 2. 生成练习题
- 前端：`Home.vue` - exercise标签页
- 后端：`exercise.js` - generateAction
- AI：`aiService.js` - generateExercises

### 3. 答案解析
- 前端：`Home.vue` - answer标签页
- 后端：`question.js` - answerAction
- AI：`aiService.js` - analyzeAnswer

### 4. 作文批改
- 前端：`Home.vue` - essay标签页
- 后端：`essay.js` - gradeAction
- AI：`aiService.js` - gradeEssay

### 5. 数学过程评分
- 前端：`Home.vue` - math标签页
- 后端：`math.js` - scoreAction
- AI：`aiService.js` - scoreMathSteps

## 数据库表

- `users` - 用户表（预留）
- `questions` - 题目记录表
- `answers` - 答案记录表
- `essays` - 作文记录表
- `api_logs` - API调用记录表（用于统计成本）

## 扩展建议

1. **用户系统**：完善用户注册、登录、权限管理
2. **支付系统**：集成支付接口，实现收费功能
3. **历史记录**：查看历史题目、作文等
4. **导出功能**：导出练习题、批改结果等
5. **移动端**：开发小程序版本


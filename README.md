# AI教育平台 - MVP版本

快速上线的AI教育平台，支持题目讲解、生成练习题、答案解析、作文批改、数学过程评分等功能。

## 技术栈

- **前端**: Vue 3 + Vite
- **后端**: ThinkJS 3.x
- **数据库**: MySQL
- **AI模型**: GPT / DeepSeek API

## 功能特性

✔ 题目讲解  
✔ 生成练习题  
✔ 答案解析  
✔ 作文批改  
✔ 数学过程评分（简单版）

## 快速开始

### 1. 安装依赖

```bash
# 后端
npm install

# 前端
cd frontend
npm install
```

### 2. 配置数据库

创建MySQL数据库，导入 `database/schema.sql`

### 3. 配置环境变量

复制 `.env.example` 为 `.env`，填入：
- 数据库连接信息
- GPT/DeepSeek API密钥

### 4. 启动服务

```bash
# 后端
npm run dev

# 前端
cd frontend
npm run dev
```

## 项目结构

```
.
├── src/              # ThinkJS后端代码
├── frontend/         # Vue前端代码
├── database/         # 数据库脚本
└── README.md
```

## API文档

### 题目讲解
POST `/api/question/explain`
```json
{
  "question": "题目内容",
  "subject": "数学"
}
```

### 生成练习题
POST `/api/exercise/generate`
```json
{
  "subject": "数学",
  "grade": "初中",
  "difficulty": "中等",
  "count": 5
}
```

### 答案解析
POST `/api/question/answer`
```json
{
  "question": "题目内容",
  "answer": "学生答案"
}
```

### 作文批改
POST `/api/essay/grade`
```json
{
  "essay": "作文内容",
  "topic": "作文题目"
}
```

### 数学过程评分
POST `/api/math/score`
```json
{
  "steps": ["步骤1", "步骤2"],
  "final_answer": "最终答案"
}
```

## 部署

1. 配置生产环境变量
2. 构建前端：`cd frontend && npm run build`
3. 启动后端：`npm start`

## 成本说明

- 使用GPT/DeepSeek API，按调用次数计费
- 数据库使用MySQL，可自建或使用云服务
- 适合MVP快速验证商业模式


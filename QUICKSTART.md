# 快速开始指南

## 5分钟快速启动

### 1. 克隆/下载项目
```bash
cd ai教育
```

### 2. 安装后端依赖
```bash
npm install
```

### 3. 安装前端依赖
```bash
cd frontend
npm install
cd ..
```

### 4. 配置数据库
```bash
# 登录MySQL
mysql -u root -p

# 执行SQL文件
source database/schema.sql
```

### 5. 配置环境变量
创建 `.env` 文件（参考 `.env.example`）：
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_DATABASE=ai_education

# 必须配置以下之一
DEEPSEEK_API_KEY=your_deepseek_key
# 或
OPENAI_API_KEY=your_openai_key

AI_PROVIDER=deepseek
```

### 6. 启动服务

**开发模式（推荐）：**

打开两个终端：

终端1 - 后端：
```bash
npm run dev
```

终端2 - 前端：
```bash
cd frontend
npm run dev
```

### 7. 访问应用
打开浏览器访问：http://localhost:3000

## 功能测试

1. **题目讲解**：输入一道数学题，查看AI讲解
2. **生成练习题**：选择科目、年级、难度，生成练习题
3. **答案解析**：输入题目和学生答案，查看分析
4. **作文批改**：输入作文内容，查看批改结果
5. **数学过程评分**：输入解题步骤，查看评分

## 常见问题

**Q: 后端启动失败？**
- 检查MySQL是否运行
- 确认 `.env` 配置正确
- 查看错误日志

**Q: API调用失败？**
- 确认API密钥正确
- 检查网络连接
- 查看后端控制台日志

**Q: 前端无法连接后端？**
- 确认后端运行在 8360 端口
- 检查浏览器控制台错误

## 下一步

- 查看 `DEPLOY.md` 了解生产部署
- 查看 `README.md` 了解完整功能
- 根据需要调整AI提示词优化效果


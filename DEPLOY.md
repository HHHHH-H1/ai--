# 部署指南

## 快速启动（1-2天上线）

### 第一步：环境准备

1. **安装Node.js** (v14+)
   ```bash
   node -v
   npm -v
   ```

2. **安装MySQL** (5.7+)
   ```bash
   # 确保MySQL服务运行
   mysql --version
   ```

### 第二步：数据库设置

1. 创建数据库并导入结构：
   ```bash
   mysql -u root -p < database/schema.sql
   ```

2. 或手动执行SQL文件中的语句

### 第三步：配置环境变量

1. 复制环境变量模板：
   ```bash
   # Windows
   copy .env.example .env
   
   # Linux/Mac
   cp .env.example .env
   ```

2. 编辑 `.env` 文件，填入：
   - 数据库连接信息
   - **必须**：GPT或DeepSeek API密钥

### 第四步：安装依赖

```bash
# 后端依赖
npm install

# 前端依赖
cd frontend
npm install
cd ..
```

### 第五步：启动服务

**开发环境：**

```bash
# 终端1：启动后端
npm run dev

# 终端2：启动前端
cd frontend
npm run dev
```

访问：http://localhost:3000

**生产环境：**

```bash
# 构建前端
cd frontend
npm run build
cd ..

# 启动后端
npm start
```

## API密钥获取

### DeepSeek（推荐，成本更低）
1. 访问 https://platform.deepseek.com
2. 注册账号并获取API Key
3. 在 `.env` 中设置：
   ```
   DEEPSEEK_API_KEY=your_key_here
   AI_PROVIDER=deepseek
   ```

### OpenAI GPT
1. 访问 https://platform.openai.com
2. 获取API Key
3. 在 `.env` 中设置：
   ```
   OPENAI_API_KEY=your_key_here
   AI_PROVIDER=openai
   ```

## 成本估算

- **DeepSeek**: 约 $0.001/1K tokens（比GPT便宜10倍）
- **GPT-3.5**: 约 $0.002/1K tokens
- 平均每次调用：500-2000 tokens
- **预计成本**：每1000次调用约 $1-2（DeepSeek）

## 常见问题

### 1. 数据库连接失败
- 检查MySQL服务是否运行
- 确认 `.env` 中的数据库配置正确
- 检查数据库用户权限

### 2. API调用失败
- 确认API密钥正确
- 检查网络连接
- 查看后端日志：`runtime/logs/`

### 3. 前端无法连接后端
- 确认后端服务运行在 8360 端口
- 检查 `frontend/vite.config.js` 中的代理配置

## 生产部署建议

1. **使用PM2管理进程**：
   ```bash
   npm install -g pm2
   pm2 start production.js --name ai-education
   ```

2. **使用Nginx反向代理**：
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location /api {
           proxy_pass http://localhost:8360;
       }
       
       location / {
           root /path/to/frontend/dist;
           try_files $uri $uri/ /index.html;
       }
   }
   ```

3. **配置HTTPS**（使用Let's Encrypt）

4. **数据库备份**：定期备份MySQL数据

## 性能优化

- 启用Redis缓存（可选）
- 使用CDN加速静态资源
- 配置API限流（防止滥用）


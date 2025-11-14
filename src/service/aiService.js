const axios = require('axios');

// 加载环境变量
require('dotenv').config();

/**
 * AI服务 - 调用GPT或DeepSeek API
 */
class AiService {
    constructor() {
        this.apiKey = process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY;
        this.baseURL = process.env.DEEPSEEK_BASE_URL || process.env.OPENAI_BASE_URL || 'https://api.deepseek.com/v1';
        this.provider = process.env.AI_PROVIDER || 'deepseek';
        this.model = this.provider === 'deepseek' ? 'deepseek-chat' : 'gpt-3.5-turbo';

        // 延迟检查 logger，避免初始化时 think 未定义
        if (!this.apiKey && typeof think !== 'undefined' && think.logger) {
            think.logger.warn('警告：未配置AI API密钥，请设置DEEPSEEK_API_KEY或OPENAI_API_KEY');
        }
    }

    /**
     * 调用AI API（带重试机制）
     */
    async callAPI(messages, options = {}) {
        const maxRetries = options.maxRetries || 3;
        const retryDelay = options.retryDelay || 1000; // 1秒
        let lastError;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                const response = await axios.post(
                    `${this.baseURL}/chat/completions`,
                    {
                        model: this.model,
                        messages: messages,
                        temperature: options.temperature || 0.7,
                        max_tokens: options.max_tokens || 2000
                    },
                    {
                        headers: {
                            'Authorization': `Bearer ${this.apiKey}`,
                            'Content-Type': 'application/json'
                        },
                        timeout: options.timeout || 60000, // 60秒超时
                        // 添加重试和连接配置
                        validateStatus: function(status) {
                            return status >= 200 && status < 500; // 只对5xx错误重试
                        },
                        // 防止连接重置
                        httpAgent: new (require('http').Agent)({
                            keepAlive: true,
                            keepAliveMsecs: 30000,
                            maxSockets: 50,
                            maxFreeSockets: 10,
                            timeout: 60000
                        }),
                        httpsAgent: new (require('https').Agent)({
                            keepAlive: true,
                            keepAliveMsecs: 30000,
                            maxSockets: 50,
                            maxFreeSockets: 10,
                            timeout: 60000
                        })
                    }
                );

                // 检查响应状态
                if (response.status >= 400) {
                    throw new Error(`API返回错误: ${response.status} - ${JSON.stringify(response.data)}`);
                }

                const result = response.data;

                // 验证响应数据
                if (!result.choices || !result.choices[0] || !result.choices[0].message) {
                    throw new Error('API响应格式错误: 缺少choices或message');
                }

                return {
                    content: result.choices[0].message.content,
                    tokens: result.usage?.total_tokens || 0,
                    prompt_tokens: result.usage?.prompt_tokens || 0,
                    completion_tokens: result.usage?.completion_tokens || 0
                };
            } catch (error) {
                lastError = error;

                // 判断是否应该重试
                const shouldRetry =
                    attempt < maxRetries && (
                        error.code === 'ECONNRESET' ||
                        error.code === 'ETIMEDOUT' ||
                        error.code === 'ENOTFOUND' ||
                        error.code === 'ECONNREFUSED' ||
                        (error.response && error.response.status >= 500)
                    );

                if (shouldRetry) {
                    const delay = retryDelay * attempt; // 指数退避
                    if (typeof think !== 'undefined' && think.logger) {
                        think.logger.warn(`AI API调用失败（尝试 ${attempt}/${maxRetries}），${delay}ms后重试:`, error.message);
                    }
                    await new Promise(resolve => setTimeout(resolve, delay));
                    continue;
                } else {
                    // 不应该重试或已达到最大重试次数
                    break;
                }
            }
        }

        // 所有重试都失败了
        const errorMessage = lastError.response?.data
            ? JSON.stringify(lastError.response.data)
            : lastError.message;

        if (typeof think !== 'undefined' && think.logger) {
            think.logger.error('AI API调用失败（已重试）:', errorMessage);
        }

        throw new Error(`AI API调用失败: ${errorMessage}`);
    }

    /**
     * 题目讲解
     */
    async explainQuestion(question, subject = '') {
        const prompt = `你是一位经验丰富的${subject || ''}老师。请详细讲解以下题目，使用清晰的 Markdown 格式输出：

**题目：**
${question}

请按照以下格式提供讲解（使用 Markdown 格式，包含标题、列表、代码块等）：

## 📝 题目分析

[对题目的理解、关键信息提取、题目类型等]

---

## 💡 解题思路

[整体解题思路、方法选择、关键步骤概述]

---

## 📋 详细步骤

### 步骤1：[步骤名称]
[详细说明]

**公式示例：**
- 行内公式：使用单个美元符号，如 $v = \sqrt{2gh}$
- 块级公式：使用双美元符号，如：
  $$
  h = L \cdot \sin\theta
  $$

\`\`\`
[相关公式或计算过程]
\`\`\`

### 步骤2：[步骤名称]
[详细说明]

...

---

## 🔑 关键知识点

1. **[知识点1]：** [说明]
   - 子要点1
   - 子要点2
2. **[知识点2]：** [说明]
   - 子要点1
   - 子要点2
...

**注意：** 如果知识点下有子项，请使用嵌套列表格式（缩进2个空格）

---

## ✅ 最终答案

[答案]

---

**重要提示：**
- 数学公式必须使用标准 LaTeX 格式，不要使用方括号或圆括号：
  - 行内公式：使用单个美元符号包裹，如 $E = mc^2$ 或 $v = \sqrt{2gh}$ 或 $L = 10 \text{ m}$
  - 块级公式：使用双美元符号包裹，如：
    $$
    h = L \cdot \sin\theta = 10 \cdot \sin 30^\circ = 5 \text{ m}
    $$
- 绝对不要使用以下格式：
  - ❌ 不要使用 `[公式]` 格式
  - ❌ 不要使用 `(公式)` 格式
  - ✅ 只使用 `$公式$` 或 `$$公式$$` 格式
- 确保所有数学公式都使用正确的 LaTeX 语法
- 使用 Markdown 语法（标题、列表、代码块、加粗等）来美化内容

请确保输出格式清晰、易读。`;

        const messages = [
            { role: 'system', content: '你是一位专业的教师，擅长用通俗易懂的方式讲解题目。请使用清晰的 Markdown 格式输出，确保内容结构化和易读。数学公式必须使用标准 LaTeX 格式（$公式$ 或 $$公式$$），绝对不要使用方括号 [公式] 或圆括号 (公式) 格式。美元符号必须紧贴公式内容，不能有空格（如 $mg$ 正确，$mg $ 错误）。如果列表项下有子项，请使用嵌套列表格式（缩进2个空格）。' },
            { role: 'user', content: prompt }
        ];

        return await this.callAPI(messages, { max_tokens: 2500 });
    }

    /**
     * 生成练习题
     */
    async generateExercises(subject, grade, difficulty, count = 5) {
        const prompt = `请生成${count}道${subject}科目的${grade}年级${difficulty}难度的练习题，使用清晰的 Markdown 格式输出。

**要求：**
1. 题目要有代表性
2. 难度适中
3. 格式清晰
4. 每道题单独列出

请按以下格式输出（使用 Markdown）：

## 📚 练习题

### 题目1
[题目内容]

---

### 题目2
[题目内容]

---

...（继续其他题目）

---

**提示：** 请确保每道题目格式清晰，使用 Markdown 语法美化内容。`;

        const messages = [
            { role: 'system', content: '你是一位专业的出题老师，擅长根据要求生成高质量的练习题。请使用清晰的 Markdown 格式输出。' },
            { role: 'user', content: prompt }
        ];

        return await this.callAPI(messages, { max_tokens: 3000 });
    }

    /**
     * 答案解析
     */
    async analyzeAnswer(question, userAnswer) {
        const prompt = `请分析以下题目的学生答案，并使用清晰的 Markdown 格式输出：

**题目：**
${question}

**学生答案：**
${userAnswer}

请按照以下格式提供分析结果（使用 Markdown 格式，包含标题、列表、代码块等）：

## 📊 答案判断

**是否正确：** [正确/不正确/部分正确]

[简要说明]

---

## ❌ 错误分析

（如果答案不正确，请列出以下内容）

### 主要错误点：
1. [错误点1]
2. [错误点2]
...

### 具体问题：
- [问题描述1]
- [问题描述2]
...

---

## ✅ 正确解题思路

### 解题步骤：

**步骤1：** [步骤描述]

**公式：** 使用 LaTeX 格式，行内公式用 $...$，块级公式用 $$...$$

\`\`\`
[相关公式或计算过程]
\`\`\`

**步骤2：** [步骤描述]
...

### 最终答案：
[正确答案]

---

## 💡 改进建议

1. **理解方面：** [建议]
2. **方法方面：** [建议]
3. **答题规范：** [建议]
4. **检查方法：** [建议]

---

**重要提示：** 
- 如果某个列表项下有子项，请使用嵌套列表格式（缩进2个空格或1个Tab）
- 例如：
  1. 主项1
     - 子项1.1
     - 子项1.2
  2. 主项2
     - 子项2.1
     - 子项2.2

**重要提示：**
- 数学公式必须使用标准 LaTeX 格式，不要使用方括号或圆括号：
  - 行内公式：使用单个美元符号包裹，如 $E = mc^2$ 或 $v = \sqrt{2gh}$ 或 $L = 10 \text{ m}$
  - 块级公式：使用双美元符号包裹，如：
    $$
    h = L \cdot \sin\theta = 10 \cdot \sin 30^\circ = 5 \text{ m}
    $$
- 绝对不要使用以下格式：
  - ❌ 不要使用 `[公式]` 格式
  - ❌ 不要使用 `(公式)` 格式
  - ❌ 不要在美元符号和公式内容之间有空格，如 `$mg $` 是错误的，应该是 `$mg$`
  - ✅ 只使用 `$公式$` 或 `$$公式$$` 格式，确保美元符号紧贴公式内容，没有多余空格
- 公式格式要求：
  - 行内公式：`$公式内容$`（美元符号和公式内容之间不能有空格）
  - 块级公式：`$$公式内容$$`（美元符号和公式内容之间不能有空格）
  - 公式内容首尾不能有多余空格
- 确保所有数学公式都使用正确的 LaTeX 语法
- 使用 Markdown 语法（标题、列表、代码块、加粗等）来美化内容

请确保输出格式清晰、易读。`;

        const messages = [
            { role: 'system', content: '你是一位专业的教师，擅长分析学生答案并给出改进建议。请使用清晰的 Markdown 格式输出，确保内容结构化和易读。数学公式必须使用标准 LaTeX 格式（$公式$ 或 $$公式$$），绝对不要使用方括号 [公式] 或圆括号 (公式) 格式。美元符号必须紧贴公式内容，不能有空格（如 $mg$ 正确，$mg $ 错误）。如果列表项下有子项，请使用嵌套列表格式（缩进2个空格）。' },
            { role: 'user', content: prompt }
        ];

        return await this.callAPI(messages, { max_tokens: 2500 });
    }

    /**
     * 作文批改
     */
    async gradeEssay(essay, topic = '') {
        const prompt = `请批改以下作文${topic ? `（题目：${topic}）` : ''}，使用清晰的 Markdown 格式输出：

**作文内容：**
${essay}

请按照以下格式提供批改结果（使用 Markdown 格式）：

## 📊 评分总览

**总分：** [分数]/100分

**各项得分：**
- 内容完整性：[分数]/30分
- 语言表达：[分数]/30分
- 结构逻辑：[分数]/20分
- 创新性：[分数]/20分

---

## ✨ 优点

1. [优点1]
2. [优点2]
...

---

## ⚠️ 需要改进的地方

1. [改进点1]
2. [改进点2]
...

---

## 📝 详细评语

[详细的评语内容，包括对作文的整体评价]

---

## 💡 修改建议

1. **[建议1]：** [具体建议]
2. **[建议2]：** [具体建议]
...

---

**重要提示：**
- 数学公式请使用标准 LaTeX 格式（$...$ 或 $$...$$），不要使用方括号格式
- 使用 Markdown 语法（标题、列表、加粗等）来美化内容

请确保输出格式清晰、易读。`;

        const messages = [
            { role: 'system', content: '你是一位专业的语文老师，擅长批改作文并给出建设性意见。请使用清晰的 Markdown 格式输出，确保内容结构化和易读。数学公式必须使用标准 LaTeX 格式（$公式$ 或 $$公式$$），绝对不要使用方括号 [公式] 或圆括号 (公式) 格式。美元符号必须紧贴公式内容，不能有空格（如 $mg$ 正确，$mg $ 错误）。' },
            { role: 'user', content: prompt }
        ];

        return await this.callAPI(messages, { max_tokens: 2500 });
    }

    /**
     * 数学过程评分
     */
    async scoreMathSteps(steps, finalAnswer) {
        const prompt = `请评估以下数学解题过程，使用清晰的 Markdown 格式输出：

**解题步骤：**
${steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}

**最终答案：** ${finalAnswer}

请按照以下格式提供评估结果（使用 Markdown 格式）：

## 📊 评分总览

**总分：** [分数]/100分

---

## ✅ 步骤评估

### 步骤1：[评估结果]
[详细评估]

### 步骤2：[评估结果]
[详细评估]

...（继续其他步骤）

---

## 🔍 详细分析

### 逻辑清晰度
[评估逻辑是否清晰]

### 步骤完整性
[评估是否有遗漏步骤]

### 答案正确性
[评估最终答案是否正确]

---

## 💡 改进建议

1. **[建议1]：** [具体建议]
2. **[建议2]：** [具体建议]
...

---

**重要提示：**
- 数学公式必须使用标准 LaTeX 格式，不要使用方括号或圆括号：
  - 行内公式：使用单个美元符号包裹，如 $E = mc^2$ 或 $v = \sqrt{2gh}$ 或 $L = 10 \text{ m}$
  - 块级公式：使用双美元符号包裹，如：
    $$
    h = L \cdot \sin\theta = 10 \cdot \sin 30^\circ = 5 \text{ m}
    $$
- 绝对不要使用以下格式：
  - ❌ 不要使用 `[公式]` 格式
  - ❌ 不要使用 `(公式)` 格式
  - ❌ 不要在美元符号和公式内容之间有空格，如 `$mg $` 是错误的，应该是 `$mg$`
  - ✅ 只使用 `$公式$` 或 `$$公式$$` 格式，确保美元符号紧贴公式内容，没有多余空格
- 公式格式要求：
  - 行内公式：`$公式内容$`（美元符号和公式内容之间不能有空格）
  - 块级公式：`$$公式内容$$`（美元符号和公式内容之间不能有空格）
  - 公式内容首尾不能有多余空格
- 确保所有数学公式都使用正确的 LaTeX 语法
- 使用 Markdown 语法（标题、列表、代码块、加粗等）来美化内容

请确保输出格式清晰、易读。`;

        const messages = [
            { role: 'system', content: '你是一位专业的数学老师，擅长评估解题过程的正确性和逻辑性。请使用清晰的 Markdown 格式输出，确保内容结构化和易读。数学公式必须使用标准 LaTeX 格式（$公式$ 或 $$公式$$），绝对不要使用方括号 [公式] 或圆括号 (公式) 格式。美元符号必须紧贴公式内容，不能有空格（如 $mg$ 正确，$mg $ 错误）。' },
            { role: 'user', content: prompt }
        ];

        return await this.callAPI(messages, { max_tokens: 2500 });
    }
}

module.exports = AiService;


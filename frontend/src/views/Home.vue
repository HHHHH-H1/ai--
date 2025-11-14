<template>
  <div class="home">
    <el-tabs v-model="activeTab" type="border-card" class="custom-tabs">
      <!-- 题目讲解 -->
      <el-tab-pane label="📚 题目讲解" name="explain">
        <el-card class="feature-card">
          <template #header>
            <div class="card-header">
              <span class="card-icon">📚</span>
              <span class="card-title">题目讲解</span>
            </div>
          </template>
          <el-form :model="explainForm" label-width="100px">
            <el-form-item label="科目">
              <el-select v-model="explainForm.subject" placeholder="选择科目" style="width: 200px">
                <el-option label="数学" value="数学" />
                <el-option label="语文" value="语文" />
                <el-option label="英语" value="英语" />
                <el-option label="物理" value="物理" />
                <el-option label="化学" value="化学" />
              </el-select>
            </el-form-item>
            <el-form-item label="题目内容">
              <el-input
                v-model="explainForm.question"
                type="textarea"
                :rows="5"
                placeholder="请输入题目内容..."
              />
            </el-form-item>
            <el-form-item>
              <el-button 
                type="primary" 
                @click="handleExplain" 
                :loading="explainLoading"
                class="action-button"
                size="large"
              >
                <span v-if="!explainLoading">🚀 开始讲解</span>
                <span v-else>正在生成...</span>
              </el-button>
            </el-form-item>
          </el-form>
          <el-divider />
          <div v-if="explainResult" class="result-box">
            <h3>讲解结果：</h3>
            <div class="result-content" v-html="formatText(explainResult)"></div>
          </div>
        </el-card>
      </el-tab-pane>

      <!-- 生成练习题 -->
      <el-tab-pane label="✏️ 生成练习题" name="exercise">
        <el-card class="feature-card">
          <template #header>
            <div class="card-header">
              <span class="card-icon">✏️</span>
              <span class="card-title">生成练习题</span>
            </div>
          </template>
          <el-form :model="exerciseForm" label-width="100px">
            <el-form-item label="科目">
              <el-select v-model="exerciseForm.subject" placeholder="选择科目" style="width: 200px">
                <el-option label="数学" value="数学" />
                <el-option label="语文" value="语文" />
                <el-option label="英语" value="英语" />
                <el-option label="物理" value="物理" />
                <el-option label="化学" value="化学" />
              </el-select>
            </el-form-item>
            <el-form-item label="年级">
              <el-select v-model="exerciseForm.grade" placeholder="选择年级" style="width: 200px">
                <el-option label="小学" value="小学" />
                <el-option label="初中" value="初中" />
                <el-option label="高中" value="高中" />
              </el-select>
            </el-form-item>
            <el-form-item label="难度">
              <el-select v-model="exerciseForm.difficulty" placeholder="选择难度" style="width: 200px">
                <el-option label="简单" value="简单" />
                <el-option label="中等" value="中等" />
                <el-option label="困难" value="困难" />
              </el-select>
            </el-form-item>
            <el-form-item label="题目数量">
              <el-input-number v-model="exerciseForm.count" :min="1" :max="10" />
            </el-form-item>
            <el-form-item>
              <el-button 
                type="primary" 
                @click="handleGenerate" 
                :loading="exerciseLoading"
                class="action-button"
                size="large"
              >
                <span v-if="!exerciseLoading">✨ 生成练习题</span>
                <span v-else>正在生成...</span>
              </el-button>
            </el-form-item>
          </el-form>
          <el-divider />
          <div v-if="exerciseResult" class="result-box">
            <h3>生成的练习题：</h3>
            <div class="result-content" v-html="formatText(exerciseResult)"></div>
          </div>
        </el-card>
      </el-tab-pane>

      <!-- 答案解析 -->
      <el-tab-pane label="🔍 答案解析" name="answer">
        <el-card class="feature-card">
          <template #header>
            <div class="card-header">
              <span class="card-icon">🔍</span>
              <span class="card-title">答案解析</span>
            </div>
          </template>
          <el-form :model="answerForm" label-width="100px">
            <el-form-item label="题目内容">
              <el-input
                v-model="answerForm.question"
                type="textarea"
                :rows="3"
                placeholder="请输入题目内容..."
              />
            </el-form-item>
            <el-form-item label="学生答案">
              <el-input
                v-model="answerForm.answer"
                type="textarea"
                :rows="5"
                placeholder="请输入学生答案..."
              />
            </el-form-item>
            <el-form-item>
              <el-button 
                type="primary" 
                @click="handleAnalyze" 
                :loading="answerLoading"
                class="action-button"
                size="large"
              >
                <span v-if="!answerLoading">📊 分析答案</span>
                <span v-else>正在分析...</span>
              </el-button>
            </el-form-item>
          </el-form>
          <el-divider />
          <div v-if="answerResult" class="result-box">
            <h3>分析结果：</h3>
            <div class="result-content" v-html="formatText(answerResult)"></div>
          </div>
        </el-card>
      </el-tab-pane>

      <!-- 作文批改 -->
      <el-tab-pane label="📝 作文批改" name="essay">
        <el-card class="feature-card">
          <template #header>
            <div class="card-header">
              <span class="card-icon">📝</span>
              <span class="card-title">作文批改</span>
            </div>
          </template>
          <el-form :model="essayForm" label-width="100px">
            <el-form-item label="作文题目">
              <el-input v-model="essayForm.topic" placeholder="请输入作文题目（可选）" />
            </el-form-item>
            <el-form-item label="作文内容">
              <el-input
                v-model="essayForm.essay"
                type="textarea"
                :rows="10"
                placeholder="请输入作文内容..."
              />
            </el-form-item>
            <el-form-item>
              <el-button 
                type="primary" 
                @click="handleGradeEssay" 
                :loading="essayLoading"
                class="action-button"
                size="large"
              >
                <span v-if="!essayLoading">✅ 批改作文</span>
                <span v-else>正在批改...</span>
              </el-button>
            </el-form-item>
          </el-form>
          <el-divider />
          <div v-if="essayResult" class="result-box">
            <h3>批改结果：</h3>
            <div class="result-content" v-html="formatText(essayResult.feedback)"></div>
            <div v-if="essayResult.score" class="score-box">
              <el-tag type="success" size="large">得分：{{ essayResult.score }}分</el-tag>
            </div>
          </div>
        </el-card>
      </el-tab-pane>

      <!-- 数学过程评分 -->
      <el-tab-pane label="🔢 数学过程评分" name="math">
        <el-card class="feature-card">
          <template #header>
            <div class="card-header">
              <span class="card-icon">🔢</span>
              <span class="card-title">数学过程评分</span>
            </div>
          </template>
          <el-form :model="mathForm" label-width="100px">
            <el-form-item label="解题步骤">
              <div v-for="(step, index) in mathForm.steps" :key="index" class="step-item">
                <el-input
                  v-model="mathForm.steps[index]"
                  :placeholder="`步骤 ${index + 1}`"
                  style="margin-bottom: 10px"
                />
              </div>
              <el-button size="small" @click="addStep">添加步骤</el-button>
              <el-button size="small" @click="removeStep" :disabled="mathForm.steps.length <= 1">
                删除步骤
              </el-button>
            </el-form-item>
            <el-form-item label="最终答案">
              <el-input v-model="mathForm.final_answer" placeholder="请输入最终答案" />
            </el-form-item>
            <el-form-item>
              <el-button 
                type="primary" 
                @click="handleScoreMath" 
                :loading="mathLoading"
                class="action-button"
                size="large"
              >
                <span v-if="!mathLoading">⭐ 开始评分</span>
                <span v-else>正在评分...</span>
              </el-button>
            </el-form-item>
          </el-form>
          <el-divider />
          <div v-if="mathResult" class="result-box">
            <h3>评分结果：</h3>
            <div class="result-content" v-html="formatText(mathResult.evaluation)"></div>
            <div v-if="mathResult.score" class="score-box">
              <el-tag type="success" size="large">得分：{{ mathResult.score }}分</el-tag>
            </div>
          </div>
        </el-card>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import { marked } from 'marked';
import markedKatex from 'marked-katex-extension';
import 'katex/dist/katex.min.css';
import * as api from '../api';

export default {
  name: 'Home',
  setup() {
    const activeTab = ref('explain');
    
    // 题目讲解
    const explainForm = reactive({
      question: '',
      subject: '数学'
    });
    const explainLoading = ref(false);
    const explainResult = ref('');

    // 生成练习题
    const exerciseForm = reactive({
      subject: '数学',
      grade: '初中',
      difficulty: '中等',
      count: 5
    });
    const exerciseLoading = ref(false);
    const exerciseResult = ref('');

    // 答案解析
    const answerForm = reactive({
      question: '',
      answer: ''
    });
    const answerLoading = ref(false);
    const answerResult = ref('');

    // 作文批改
    const essayForm = reactive({
      topic: '',
      essay: ''
    });
    const essayLoading = ref(false);
    const essayResult = ref(null);

    // 数学评分
    const mathForm = reactive({
      steps: [''],
      final_answer: ''
    });
    const mathLoading = ref(false);
    const mathResult = ref(null);

    // 格式化文本（使用 Markdown 渲染，支持数学公式）
    const formatText = (text) => {
      if (!text) return '';
      try {
        // 辅助函数：判断是否是数学公式
        function isMathFormula(formula) {
          const trimmed = formula.trim();
          if (trimmed.length < 2) return false;
          
          // 检查是否包含数学符号
          const hasMathSymbols = 
            trimmed.includes('=') || 
            trimmed.includes('\\') || 
            trimmed.includes('^') || 
            trimmed.includes('_') || 
            trimmed.includes('cdot') ||
            trimmed.includes('sin') ||
            trimmed.includes('cos') ||
            trimmed.includes('tan') ||
            trimmed.includes('theta') ||
            trimmed.includes('alpha') ||
            trimmed.includes('beta') ||
            trimmed.includes('gamma') ||
            trimmed.includes('delta') ||
            trimmed.includes('pi') ||
            trimmed.includes('text') ||
            trimmed.includes('frac') ||
            trimmed.includes('sqrt') ||
            trimmed.includes('times') ||
            trimmed.includes('div') ||
            trimmed.includes('cdot') ||
            trimmed.includes('circ') ||
            trimmed.includes('degree') ||
            /[+\-*/]/.test(trimmed);
          
          // 检查是否包含数字或变量
          const hasMathContent = /\d/.test(trimmed) || /[a-zA-Z]/.test(trimmed);
          
          return hasMathSymbols && hasMathContent;
        }
        
        // 预处理：将各种非标准格式的公式转换为标准 LaTeX 格式
        
        // 0. 首先修复已存在的美元符号格式中的空格问题
        // 例如：$mg $ -> $mg$，$v = \sqrt{100} $ -> $v = \sqrt{100}$
        text = text.replace(/\$\s*([^$]+?)\s*\$/g, (match, formula) => {
          // 移除公式内容首尾的空格，但保留 LaTeX 命令中的空格
          const cleaned = formula.trim();
          return `$${cleaned}$`;
        });
        
        // 修复双美元符号中的空格
        text = text.replace(/\$\$\s*([^$]+?)\s*\$\$/g, (match, formula) => {
          const cleaned = formula.trim();
          return `$$${cleaned}$$`;
        });
        
        // 1. 处理单独一行的 [公式] 格式（块级公式）
        // 例如：[h = L \cdot \sin\theta = 10 \cdot \sin 30^\circ = 5 \text{ m}]
        text = text.replace(/^\s*\[([^\]]+)\]\s*$/gm, (match, formula) => {
          if (isMathFormula(formula)) {
            const cleaned = formula.trim();
            return `$$${cleaned}$$`;
          }
          return match;
        });
        
        // 2. 处理前后有换行的 [公式] 格式
        text = text.replace(/\n\s*\[([^\]]+)\]\s*\n/g, (match, formula) => {
          if (isMathFormula(formula)) {
            const cleaned = formula.trim();
            return `\n$$${cleaned}$$\n`;
          }
          return match;
        });
        
        // 2.5. 处理行内 [公式] 格式（不在单独一行）
        text = text.replace(/\[([^\]]+)\]/g, (match, formula, offset, fullText) => {
          // 检查前后字符，避免匹配普通方括号
          const before = fullText[offset - 1] || ' ';
          const after = fullText[offset + match.length] || ' ';
          // 如果前后都是空格或标点，且是数学公式，则转换
          if ((/\s/.test(before) || /[，。、：；]/.test(before)) && 
              (/\s/.test(after) || /[，。、：；]/.test(after)) &&
              isMathFormula(formula)) {
            const cleaned = formula.trim();
            return `$${cleaned}$`;
          }
          return match;
        });
        
        // 3. 处理行内公式 (公式) 格式，转换为 $公式$
        // 例如：( L = 10 , \text{m} ) -> $L = 10 \text{ m}$
        // 注意：要避免匹配普通文本中的括号，只匹配包含数学符号的
        text = text.replace(/\(([^)]+)\)/g, (match, formula, offset, fullText) => {
          // 检查是否是数学公式（包含数学符号且不是普通括号）
          if (isMathFormula(formula)) {
            // 检查上下文，避免匹配普通括号
            const before = fullText[offset - 1] || ' ';
            const after = fullText[offset + match.length] || ' ';
            // 如果前后都是空格或标点，则转换
            if ((/\s/.test(before) || /[，。、：；]/.test(before)) && 
                (/\s/.test(after) || /[，。、：；]/.test(after))) {
              // 清理空格和逗号，但保留 LaTeX 命令
              const cleaned = formula
                .replace(/,\s*/g, ' ')  // 将逗号后的空格替换为单个空格
                .replace(/\s+/g, ' ')    // 多个空格合并为一个
                .trim();
              return `$${cleaned}$`;
            }
          }
          return match;
        });
        
        // 配置 marked 选项，支持数学公式
        marked.use(markedKatex({
          throwOnError: false,
          errorColor: '#cc0000',
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '\\[', right: '\\]', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false }
          ]
        }));
        
        marked.setOptions({
          breaks: true, // 支持换行
          gfm: true, // 启用 GitHub 风格的 Markdown
          headerIds: true, // 为标题添加 ID
          mangle: false // 不混淆邮箱地址
        });
        
        return marked.parse(text);
      } catch (e) {
        console.error('Markdown 渲染错误:', e);
        // 如果 marked 不可用，回退到简单处理
        return text.replace(/\n/g, '<br>');
      }
    };

    // 添加步骤
    const addStep = () => {
      mathForm.steps.push('');
    };

    // 删除步骤
    const removeStep = () => {
      if (mathForm.steps.length > 1) {
        mathForm.steps.pop();
      }
    };

    // 题目讲解
    const handleExplain = async () => {
      if (!explainForm.question.trim()) {
        ElMessage.warning('请输入题目内容');
        return;
      }
      explainLoading.value = true;
      try {
        const res = await api.explainQuestion(explainForm);
        if (res.data.code === 0) {
          explainResult.value = res.data.data.explanation;
          ElMessage.success('讲解完成');
        } else {
          ElMessage.error(res.data.message || '讲解失败');
        }
      } catch (error) {
        ElMessage.error('请求失败：' + error.message);
      } finally {
        explainLoading.value = false;
      }
    };

    // 生成练习题
    const handleGenerate = async () => {
      exerciseLoading.value = true;
      try {
        const res = await api.generateExercises(exerciseForm);
        if (res.data.code === 0) {
          exerciseResult.value = res.data.data.exercises;
          ElMessage.success('生成完成');
        } else {
          ElMessage.error(res.data.message || '生成失败');
        }
      } catch (error) {
        ElMessage.error('请求失败：' + error.message);
      } finally {
        exerciseLoading.value = false;
      }
    };

    // 答案解析
    const handleAnalyze = async () => {
      if (!answerForm.question.trim() || !answerForm.answer.trim()) {
        ElMessage.warning('请输入题目和答案');
        return;
      }
      answerLoading.value = true;
      try {
        const res = await api.analyzeAnswer(answerForm);
        if (res.data.code === 0) {
          answerResult.value = res.data.data.analysis;
          ElMessage.success('分析完成');
        } else {
          ElMessage.error(res.data.message || '分析失败');
        }
      } catch (error) {
        ElMessage.error('请求失败：' + error.message);
      } finally {
        answerLoading.value = false;
      }
    };

    // 作文批改
    const handleGradeEssay = async () => {
      if (!essayForm.essay.trim()) {
        ElMessage.warning('请输入作文内容');
        return;
      }
      essayLoading.value = true;
      try {
        const res = await api.gradeEssay(essayForm);
        if (res.data.code === 0) {
          essayResult.value = res.data.data;
          ElMessage.success('批改完成');
        } else {
          ElMessage.error(res.data.message || '批改失败');
        }
      } catch (error) {
        ElMessage.error('请求失败：' + error.message);
      } finally {
        essayLoading.value = false;
      }
    };

    // 数学评分
    const handleScoreMath = async () => {
      const validSteps = mathForm.steps.filter(s => s.trim());
      if (validSteps.length === 0) {
        ElMessage.warning('请输入至少一个解题步骤');
        return;
      }
      mathLoading.value = true;
      try {
        const res = await api.scoreMath({
          steps: validSteps,
          final_answer: mathForm.final_answer
        });
        if (res.data.code === 0) {
          mathResult.value = res.data.data;
          ElMessage.success('评分完成');
        } else {
          ElMessage.error(res.data.message || '评分失败');
        }
      } catch (error) {
        ElMessage.error('请求失败：' + error.message);
      } finally {
        mathLoading.value = false;
      }
    };

    return {
      activeTab,
      explainForm,
      explainLoading,
      explainResult,
      exerciseForm,
      exerciseLoading,
      exerciseResult,
      answerForm,
      answerLoading,
      answerResult,
      essayForm,
      essayLoading,
      essayResult,
      mathForm,
      mathLoading,
      mathResult,
      formatText,
      addStep,
      removeStep,
      handleExplain,
      handleGenerate,
      handleAnalyze,
      handleGradeEssay,
      handleScoreMath
    };
  }
};
</script>

<style scoped>
.home {
  width: 100%;
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 自定义标签页样式 */
:deep(.custom-tabs) {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

:deep(.custom-tabs .el-tabs__header) {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  margin: 0;
  border-bottom: 2px solid #e9ecef;
}

:deep(.custom-tabs .el-tabs__item) {
  font-size: 16px;
  font-weight: 600;
  padding: 0 30px;
  height: 60px;
  line-height: 60px;
  color: #6c757d;
  transition: all 0.3s ease;
}

:deep(.custom-tabs .el-tabs__item:hover) {
  color: #667eea;
  background: rgba(102, 126, 234, 0.05);
}

:deep(.custom-tabs .el-tabs__item.is-active) {
  color: #667eea;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  border-bottom: 3px solid #667eea;
}

:deep(.custom-tabs .el-tabs__content) {
  padding: 0;
}

/* 卡片样式 */
.feature-card {
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  overflow: hidden;
}

.feature-card:hover {
  box-shadow: 0 8px 30px rgba(102, 126, 234, 0.15);
  transform: translateY(-2px);
}

:deep(.feature-card .el-card__header) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-bottom: none;
  padding: 20px 24px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.card-icon {
  font-size: 24px;
}

.card-title {
  color: #fff;
  font-size: 20px;
  font-weight: 700;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

:deep(.feature-card .el-card__body) {
  padding: 30px;
  background: #fff;
}

/* 表单样式优化 */
:deep(.el-form-item__label) {
  font-weight: 600;
  color: #495057;
  font-size: 15px;
}

:deep(.el-input__wrapper) {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper:hover) {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
}

:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.25);
}

:deep(.el-textarea__inner) {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

:deep(.el-textarea__inner:hover) {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
}

:deep(.el-textarea__inner:focus) {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.25);
}

:deep(.el-select .el-input__wrapper) {
  border-radius: 8px;
}

/* 按钮样式 */
.action-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 8px;
  padding: 12px 32px;
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
}

.action-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

.action-button:active {
  transform: translateY(0);
}

:deep(.el-button--primary) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

:deep(.el-button--primary:hover) {
  background: linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%);
}

:deep(.el-button--small) {
  border-radius: 6px;
  font-weight: 500;
}

/* 分隔线样式 */
:deep(.el-divider) {
  margin: 30px 0;
  border-color: #e9ecef;
}

:deep(.el-divider__text) {
  background: #fff;
  color: #6c757d;
  font-weight: 500;
}

/* 结果框样式 */
.result-box {
  margin-top: 30px;
  padding: 30px;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 2px solid rgba(102, 126, 234, 0.1);
  animation: slideIn 0.5s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.result-box h3 {
  margin-bottom: 24px;
  color: #667eea;
  font-size: 22px;
  font-weight: 700;
  padding-bottom: 16px;
  border-bottom: 3px solid rgba(102, 126, 234, 0.2);
  position: relative;
  padding-left: 48px;
  display: flex;
  align-items: center;
}

.result-box h3::before {
  content: '✨';
  position: absolute;
  left: 0;
  font-size: 28px;
  animation: sparkle 2s ease-in-out infinite;
}

@keyframes sparkle {
  0%, 100% {
    transform: scale(1) rotate(0deg);
  }
  50% {
    transform: scale(1.2) rotate(180deg);
  }
}

.result-content {
  line-height: 1.8;
  color: #333;
  white-space: pre-wrap;
  font-size: 15px;
}

/* 数学公式样式 */
.result-content :deep(.katex) {
  font-size: 1.1em;
}

.result-content :deep(.katex-display) {
  margin: 20px 0;
  overflow-x: auto;
  overflow-y: hidden;
  text-align: center;
}

.result-content :deep(.katex-display > .katex) {
  display: inline-block;
  text-align: initial;
}

/* 行内公式样式 */
.result-content :deep(.katex:not(.katex-display)) {
  margin: 0 2px;
  vertical-align: baseline;
}

/* Markdown 样式美化 */
.result-content :deep(h1),
.result-content :deep(h2),
.result-content :deep(h3),
.result-content :deep(h4) {
  margin-top: 24px;
  margin-bottom: 16px;
  font-weight: 700;
  line-height: 1.4;
  position: relative;
  padding-left: 12px;
}

.result-content :deep(h1) {
  font-size: 28px;
  color: #1a73e8;
  border-left: 4px solid #1a73e8;
  padding: 12px 16px;
  background: linear-gradient(90deg, rgba(26, 115, 232, 0.05) 0%, transparent 100%);
  border-radius: 4px;
  margin-top: 0;
}

.result-content :deep(h2) {
  font-size: 22px;
  color: #34a853;
  border-left: 4px solid #34a853;
  padding: 10px 14px;
  background: linear-gradient(90deg, rgba(52, 168, 83, 0.05) 0%, transparent 100%);
  border-radius: 4px;
  margin-top: 28px;
}

.result-content :deep(h3) {
  font-size: 18px;
  color: #ea4335;
  border-left: 3px solid #ea4335;
  padding: 8px 12px;
  background: linear-gradient(90deg, rgba(234, 67, 53, 0.05) 0%, transparent 100%);
  border-radius: 4px;
  margin-top: 24px;
}

.result-content :deep(h4) {
  font-size: 16px;
  color: #fbbc04;
  border-left: 3px solid #fbbc04;
  padding: 6px 10px;
  background: linear-gradient(90deg, rgba(251, 188, 4, 0.05) 0%, transparent 100%);
  border-radius: 4px;
  margin-top: 20px;
}

.result-content :deep(p) {
  margin: 12px 0;
  line-height: 1.8;
  color: #333;
  font-size: 15px;
}

.result-content :deep(ul),
.result-content :deep(ol) {
  margin: 12px 0;
}

.result-content :deep(ul) {
  list-style-type: none;
  padding-left: 0;
}

.result-content :deep(ul li) {
  position: relative;
  padding-left: 28px;
  margin: 10px 0;
  line-height: 1.8;
  color: #444;
}

.result-content :deep(ul li::before) {
  content: '▸';
  position: absolute;
  left: 0;
  color: #1a73e8;
  font-weight: bold;
  font-size: 16px;
}

.result-content :deep(ol) {
  counter-reset: list-counter;
  padding-left: 0;
  list-style: none;
  margin: 12px 0;
}

.result-content :deep(ol > li) {
  position: relative;
  padding-left: 36px;
  margin: 10px 0;
  line-height: 1.8;
  color: #444;
  counter-increment: list-counter;
  display: list-item;
}

.result-content :deep(ol > li::before) {
  content: counter(list-counter) '.';
  position: absolute;
  left: 0;
  top: 0;
  color: #1a73e8;
  font-weight: 600;
  font-size: 15px;
  min-width: 28px;
  text-align: right;
  padding-right: 8px;
}

/* 嵌套列表样式 */
.result-content :deep(ol ol),
.result-content :deep(ul ul),
.result-content :deep(ol ul),
.result-content :deep(ul ol) {
  margin-top: 8px;
  margin-bottom: 8px;
  margin-left: 28px;
  padding-left: 0;
}

.result-content :deep(ol ol) {
  counter-reset: sub-counter;
}

.result-content :deep(ol ol > li) {
  counter-increment: sub-counter;
  padding-left: 32px;
  margin: 6px 0;
}

.result-content :deep(ol ol > li::before) {
  content: counter(sub-counter, lower-alpha) '.';
  min-width: 24px;
  color: #34a853;
  font-weight: 600;
  font-size: 14px;
}

.result-content :deep(ol ol ol) {
  counter-reset: sub-sub-counter;
}

.result-content :deep(ol ol ol > li) {
  counter-increment: sub-sub-counter;
  padding-left: 32px;
  margin: 6px 0;
}

.result-content :deep(ol ol ol > li::before) {
  content: counter(sub-sub-counter, lower-roman) '.';
  min-width: 24px;
  color: #ea4335;
  font-weight: 600;
  font-size: 13px;
}

.result-content :deep(ul ul) {
  margin-left: 28px;
}

.result-content :deep(ul ul > li::before) {
  content: '▪';
  font-size: 14px;
  color: #34a853;
}

.result-content :deep(ul ol > li::before),
.result-content :deep(ol ul > li::before) {
  content: '▸';
  font-size: 14px;
  color: #34a853;
}

.result-content :deep(strong) {
  font-weight: 700;
  color: #1a73e8;
  background: linear-gradient(120deg, rgba(26, 115, 232, 0.1) 0%, rgba(26, 115, 232, 0.05) 100%);
  padding: 2px 4px;
  border-radius: 3px;
}

.result-content :deep(code) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  padding: 3px 8px;
  border-radius: 4px;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.9em;
  font-weight: 500;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.result-content :deep(pre) {
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  border: none;
  border-radius: 8px;
  padding: 20px;
  overflow-x: auto;
  margin: 20px 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  position: relative;
}

.result-content :deep(pre::before) {
  content: 'CODE';
  position: absolute;
  top: 8px;
  right: 12px;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 600;
  letter-spacing: 1px;
}

.result-content :deep(pre code) {
  background: transparent;
  padding: 0;
  color: #e8f4f8;
  font-size: 0.95em;
  font-weight: 400;
  box-shadow: none;
}

.result-content :deep(blockquote) {
  border-left: 4px solid #1a73e8;
  padding: 12px 20px;
  margin: 20px 0;
  color: #555;
  background: linear-gradient(90deg, rgba(26, 115, 232, 0.08) 0%, transparent 100%);
  border-radius: 4px;
  font-style: italic;
  position: relative;
}

.result-content :deep(blockquote::before) {
  content: '"';
  position: absolute;
  left: 8px;
  top: 4px;
  font-size: 32px;
  color: #1a73e8;
  opacity: 0.3;
  font-family: Georgia, serif;
}

.result-content :deep(hr) {
  border: none;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, #1a73e8 50%, transparent 100%);
  margin: 28px 0;
  position: relative;
}

.result-content :deep(hr::after) {
  content: '◆';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  padding: 0 8px;
  color: #1a73e8;
  font-size: 12px;
}

.result-content :deep(table) {
  border-collapse: collapse;
  margin: 15px 0;
  width: 100%;
}

.result-content :deep(table th),
.result-content :deep(table td) {
  border: 1px solid #dfe2e5;
  padding: 8px 12px;
}

.result-content :deep(table th) {
  background-color: #f6f8fa;
  font-weight: 600;
}

.score-box {
  margin-top: 24px;
  text-align: center;
  padding: 20px;
  background: linear-gradient(135deg, rgba(52, 168, 83, 0.1) 0%, rgba(52, 168, 83, 0.05) 100%);
  border-radius: 12px;
  border: 2px solid rgba(52, 168, 83, 0.2);
}

:deep(.score-box .el-tag) {
  font-size: 24px;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 700;
  box-shadow: 0 4px 15px rgba(52, 168, 83, 0.3);
}

.step-item {
  margin-bottom: 12px;
}

.step-item:deep(.el-input__wrapper) {
  border-radius: 8px;
}
</style>


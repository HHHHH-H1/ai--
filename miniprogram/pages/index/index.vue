<template>
  <view class="container">
    <!-- 顶部标题 -->
    <view class="header">
      <view class="logo">
        <text class="logo-icon">🎓</text>
        <view class="logo-text">
          <text class="title">AI教育平台</text>
          <text class="subtitle">智能学习助手</text>
        </view>
      </view>
    </view>

    <!-- 功能标签页 -->
    <view class="tabs">
      <view 
        v-for="(tab, index) in tabs" 
        :key="index"
        class="tab-item"
        :class="{ active: activeTab === tab.name }"
        @click="switchTab(tab.name)"
      >
        <text class="tab-icon">{{ tab.icon }}</text>
        <text class="tab-text">{{ tab.label }}</text>
      </view>
    </view>

    <!-- 内容区域 -->
    <scroll-view scroll-y class="content">
      <!-- 题目讲解 -->
      <view v-if="activeTab === 'explain'" class="card">
        <view class="card-header">
          <text class="card-icon">📚</text>
          <text class="card-title">题目讲解</text>
        </view>
        <view class="card-body">
          <view class="form-item">
            <text class="label">科目</text>
            <picker 
              mode="selector" 
              :range="subjects" 
              :value="subjectIndex"
              @change="onSubjectChange"
            >
              <view class="picker">
                {{ explainForm.subject || '请选择科目' }}
              </view>
            </picker>
          </view>
          <view class="form-item">
            <text class="label">题目内容</text>
            <textarea 
              v-model="explainForm.question"
              placeholder="请输入题目内容..."
              class="textarea"
              :maxlength="1000"
            />
          </view>
          <button 
            class="btn-primary"
            :loading="explainLoading"
            @click="handleExplain"
          >
            {{ explainLoading ? '正在生成...' : '🚀 开始讲解' }}
          </button>
        </view>
        <view v-if="explainResult" class="result-box">
          <view class="result-title">✨ 讲解结果</view>
          <mp-html :content="formatText(explainResult)" />
        </view>
      </view>

      <!-- 生成练习题 -->
      <view v-if="activeTab === 'exercise'" class="card">
        <view class="card-header">
          <text class="card-icon">✏️</text>
          <text class="card-title">生成练习题</text>
        </view>
        <view class="card-body">
          <view class="form-item">
            <text class="label">科目</text>
            <picker mode="selector" :range="subjects" @change="onExerciseSubjectChange">
              <view class="picker">{{ exerciseForm.subject || '请选择科目' }}</view>
            </picker>
          </view>
          <view class="form-item">
            <text class="label">年级</text>
            <picker mode="selector" :range="grades" @change="onGradeChange">
              <view class="picker">{{ exerciseForm.grade || '请选择年级' }}</view>
            </picker>
          </view>
          <view class="form-item">
            <text class="label">难度</text>
            <picker mode="selector" :range="difficulties" @change="onDifficultyChange">
              <view class="picker">{{ exerciseForm.difficulty || '请选择难度' }}</view>
            </picker>
          </view>
          <view class="form-item">
            <text class="label">题目数量</text>
            <input 
              v-model.number="exerciseForm.count" 
              type="number" 
              class="input"
              placeholder="请输入数量"
            />
          </view>
          <button 
            class="btn-primary"
            :loading="exerciseLoading"
            @click="handleGenerate"
          >
            {{ exerciseLoading ? '正在生成...' : '✨ 生成练习题' }}
          </button>
        </view>
        <view v-if="exerciseResult" class="result-box">
          <view class="result-title">✨ 生成的练习题</view>
          <mp-html :content="formatText(exerciseResult)" />
        </view>
      </view>

      <!-- 答案解析 -->
      <view v-if="activeTab === 'answer'" class="card">
        <view class="card-header">
          <text class="card-icon">🔍</text>
          <text class="card-title">答案解析</text>
        </view>
        <view class="card-body">
          <view class="form-item">
            <text class="label">题目内容</text>
            <textarea 
              v-model="answerForm.question"
              placeholder="请输入题目内容..."
              class="textarea"
              :maxlength="500"
            />
          </view>
          <view class="form-item">
            <text class="label">学生答案</text>
            <textarea 
              v-model="answerForm.answer"
              placeholder="请输入学生答案..."
              class="textarea"
              :maxlength="1000"
            />
          </view>
          <button 
            class="btn-primary"
            :loading="answerLoading"
            @click="handleAnalyze"
          >
            {{ answerLoading ? '正在分析...' : '📊 分析答案' }}
          </button>
        </view>
        <view v-if="answerResult" class="result-box">
          <view class="result-title">✨ 分析结果</view>
          <mp-html :content="formatText(answerResult)" />
        </view>
      </view>

      <!-- 作文批改 -->
      <view v-if="activeTab === 'essay'" class="card">
        <view class="card-header">
          <text class="card-icon">📝</text>
          <text class="card-title">作文批改</text>
        </view>
        <view class="card-body">
          <view class="form-item">
            <text class="label">作文题目（可选）</text>
            <input 
              v-model="essayForm.topic"
              placeholder="请输入作文题目"
              class="input"
            />
          </view>
          <view class="form-item">
            <text class="label">作文内容</text>
            <textarea 
              v-model="essayForm.essay"
              placeholder="请输入作文内容..."
              class="textarea"
              :maxlength="2000"
            />
          </view>
          <button 
            class="btn-primary"
            :loading="essayLoading"
            @click="handleGradeEssay"
          >
            {{ essayLoading ? '正在批改...' : '✅ 批改作文' }}
          </button>
        </view>
        <view v-if="essayResult" class="result-box">
          <view class="result-title">✨ 批改结果</view>
          <mp-html :content="formatText(essayResult.feedback)" />
          <view v-if="essayResult.score" class="score-box">
            <text class="score-text">得分：{{ essayResult.score }}分</text>
          </view>
        </view>
      </view>

      <!-- 数学过程评分 -->
      <view v-if="activeTab === 'math'" class="card">
        <view class="card-header">
          <text class="card-icon">🔢</text>
          <text class="card-title">数学过程评分</text>
        </view>
        <view class="card-body">
          <view class="form-item">
            <text class="label">解题步骤</text>
            <view v-for="(step, index) in mathForm.steps" :key="index" class="step-item">
              <textarea 
                v-model="mathForm.steps[index]"
                :placeholder="`步骤 ${index + 1}`"
                class="textarea"
              />
            </view>
            <view class="step-actions">
              <button size="mini" @click="addStep">添加步骤</button>
              <button 
                size="mini" 
                :disabled="mathForm.steps.length <= 1"
                @click="removeStep"
              >
                删除步骤
              </button>
            </view>
          </view>
          <view class="form-item">
            <text class="label">最终答案</text>
            <input 
              v-model="mathForm.final_answer"
              placeholder="请输入最终答案"
              class="input"
            />
          </view>
          <button 
            class="btn-primary"
            :loading="mathLoading"
            @click="handleScoreMath"
          >
            {{ mathLoading ? '正在评分...' : '⭐ 开始评分' }}
          </button>
        </view>
        <view v-if="mathResult" class="result-box">
          <view class="result-title">✨ 评分结果</view>
          <mp-html :content="formatText(mathResult.evaluation)" />
          <view v-if="mathResult.score" class="score-box">
            <text class="score-text">得分：{{ mathResult.score }}分</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { ref, reactive } from 'vue'
import * as api from '../../utils/api.js'
import { marked } from 'marked'

export default {
  setup() {
    const activeTab = ref('explain')
    
    const tabs = [
      { name: 'explain', label: '题目讲解', icon: '📚' },
      { name: 'exercise', label: '生成练习', icon: '✏️' },
      { name: 'answer', label: '答案解析', icon: '🔍' },
      { name: 'essay', label: '作文批改', icon: '📝' },
      { name: 'math', label: '数学评分', icon: '🔢' }
    ]

    const subjects = ['数学', '语文', '英语', '物理', '化学']
    const grades = ['小学', '初中', '高中']
    const difficulties = ['简单', '中等', '困难']
    
    const subjectIndex = ref(0)

    // 题目讲解
    const explainForm = reactive({
      question: '',
      subject: '数学'
    })
    const explainLoading = ref(false)
    const explainResult = ref('')

    // 生成练习题
    const exerciseForm = reactive({
      subject: '数学',
      grade: '初中',
      difficulty: '中等',
      count: 5
    })
    const exerciseLoading = ref(false)
    const exerciseResult = ref('')

    // 答案解析
    const answerForm = reactive({
      question: '',
      answer: ''
    })
    const answerLoading = ref(false)
    const answerResult = ref('')

    // 作文批改
    const essayForm = reactive({
      topic: '',
      essay: ''
    })
    const essayLoading = ref(false)
    const essayResult = ref(null)

    // 数学评分
    const mathForm = reactive({
      steps: [''],
      final_answer: ''
    })
    const mathLoading = ref(false)
    const mathResult = ref(null)

    // 格式化文本（Markdown 转 HTML）
    const formatText = (text) => {
      if (!text) return ''
      try {
        marked.setOptions({
          breaks: true,
          gfm: true
        })
        return marked.parse(text)
      } catch (e) {
        return text.replace(/\n/g, '<br>')
      }
    }

    // 切换标签
    const switchTab = (name) => {
      activeTab.value = name
    }

    // 科目选择
    const onSubjectChange = (e) => {
      const index = e.detail.value
      subjectIndex.value = index
      explainForm.subject = subjects[index]
    }

    const onExerciseSubjectChange = (e) => {
      exerciseForm.subject = subjects[e.detail.value]
    }

    const onGradeChange = (e) => {
      exerciseForm.grade = grades[e.detail.value]
    }

    const onDifficultyChange = (e) => {
      exerciseForm.difficulty = difficulties[e.detail.value]
    }

    // 添加/删除步骤
    const addStep = () => {
      mathForm.steps.push('')
    }

    const removeStep = () => {
      if (mathForm.steps.length > 1) {
        mathForm.steps.pop()
      }
    }

    // API 调用
    const handleExplain = async () => {
      if (!explainForm.question.trim()) {
        uni.showToast({
          title: '请输入题目内容',
          icon: 'none'
        })
        return
      }
      explainLoading.value = true
      try {
        const res = await api.explainQuestion(explainForm)
        if (res.code === 0) {
          explainResult.value = res.data.explanation
          uni.showToast({
            title: '讲解完成',
            icon: 'success'
          })
        } else {
          uni.showToast({
            title: res.message || '讲解失败',
            icon: 'none'
          })
        }
      } catch (error) {
        uni.showToast({
          title: '请求失败：' + error.message,
          icon: 'none'
        })
      } finally {
        explainLoading.value = false
      }
    }

    const handleGenerate = async () => {
      exerciseLoading.value = true
      try {
        const res = await api.generateExercises(exerciseForm)
        if (res.code === 0) {
          exerciseResult.value = res.data.exercises
          uni.showToast({
            title: '生成完成',
            icon: 'success'
          })
        } else {
          uni.showToast({
            title: res.message || '生成失败',
            icon: 'none'
          })
        }
      } catch (error) {
        uni.showToast({
          title: '请求失败：' + error.message,
          icon: 'none'
        })
      } finally {
        exerciseLoading.value = false
      }
    }

    const handleAnalyze = async () => {
      if (!answerForm.question.trim() || !answerForm.answer.trim()) {
        uni.showToast({
          title: '请输入题目和答案',
          icon: 'none'
        })
        return
      }
      answerLoading.value = true
      try {
        const res = await api.analyzeAnswer(answerForm)
        if (res.code === 0) {
          answerResult.value = res.data.analysis
          uni.showToast({
            title: '分析完成',
            icon: 'success'
          })
        } else {
          uni.showToast({
            title: res.message || '分析失败',
            icon: 'none'
          })
        }
      } catch (error) {
        uni.showToast({
          title: '请求失败：' + error.message,
          icon: 'none'
        })
      } finally {
        answerLoading.value = false
      }
    }

    const handleGradeEssay = async () => {
      if (!essayForm.essay.trim()) {
        uni.showToast({
          title: '请输入作文内容',
          icon: 'none'
        })
        return
      }
      essayLoading.value = true
      try {
        const res = await api.gradeEssay(essayForm)
        if (res.code === 0) {
          essayResult.value = res.data
          uni.showToast({
            title: '批改完成',
            icon: 'success'
          })
        } else {
          uni.showToast({
            title: res.message || '批改失败',
            icon: 'none'
          })
        }
      } catch (error) {
        uni.showToast({
          title: '请求失败：' + error.message,
          icon: 'none'
        })
      } finally {
        essayLoading.value = false
      }
    }

    const handleScoreMath = async () => {
      mathLoading.value = true
      try {
        const res = await api.scoreMath(mathForm)
        if (res.code === 0) {
          mathResult.value = res.data
          uni.showToast({
            title: '评分完成',
            icon: 'success'
          })
        } else {
          uni.showToast({
            title: res.message || '评分失败',
            icon: 'none'
          })
        }
      } catch (error) {
        uni.showToast({
          title: '请求失败：' + error.message,
          icon: 'none'
        })
      } finally {
        mathLoading.value = false
      }
    }

    return {
      activeTab,
      tabs,
      subjects,
      grades,
      difficulties,
      subjectIndex,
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
      switchTab,
      onSubjectChange,
      onExerciseSubjectChange,
      onGradeChange,
      onDifficultyChange,
      addStep,
      removeStep,
      handleExplain,
      handleGenerate,
      handleAnalyze,
      handleGradeEssay,
      handleScoreMath
    }
  }
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: linear-gradient(180deg, #f5f7fa 0%, #ffffff 100%);
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
}

.logo {
  display: flex;
  align-items: center;
  gap: 16px;
}

.logo-icon {
  font-size: 36px;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.title {
  color: #fff;
  font-size: 24px;
  font-weight: 700;
}

.subtitle {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  margin-top: 4px;
}

.tabs {
  display: flex;
  background: #fff;
  border-bottom: 2px solid #e9ecef;
  overflow-x: auto;
  white-space: nowrap;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 8px;
  min-width: 80px;
  transition: all 0.3s;
}

.tab-item.active {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  border-bottom: 3px solid #667eea;
}

.tab-icon {
  font-size: 20px;
  margin-bottom: 4px;
}

.tab-text {
  font-size: 12px;
  color: #6c757d;
}

.tab-item.active .tab-text {
  color: #667eea;
  font-weight: 600;
}

.content {
  height: calc(100vh - 200px);
  padding: 20px;
}

.card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;
  overflow: hidden;
}

.card-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.card-icon {
  font-size: 24px;
}

.card-title {
  color: #fff;
  font-size: 18px;
  font-weight: 700;
}

.card-body {
  padding: 20px;
}

.form-item {
  margin-bottom: 20px;
}

.label {
  display: block;
  font-weight: 600;
  color: #495057;
  margin-bottom: 8px;
  font-size: 15px;
}

.input,
.textarea,
.picker {
  width: 100%;
  padding: 12px;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  font-size: 15px;
  background: #fff;
}

.textarea {
  min-height: 100px;
}

.picker {
  color: #333;
}

.btn-primary {
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px;
  font-size: 16px;
  font-weight: 600;
  margin-top: 10px;
}

.result-box {
  margin-top: 20px;
  padding: 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  border-radius: 12px;
  border: 2px solid rgba(102, 126, 234, 0.1);
}

.result-title {
  font-size: 20px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid rgba(102, 126, 234, 0.2);
}

.score-box {
  margin-top: 20px;
  text-align: center;
  padding: 16px;
  background: linear-gradient(135deg, rgba(52, 168, 83, 0.1) 0%, rgba(52, 168, 83, 0.05) 100%);
  border-radius: 8px;
}

.score-text {
  font-size: 20px;
  font-weight: 700;
  color: #34a853;
}

.step-item {
  margin-bottom: 12px;
}

.step-actions {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}
</style>


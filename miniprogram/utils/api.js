/**
 * API 封装 - 适配 uni-app
 */

// 配置 API 基础地址
// 开发环境：使用本地地址（需要在小程序后台配置域名白名单）
// 生产环境：使用服务器地址
const BASE_URL = process.env.NODE_ENV === 'development' 
  ? 'http://localhost:8360/api' 
  : 'https://your-domain.com/api';

/**
 * 统一请求方法
 */
function request(options) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'POST',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        ...options.header
      },
      timeout: 60000,
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          reject(new Error(`请求失败: ${res.statusCode}`));
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}

/**
 * 题目讲解
 */
export const explainQuestion = (data) => {
  return request({
    url: '/question/explain',
    method: 'POST',
    data
  });
};

/**
 * 生成练习题
 */
export const generateExercises = (data) => {
  return request({
    url: '/exercise/generate',
    method: 'POST',
    data
  });
};

/**
 * 答案解析
 */
export const analyzeAnswer = (data) => {
  return request({
    url: '/question/answer',
    method: 'POST',
    data
  });
};

/**
 * 作文批改
 */
export const gradeEssay = (data) => {
  return request({
    url: '/essay/grade',
    method: 'POST',
    data
  });
};

/**
 * 数学过程评分
 */
export const scoreMath = (data) => {
  return request({
    url: '/math/score',
    method: 'POST',
    data
  });
};


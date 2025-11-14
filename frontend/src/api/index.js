import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    timeout: 60000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// 题目讲解
export const explainQuestion = (data) => {
    return api.post('/question/explain', data);
};

// 生成练习题
export const generateExercises = (data) => {
    return api.post('/exercise/generate', data);
};

// 答案解析
export const analyzeAnswer = (data) => {
    return api.post('/question/answer', data);
};

// 作文批改
export const gradeEssay = (data) => {
    return api.post('/essay/grade', data);
};

// 数学过程评分
export const scoreMath = (data) => {
    return api.post('/math/score', data);
};


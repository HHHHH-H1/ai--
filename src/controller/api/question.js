const Base = require('./base.js');

/**
 * 题目相关API
 */
module.exports = class extends Base {
    /**
     * 题目讲解
     */
    async explainAction() {
        const { question, subject } = this.post();

        if (!question) {
            return this.fail('题目内容不能为空');
        }

        try {
            const AiService = this.service('aiService');
            const result = await AiService.explainQuestion(question, subject || '');

            // 记录到数据库
            const questionModel = this.model('question');
            const questionId = await questionModel.add({
                question,
                subject: subject || '',
                type: 'explain'
            });

            // 记录API调用
            const logModel = this.model('api_log');
            await logModel.add({
                api_type: 'explain',
                tokens_used: result.tokens
            });

            return this.success({
                explanation: result.content,
                question_id: questionId
            });
        } catch (error) {
            think.logger.error('题目讲解失败:', error);
            return this.fail('题目讲解失败: ' + error.message);
        }
    }

    /**
     * 答案解析
     */
    async answerAction() {
        const { question, answer } = this.post();

        if (!question || !answer) {
            return this.fail('题目和答案不能为空');
        }

        try {
            const AiService = this.service('aiService');
            const result = await AiService.analyzeAnswer(question, answer);

            // 记录到数据库
            const questionModel = this.model('question');
            const questionId = await questionModel.add({
                question,
                type: 'answer'
            });

            const answerModel = this.model('answer');
            await answerModel.add({
                question_id: questionId,
                user_answer: answer,
                ai_response: result.content
            });

            // 记录API调用
            const logModel = this.model('api_log');
            await logModel.add({
                api_type: 'answer',
                tokens_used: result.tokens
            });

            return this.success({
                analysis: result.content,
                question_id: questionId
            });
        } catch (error) {
            think.logger.error('答案解析失败:', error);
            return this.fail('答案解析失败: ' + error.message);
        }
    }
};


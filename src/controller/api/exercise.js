const Base = require('./base.js');

/**
 * 练习题相关API
 */
module.exports = class extends Base {
    /**
     * 生成练习题
     */
    async generateAction() {
        const { subject, grade, difficulty, count } = this.post();

        if (!subject) {
            return this.fail('科目不能为空');
        }

        try {
            const AiService = this.service('aiService');
            const result = await AiService.generateExercises(
                subject || '数学',
                grade || '初中',
                difficulty || '中等',
                count || 5
            );

            // 记录到数据库
            const questionModel = this.model('question');
            await questionModel.add({
                question: result.content,
                subject: subject || '数学',
                grade: grade || '初中',
                type: 'exercise'
            });

            // 记录API调用
            const logModel = this.model('api_log');
            await logModel.add({
                api_type: 'generate',
                tokens_used: result.tokens
            });

            return this.success({
                exercises: result.content,
                count: count || 5
            });
        } catch (error) {
            think.logger.error('生成练习题失败:', error);
            return this.fail('生成练习题失败: ' + error.message);
        }
    }
};


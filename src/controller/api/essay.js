const Base = require('./base.js');

/**
 * 作文相关API
 */
module.exports = class extends Base {
    /**
     * 作文批改
     */
    async gradeAction() {
        const { essay, topic } = this.post();

        if (!essay) {
            return this.fail('作文内容不能为空');
        }

        try {
            const AiService = this.service('aiService');
            const result = await AiService.gradeEssay(essay, topic || '');

            // 提取分数（简单提取，实际可以更智能）
            const scoreMatch = result.content.match(/(\d+(?:\.\d+)?)\s*分/);
            const score = scoreMatch ? parseFloat(scoreMatch[1]) : null;

            // 记录到数据库
            const essayModel = this.model('essay');
            const essayId = await essayModel.add({
                topic: topic || '',
                content: essay,
                ai_feedback: result.content,
                score: score
            });

            // 记录API调用
            const logModel = this.model('api_log');
            await logModel.add({
                api_type: 'essay_grade',
                tokens_used: result.tokens
            });

            return this.success({
                feedback: result.content,
                score: score,
                essay_id: essayId
            });
        } catch (error) {
            think.logger.error('作文批改失败:', error);
            return this.fail('作文批改失败: ' + error.message);
        }
    }
};


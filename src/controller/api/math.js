const Base = require('./base.js');

/**
 * 数学相关API
 */
module.exports = class extends Base {
    /**
     * 数学过程评分
     */
    async scoreAction() {
        const { steps, final_answer } = this.post();

        if (!steps || !Array.isArray(steps) || steps.length === 0) {
            return this.fail('解题步骤不能为空');
        }

        try {
            const AiService = this.service('aiService');
            const result = await AiService.scoreMathSteps(steps, final_answer || '');

            // 提取分数
            const scoreMatch = result.content.match(/(\d+(?:\.\d+)?)\s*分/);
            const score = scoreMatch ? parseFloat(scoreMatch[1]) : null;

            // 记录API调用
            const logModel = this.model('api_log');
            await logModel.add({
                api_type: 'math_score',
                tokens_used: result.tokens
            });

            return this.success({
                evaluation: result.content,
                score: score
            });
        } catch (error) {
            think.logger.error('数学评分失败:', error);
            return this.fail('数学评分失败: ' + error.message);
        }
    }
};


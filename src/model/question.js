/**
 * 题目模型
 */
const Base = think.Model || require('think-model-mysql');
module.exports = class extends Base {
    get tableName() {
        return 'questions';
    }
};


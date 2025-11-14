/**
 * API调用记录模型
 */
const Base = think.Model || require('think-model-mysql');
module.exports = class extends Base {
    get tableName() {
        return 'api_logs';
    }
};


/**
 * API基础控制器
 */
module.exports = class extends think.Controller {
    /**
     * 成功响应
     */
    success(data, message = 'success') {
        return this.json({
            code: 0,
            message,
            data
        });
    }

    /**
     * 失败响应
     */
    fail(message, code = -1) {
        return this.json({
            code,
            message,
            data: null
        });
    }

    /**
     * 获取模型实例
     * @param {String} name 模型名称
     * @param {String} m 模块名称（可选）
     */
    model(name, m) {
        const { modules, models } = think.app;
        if (!modules.length) {
            // 非模块化结构
            const ModelClass = models[name];
            if (!ModelClass) {
                throw new Error(`can not find model: ${name}`);
            }
            // 获取模型配置并解析适配器配置
            const modelConfig = think.config('model');
            const helper = require('think-helper');
            const adapterConfig = helper.parseAdapterConfig(modelConfig);

            // 先通过原型获取 tableName getter，获取真实的表名
            let tableName = name;
            try {
                const descriptor = Object.getOwnPropertyDescriptor(ModelClass.prototype, 'tableName');
                if (descriptor && descriptor.get) {
                    // 创建一个临时对象来调用 getter
                    const tempObj = Object.create(ModelClass.prototype);
                    const tempTableName = descriptor.get.call(tempObj);
                    if (tempTableName) {
                        tableName = tempTableName;
                    }
                }
            } catch (e) {
                // 如果获取失败，使用默认值（模型名称）
            }

            // 创建模型实例，传递 model 对象
            // 根据 think-model-abstract，构造函数需要 {config, schema, tableName}
            const modelInstance = new ModelClass({
                config: adapterConfig,
                schema: {},
                tableName: tableName
            });

            // 确保 schema.table 被正确设置（以防万一）
            if (modelInstance.schema && !modelInstance.schema.table) {
                modelInstance.schema.table = tableName;
            }

            return modelInstance;
        } else {
            // 模块化结构
            const module = m || this.ctx.module;
            const modelClass = models[module] && models[module][name];
            if (!modelClass) {
                throw new Error(`can not find model: ${name}`);
            }
            const modelConfig = think.config('model', undefined, module);
            const helper = require('think-helper');
            const adapterConfig = helper.parseAdapterConfig(modelConfig);

            // 先通过原型获取 tableName getter，获取真实的表名
            let tableName = name;
            try {
                const descriptor = Object.getOwnPropertyDescriptor(modelClass.prototype, 'tableName');
                if (descriptor && descriptor.get) {
                    // 创建一个临时对象来调用 getter
                    const tempObj = Object.create(modelClass.prototype);
                    const tempTableName = descriptor.get.call(tempObj);
                    if (tempTableName) {
                        tableName = tempTableName;
                    }
                }
            } catch (e) {
                // 如果获取失败，使用默认值（模型名称）
            }

            // 创建模型实例，传递 model 对象
            const modelInstance = new modelClass({
                config: adapterConfig,
                schema: {},
                tableName: tableName
            });

            // 确保 schema.table 被正确设置（以防万一）
            if (modelInstance.schema && !modelInstance.schema.table) {
                modelInstance.schema.table = tableName;
            }

            return modelInstance;
        }
    }
};


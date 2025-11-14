const fileCache = require('think-cache-file');
const mysql = require('think-model-mysql');
const path = require('path');

// 加载环境变量
require('dotenv').config();

exports.cache = {
    type: 'file',
    common: {
        timeout: 24 * 60 * 60 * 1000 // 24小时
    },
    file: {
        handle: fileCache,
        // 使用 path.join 而不是 think.ROOT_PATH（在模块加载时可能未定义）
        cachePath: path.join(process.cwd(), 'runtime', 'cache'),
        pathDepth: 1,
        gcInterval: 24 * 60 * 60 * 1000
    }
};

exports.model = {
    type: 'mysql',
    common: {
        logConnect: true,
        logSql: true,
        // 延迟获取 logger，避免初始化时 think 未定义
        logger: msg => {
            if (typeof think !== 'undefined' && think.logger) {
                think.logger.info(msg);
            } else {
                console.log(msg);
            }
        }
    },
    mysql: {
        handle: mysql,
        database: process.env.DB_DATABASE || 'ai_education',
        prefix: '',
        encoding: 'utf8mb4',
        host: process.env.DB_HOST || '127.0.0.1',
        port: process.env.DB_PORT || '3306',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        dateStrings: true
    }
};


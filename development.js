// 加载环境变量
require('dotenv').config();

const path = require('path');
const Application = require('thinkjs');

const instance = new Application({
    ROOT_PATH: __dirname,
    APP_PATH: path.join(__dirname, 'src'),
    RUNTIME_PATH: path.join(__dirname, 'runtime'),
    proxy: true,
    env: 'development'
});

instance.run();


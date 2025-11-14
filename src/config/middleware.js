// 自定义 CORS 中间件，替代 think-cors（避免 think.middleware.base 未定义的问题）
function corsMiddleware(options = {}) {
    const {
        origin = '*',
        credentials = true,
        methods = ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
    } = options;

    return async (ctx, next) => {
        // 设置 CORS 响应头
        ctx.set('Access-Control-Allow-Origin', origin);
        ctx.set('Access-Control-Allow-Credentials', credentials ? 'true' : 'false');
        ctx.set('Access-Control-Allow-Methods', methods.join(', '));
        ctx.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        // 处理预检请求
        if (ctx.method === 'OPTIONS') {
            ctx.status = 204;
            return;
        }

        await next();
    };
}

module.exports = [
    {
        handle: corsMiddleware,
        options: {
            origin: '*',
            credentials: true,
            methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
        }
    },
    {
        handle: 'payload',
        options: {
            limit: '10mb'
        }
    },
    {
        handle: 'router',
        options: {}
    },
    'logic',
    'controller'
];


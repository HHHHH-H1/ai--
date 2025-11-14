module.exports = {
    port: 8360,
    host: '0.0.0.0',
    encoding: 'utf-8',
    pathnamePrefix: '',
    proxyOn: false,
    subdomainOffset: 2,
    subdomain: {},
    mainDomain: '',
    env: process.env.NODE_ENV || 'development',
    auto_reload: false,
    log_request: true,
    log_error: true,
    gc: {
        on: false
    },
    error: {
        statusCode: 404
    },
    routes: [
        ['/api/:controller/:action', 'api/:controller/:action']
    ]
};


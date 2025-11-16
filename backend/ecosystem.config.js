/**
 * PM2 Process Manager Configuration
 * Use PM2 for production process management
 * Install: npm install -g pm2
 * Start: pm2 start ecosystem.config.js
 */
module.exports = {
  apps: [{
    name: 'finance-manager-api',
    script: './server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env_production: {
      NODE_ENV: 'production',
      PORT: 5000
    },
    error_file: './logs/error.log',
    out_file: './logs/out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    autorestart: true,
    max_memory_restart: '1G',
    watch: false
  }]
};

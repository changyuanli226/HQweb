module.exports = {
  apps: [{
    name: 'huaqi-api',
    script: 'index.ts',
    cwd: __dirname,
    interpreter: 'npx',
    interpreter_args: 'tsx',
    watch: false,
    env: {
      NODE_ENV: 'production',
      PORT: 3100
    }
  }]
}

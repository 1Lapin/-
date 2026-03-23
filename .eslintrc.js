module.exports = {
  root: true,
  env: {
    node: true,
    browser: true  // 添加浏览器环境
  },
  extends: [
    'plugin:vue/vue3-essential',
    'eslint:recommended'
  ],
  parserOptions: {
    parser: '@babel/eslint-parser',
    requireConfigFile: false,  // 关键：添加这一行
    ecmaVersion: 2020,         // 建议添加
    sourceType: 'module'       // 建议添加
  },
  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off'
  }
}
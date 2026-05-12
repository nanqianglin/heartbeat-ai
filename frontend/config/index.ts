import type { UserConfig } from '@tarojs/cli';

const config: UserConfig = {
  projectName: 'heartbeat-ai',
  date: '2026-5-10',
  designWidth: 375,
  deviceRatio: {
    375: 1,
    640: 1.17,
    750: 1,
    828: 1.18,
  },
  sourceRoot: 'src',
  outputRoot: 'dist',
  plugins: [
    '@tarojs/plugin-html',
  ],
  defineConstants: {
    'process.env.API_BASE_URL': JSON.stringify('http://192.168.3.146:3001/api'),
  },
  copy: {
    patterns: [],
    options: {},
  },
  framework: 'react',
  compiler: {
    type: 'webpack5',
    prebundle: { enable: false },
  },
  cache: { enable: false },
  mini: {
    webpackChain(chain) {
      const { UnifiedWebpackPluginV5 } = require('weapp-tailwindcss-webpack-plugin');
      chain.plugin('weapp-tailwindcss').use(UnifiedWebpackPluginV5, [{
        appType: 'taro',
      }]);
    },
    postcss: {
      pxtransform: {
        enable: true,
        config: {},
      },
      url: {
        enable: true,
        config: { limit: 1024 },
      },
    },
  },
  h5: {
    publicPath: '/',
    staticDirectory: 'static',
    webpackChain(chain) {
      const HtmlWebpackPlugin = require('html-webpack-plugin');
      chain.plugin('html').use(HtmlWebpackPlugin, [{
        template: 'src/index.html',
        filename: 'index.html',
        inject: true,
      }]);
    },
    devServer: {
      port: 3000,
      historyApiFallback: true,
      proxy: {
        '/api': {
          target: 'http://localhost:3001',
          changeOrigin: true,
        },
      },
    },
    postcss: {
      pxtransform: {
        enable: false,
      },
      autoprefixer: {
        enable: true,
        config: {},
      },
    },
  },
};

export default config;

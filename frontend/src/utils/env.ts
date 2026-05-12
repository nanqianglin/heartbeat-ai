import Taro from '@tarojs/taro';

export const isWeapp = Taro.getEnv() === 'WEAPP';
export const isH5 = Taro.getEnv() === 'WEB';
export const isDev = process.env.NODE_ENV === 'development';

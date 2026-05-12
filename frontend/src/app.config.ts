export default {
  pages: [
    'pages/login/index',
    'pages/home/index',
    'pages/analysis/index',
    'pages/quiz/index',
    'pages/radar/index',
    'pages/user/index',
    'pages/poster/index',
    'pages/privacy/index',
    'pages/terms/index',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'HeartBeat AI',
    navigationBarTextStyle: 'black',
  },
  tabBar: {
    custom: true,
    color: '#c4beb8',
    selectedColor: '#c8957c',
    backgroundColor: '#fffefc',
    borderStyle: 'white',
    list: [
      { pagePath: 'pages/home/index', text: '首页' },
      { pagePath: 'pages/user/index', text: '我的' },
    ],
  },
};

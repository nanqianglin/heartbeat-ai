# HeartBeat AI - 恋爱风险扫描器

通过 AI 分析聊天记录，帮助用户识别感情中的"危险信号"，并提供趣味测试和话术识别功能。

## 技术栈

- **前端**: Taro 4.x + React 18 + TypeScript + TailwindCSS 3.x + weapp-tailwindcss + Zustand
- **后端**: Express + TypeScript + 内存存储 (Mock)
- **目标平台**: 微信小程序 + 响应式 H5 Web

## 快速开始

### 后端

```bash
cd backend
npm install
npm run dev    # 启动在 http://localhost:3001
```

### 前端 (H5)

```bash
cd frontend
npm install
npm run dev:h5  # 启动在 http://localhost:3000
```

### 前端 (微信小程序)

```bash
cd frontend
npm run build:weapp  # 编译到 dist/ 目录
# 使用微信开发者工具打开 dist/ 目录
```

## 测试账号

- 验证码: `123456` (任意手机号)
- 激活码: `HB-8888-9999`

## API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /api/auth/send-code | 发送验证码 |
| POST | /api/auth/login | 登录 |
| GET | /api/user/info | 获取用户信息 |
| POST | /api/analyze/chat | AI 聊天分析 |
| POST | /api/analyze/radar | 话术雷达 |
| POST | /api/license/activate | 激活会员 |

## 项目结构

```
heartbeat-ai/
├── backend/          # Express Mock 后端
│   └── src/
│       ├── routes/   # auth, user, analyze, license
│       ├── middleware/ # auth, rateLimit
│       ├── utils/    # token, keywords, quota
│       └── store/    # 内存数据存储
└── frontend/         # Taro 前端
    └── src/
        ├── pages/    # login, home, analysis, quiz, radar, user, poster
        ├── components/ # common, analysis, quiz, radar, user
        ├── services/ # API 请求封装
        ├── stores/   # Zustand 状态管理
        └── hooks/    # useAuth, useCountdown
```

import { createApp } from './app';

const PORT = process.env.PORT || 3001;

const app = createApp();

app.listen(PORT, () => {
  console.log(`HeartBeat AI Backend running on http://localhost:${PORT}`);
  console.log('Test activation code: HB-8888-9999');
  console.log('Test verification code: 123456');
});

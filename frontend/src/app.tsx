import { PropsWithChildren } from 'react';
import { View } from '@tarojs/components';
import { useLaunch } from '@tarojs/taro';
import { useAuthStore } from './stores/authStore';
import CustomTabBar from './components/CustomTabBar';
import './app.scss';

function App({ children }: PropsWithChildren) {
  useLaunch(() => {
    const { token } = useAuthStore.getState();
    if (token) console.log('User already logged in');
  });

  return (
    <View id="app-root" style={{
      position:'fixed',top:0,left:0,right:0,bottom:0,
      display:'flex',flexDirection:'column',overflow:'hidden',
    }}>
      <View style={{ flex:1, overflowY:'auto', WebkitOverflowScrolling:'touch', minHeight:0 }}>
        {children}
      </View>
      <CustomTabBar />
    </View>
  );
}

export default App;

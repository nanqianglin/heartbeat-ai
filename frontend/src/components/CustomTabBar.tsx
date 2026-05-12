import { View, Text } from '@tarojs/components';
import { useState } from 'react';
import Taro, { useDidShow } from '@tarojs/taro';
import { isWeapp } from '../utils/env';

const PINK = '#f0a8b8';
const MUTED = '#b0a8a0';
const HIDE = ['login', 'poster', 'privacy', 'terms'];

function getRoute(): string {
  try {
    const p = Taro.getCurrentPages();
    if (p?.length) {
      const r = p[p.length - 1]?.route || '';
      for (const h of HIDE) if (r.includes(h)) return 'hide';
      if (r.includes('home')) return 'home';
      if (r.includes('user')) return 'user';
    }
  } catch (e) {}
  return 'home';
}

/** Mini Program: glass effect unsupported, use solid bg */
const barBg = isWeapp
  ? { background: 'rgba(255,255,255,0.95)', borderTop: '1px solid rgba(240,168,184,0.15)' }
  : { background: 'rgba(255,255,255,0.78)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', borderTop: '1px solid rgba(240,168,184,0.12)' };

export default function CustomTabBar() {
  const [current, setCurrent] = useState(getRoute());
  useDidShow(() => setCurrent(getRoute()));
  if (current === 'hide') return null;

  return (
    <View style={{
      display: 'flex', justifyContent: 'center',
      paddingBottom: 'max(env(safe-area-inset-bottom, 8px), 8px)',
      paddingTop: '8px', flexShrink: 0, ...barBg,
      boxShadow: '0 -2px 16px rgba(180,150,150,0.06)',
    }}>
      <View style={{ display: 'flex', alignItems: 'center', padding: '4px', borderRadius: '26px' }}>
        {/* Home tab */}
        <View
          onClick={() => { Taro.switchTab({ url: '/pages/home/index' }); setCurrent('home'); }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '4px', minWidth: current === 'home' ? '76px' : '44px',
            height: '36px', padding: current === 'home' ? '0 14px' : '0',
            borderRadius: '22px',
            background: current === 'home' ? `${PINK}15` : 'transparent',
            transition: 'all 0.25s', cursor: 'pointer',
          }}
        >
          <Text style={{ fontSize: '20px', opacity: current === 'home' ? 1 : 0.4 }}>🏠</Text>
          <Text style={{
            fontSize: '13px', fontWeight: current === 'home' ? 600 : 400,
            color: current === 'home' ? PINK : MUTED,
            maxWidth: current === 'home' ? '36px' : '0px',
            opacity: current === 'home' ? 1 : 0,
            overflow: 'hidden', whiteSpace: 'nowrap', transition: 'all 0.25s',
          }}>首页</Text>
        </View>

        {/* User tab */}
        <View
          onClick={() => { Taro.switchTab({ url: '/pages/user/index' }); setCurrent('user'); }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '4px', minWidth: current === 'user' ? '76px' : '44px',
            height: '36px', padding: current === 'user' ? '0 14px' : '0',
            borderRadius: '22px',
            background: current === 'user' ? `${PINK}15` : 'transparent',
            transition: 'all 0.25s', cursor: 'pointer',
          }}
        >
          <Text style={{ fontSize: '20px', opacity: current === 'user' ? 1 : 0.4 }}>👤</Text>
          <Text style={{
            fontSize: '13px', fontWeight: current === 'user' ? 600 : 400,
            color: current === 'user' ? PINK : MUTED,
            maxWidth: current === 'user' ? '36px' : '0px',
            opacity: current === 'user' ? 1 : 0,
            overflow: 'hidden', whiteSpace: 'nowrap', transition: 'all 0.25s',
          }}>我的</Text>
        </View>
      </View>
    </View>
  );
}

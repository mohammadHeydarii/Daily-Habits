import React from 'react';
import './global.css';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';

import { MainApp } from '@/app/MainApp';
import { ModeSelectionScreen } from '@/app/ModeSelectionScreen';
import { useAuthStore } from '@/shared/store/authStore';

const App: React.FC = () => {
  const [fontsLoaded] = useFonts({
    IRANSansXRegular: require('./assets/fonts/IRANSansX-Regular.ttf'),
  });

  const mode = useAuthStore((s) => s.mode);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView
        className="flex-1 bg-brand-background"
        edges={['bottom']}
      >
        {mode === 'UNSET' ? <ModeSelectionScreen /> : <MainApp />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;

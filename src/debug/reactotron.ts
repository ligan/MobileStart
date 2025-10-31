import AsyncStorage from '@react-native-async-storage/async-storage';
import Reactotron from 'reactotron-react-native';

declare global {
  interface Console {
    tron: typeof Reactotron;
  }
}

if (__DEV__) {
  const tron = Reactotron.configure({
    name: 'mobile-boilerplate',
  })
    .setAsyncStorageHandler?.(AsyncStorage)
    .useReactNative({
      networking: {
        ignoreUrls: /symbolicate/,
      },
    })
    .connect();

  console.tron = tron;

  tron?.clear?.();
}

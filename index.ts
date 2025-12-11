// index.ts
import { I18nManager } from 'react-native';
import { registerRootComponent } from 'expo';
import App from './App';

// 🔹 فقط یک‌بار برای این دستگاه/اپ اجرا می‌شه
if (!I18nManager.isRTL) {
  I18nManager.allowRTL(true); // اجازه RTL
  I18nManager.forceRTL(true); // اجبار RTL برای کل اپ
}

registerRootComponent(App);

import { Platform } from 'react-native';

export const isWeb = Platform.OS === 'web';
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const isNative = isIOS || isAndroid;

export function platformSelect<T>(options: {
  web?: T;
  ios?: T;
  android?: T;
  native?: T;
}): T | undefined {
  if (isWeb && options.web) return options.web;
  if (isIOS && options.ios) return options.ios;
  if (isAndroid && options.android) return options.android;
  if (isNative && options.native) return options.native;
  return undefined;
}

import {Platform} from 'react-native';
import {requireOptionalNativeModule} from 'expo-modules-core';

// Optional: absent in older binaries and on other platforms.
const native=Platform.OS==='android'?requireOptionalNativeModule<{setDark(dark:boolean):boolean}>('SoulStrideBars'):null;
export function systemBars(dark:boolean){
  try{native?.setDark(dark)}catch{/* The bars keep Android's own choice. */}
}

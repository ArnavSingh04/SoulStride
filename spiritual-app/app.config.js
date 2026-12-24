// Only an explicit production build uses the original app sandbox.
module.exports = ({config}) => {
  const production = process.env.EAS_BUILD_PROFILE === 'production';
  const ota = !!process.env.EAS_BUILD_PROFILE;
  const fixture = process.env.EXPO_PUBLIC_SS_FIXTURE === 'loopback';
  if (fixture && (production || ota || process.env.SS_STORE || process.env.SS_BUILD ||
      process.env.CI !== '1' || process.env.EXPO_PUBLIC_API_URL !== 'http://127.0.0.1:18948')) {
    throw Error('Only unsigned CI previews may point to the emulator fixture');
  }
  // Brand sources and renders: assets/brand (see assets/brand/README.md).
  const brand = './assets/brand/';
  const icon = brand + 'icon.png';
  return {
    ...config,
    orientation: production ? config.orientation : 'default',
    name: production ? 'SoulStride' : 'SoulStride Preview',
    scheme: production ? config.scheme : 'soulstride-preview',
    version: production ? '1.1.0' : '2.0.0',
    runtimeVersion: {policy:'fingerprint'},
    updates:{enabled:ota, url:'https://u.expo.dev/'+config.extra.eas.projectId, fallbackToCacheTimeout:0},
    icon,
    android:{
      ...config.android, allowBackup:false, versionCode:Number(process.env.SS_BUILD || 101),
      package: production ? config.android.package : 'com.soulstride.spiritualapp.preview',
      ...(fixture ? {versionCode:1} : {}),
      adaptiveIcon:{backgroundColor:'#08403B',backgroundImage:brand+'adaptive-background.png',
        foregroundImage:brand+'adaptive-foreground.png',monochromeImage:brand+'adaptive-monochrome.png'},
      permissions:production?config.android.permissions:['android.permission.RECORD_AUDIO'],
      blockedPermissions:[...(production?['android.permission.RECORD_AUDIO']:[]),'android.permission.READ_EXTERNAL_STORAGE','android.permission.WRITE_EXTERNAL_STORAGE','android.permission.SYSTEM_ALERT_WINDOW']
    },
    web:{...config.web, favicon:brand+'favicon.png'},
    plugins:['expo-router',['expo-splash-screen',{image:brand+'splash.png',imageWidth:176,backgroundColor:'#073833',
        dark:{image:brand+'splash.png',backgroundColor:'#06302C'}}],
      ['expo-notifications',{icon:brand+'notification.png',color:'#08574E'}], 'expo-secure-store', 'expo-font', ...(fixture?['./scripts/fixture-network.cjs']:[])],
    experiments:{...config.experiments,reactCompiler:false}
  };
};

export function baseAddress(value?:string) {
  const url=value?.trim().replace(/\/+$/,'')??'';
  if(process.env.EXPO_PUBLIC_SS_FIXTURE==='loopback'&&/^http:\/\/127[.]0[.]0[.]1:18948$/.test(url))return url;
  // The origin is compiled into the application. No URL is taken from a downloaded manifest.
  return /^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d{1,5})?(?:\/[a-z0-9_-]+)*$/i.test(url)?url:'';
}
export const apiBase=baseAddress(process.env.EXPO_PUBLIC_API_URL);

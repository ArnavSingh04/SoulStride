// Optional cloud route. The access owner registers a provider that checks
// GET /v2/live and obtains a short-lived grant for the signed-in or anonymous
// identity. Without a provider, or when the server reports "unavailable",
// Live never offers cloud listening. There is no silent fallback either way.
export type CloudGrant={endpoint:string;grant:string;session:string};
export type CloudProvider={available:()=>Promise<boolean>;grant:()=>Promise<CloudGrant|undefined>};
let provider:CloudProvider|undefined;
export function registerCloud(p:CloudProvider|undefined){provider=p}
export function cloudProvider(){return provider}

import {requireOptionalNativeModule} from 'expo-modules-core';

// 'reconnecting' and the cloud refusals come only from a cloud session.
export type AudioStatus='downloading'|'ready'|'preparing'|'listening'|'cue'|'ended'|'interrupted'|'downloadFailed'|'unsupported'|
  'reconnecting'|'limit'|'refused';
// Monotonic Android timestamps share a clock. A queued decode or a slow
// network reply may already be stale by the time it crosses the JS bridge.
export interface Pulse{session:number;status:AudioStatus;value:number;cue:string;millis:number;capturedAt:number}
export type Engine={
  available:()=>boolean;lab:()=>boolean;listen:()=>number;download:()=>number;stop:()=>void;removeModel:()=>void;
  elapsed:()=>number;cancel:(session:number)=>void;
  // Optional cloud route: contiguous 5 s windows posted to the SoulStride API
  // with a short-lived grant. Absent on builds without the cloud uploader.
  listenCloud?:(endpoint:string,grant:string,session:string)=>number;
  addListener:(name:'update',handler:(event:Pulse)=>void)=>{remove:()=>void};
};
export const audio=requireOptionalNativeModule<Engine>('SoulFollow');

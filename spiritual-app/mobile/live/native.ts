import {requireOptionalNativeModule} from 'expo-modules-core';

export type AudioStatus='downloading'|'ready'|'preparing'|'listening'|'cue'|'ended'|'interrupted'|'downloadFailed'|'unsupported';
// Monotonic Android timestamps share a clock. A queued decode may already be
// stale by the time it crosses the JS bridge.
export interface Pulse{session:number;status:AudioStatus;value:number;cue:string;millis:number;capturedAt:number}
export type Engine={
  available:()=>boolean;lab:()=>boolean;listen:()=>number;download:()=>number;stop:()=>void;removeModel:()=>void;
  elapsed:()=>number;cancel:(session:number)=>void;
  addListener:(name:'update',handler:(event:Pulse)=>void)=>{remove:()=>void};
};
export const audio=requireOptionalNativeModule<Engine>('SoulFollow');

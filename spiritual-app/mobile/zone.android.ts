import {requireOptionalNativeModule} from 'expo-modules-core';

const calendar=requireOptionalNativeModule<{offsetMinutes:(epochMs:number)=>number}>('SoulCalendar');

export function offsetMinutes(at:Date){
  return calendar?.offsetMinutes(at.getTime())??-at.getTimezoneOffset();
}

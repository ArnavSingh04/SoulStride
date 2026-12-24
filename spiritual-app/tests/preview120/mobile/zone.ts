// Non-Android clients and Node use the host's own calendar.
export function offsetMinutes(at:Date){return -at.getTimezoneOffset()}

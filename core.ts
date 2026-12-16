export type Entry={id:string;title:string;url:string;progress:number};
export function safeUrl(value:string):string|null {
  try{const url=new URL(value);return ['https:','http:'].includes(url.protocol)?url.href:null;}catch{return null;}
}
export function setProgress(entries:Entry[],id:string,progress:number):Entry[]{
  return entries.map(e=>e.id===id?{...e,progress:Math.max(0,Math.min(100,Math.round(progress)))}:e);
}
export function filterEntries(entries:Entry[],mode:'all'|'unread'|'done'):Entry[]{
  return entries.filter(e=>mode==='all'||(mode==='done'?e.progress===100:e.progress<100));
}


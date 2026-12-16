import './style.css';
import * as core from './core.js';

const root = document.querySelector<HTMLDivElement>('#app')!;
root.innerHTML = '<header><div class="top"><span class="mark" aria-hidden="true">P</span><strong>Offline Reading Queue</strong><span class="tag">Portfolio lab</span></div></header><main class="page"><div class="intro"><div class="eyebrow">Interactive project</div><h1>Offline Reading Queue</h1><p>Organize reading links with persistent local progress tracking.</p></div><div id="workspace"></div></main>';
const workspace = document.querySelector<HTMLDivElement>('#workspace')!;
const view = (html: string) => { workspace.innerHTML = html; };
const el = <T extends Element = HTMLElement>(selector: string) => workspace.querySelector<T>(selector)!;
const esc = (value: unknown) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const download = (name: string, data: BlobPart, type: string) => {
  const url = URL.createObjectURL(new Blob([data], {type}));
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const storage='reading-queue-v1';
let entries:core.Entry[]=[];
try{const saved=JSON.parse(localStorage.getItem(storage)??'[]');if(Array.isArray(saved))entries=saved.filter(e=>e&&typeof e.id==='string'&&typeof e.title==='string'&&typeof e.url==='string'&&core.safeUrl(e.url)&&Number.isFinite(e.progress));}catch{/* Storage may be unavailable. */}
let mode:'all'|'unread'|'done'='all';
view('<div class="split"><section class="panel stack"><div class="row between"><h2>Reading list</h2><select id="mode" aria-label="Filter reading list"><option value="all">All</option><option value="unread">In progress</option><option value="done">Completed</option></select></div><div id="list"></div></section><section class="panel stack"><h2>Add a link</h2><form id="add" class="stack"><label class="field">Title<input id="title" required></label><label class="field">URL<input id="url" type="url" required placeholder="https://example.com"></label><button class="primary">Add to queue</button></form><p class="status" id="notice" role="status"></p><small>Entries are stored in this browser.</small></section></div>');
function persist(){try{localStorage.setItem(storage,JSON.stringify(entries));}catch{el('#notice').textContent='Browser storage is unavailable.';}}
function render(){
  const list=core.filterEntries(entries,mode);
  el('#list').innerHTML=list.map(e=>'<div class="item stack"><a href="'+esc(e.url)+'" target="_blank" rel="noopener noreferrer">'+esc(e.title)+'</a><label class="field">Progress <span id="pct-'+esc(e.id)+'">'+e.progress+'%</span><input type="range" min="0" max="100" value="'+e.progress+'" data-progress="'+esc(e.id)+'"></label><button data-remove="'+esc(e.id)+'">Remove</button></div>').join('')||'<p class="empty">Your queue is empty.</p>';
  workspace.querySelectorAll<HTMLInputElement>('[data-progress]').forEach(b=>{b.oninput=()=>{entries=core.setProgress(entries,b.dataset.progress!,Number(b.value));el('#pct-'+b.dataset.progress).textContent=b.value+'%';persist();};b.onchange=render;});
  workspace.querySelectorAll<HTMLButtonElement>('[data-remove]').forEach(b=>b.onclick=()=>{entries=entries.filter(e=>e.id!==b.dataset.remove);persist();render();});
}
el<HTMLFormElement>('#add').onsubmit=e=>{e.preventDefault();const url=core.safeUrl(el<HTMLInputElement>('#url').value);const title=el<HTMLInputElement>('#title').value.trim();
  if(!url||!title){el('#notice').textContent='Enter a title and an HTTP or HTTPS URL.';return;}
  entries.push({id:crypto.randomUUID(),title,url,progress:0});persist();el<HTMLFormElement>('#add').reset();el('#notice').textContent='Link added.';render();};
el<HTMLSelectElement>('#mode').onchange=e=>{mode=(e.target as HTMLSelectElement).value as typeof mode;render();};render();


const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const scope = 'https://example.com/Alatiphy/';
const flush = () => new Promise(resolve => setImmediate(resolve));
const handlers = {}, entries = new Map(); let missing = null, online = true, fetches = 0;
let httpStatus = 200, saveGate = null, opaque = false;
const key = value => new URL(typeof value === 'string' ? value : value.url, scope).href;
const cache = {
  match: async request => entries.get(key(request))?.clone(),
  put: async (request, response) => { if (saveGate) await saveGate; entries.set(key(request), response.clone()); },
  add: async request => {
    assert.equal(request.cache, 'reload');
    const file = new URL(request.url).pathname.replace('/Alatiphy/', '');
    if (file === missing) throw Error('Missing packaged asset');
    const local = path.join(root, file || 'index.html');
    assert.ok(fs.existsSync(local), `Precache asset must exist: ${file}`);
    entries.set(request.url, new Response(fs.readFileSync(local), { status:200 }));
  }
};
const context = vm.createContext({ URL, Request, Response, console:{warn(){}},
  self:{location:{origin:'https://example.com'},registration:{scope},addEventListener:(type,fn)=>{handlers[type]=fn;}},
  caches:{open:async()=>cache},
  fetch:async()=>{
    fetches++;
    if (!online) throw Error('Offline');
    if (opaque) return {status:0,type:'opaque',clone(){return this;}};
    return new Response('remote image', {status:httpStatus});
  }
});
vm.runInContext(source, context);
function request(url, destination='image') { return {url:new URL(url,scope).href,destination,method:'GET',headers:new Headers()}; }
function fetchAsset(url, destination) {
  let response;
  handlers.fetch({request:request(url,destination),respondWith:value=>{response=value;}});
  assert.ok(response,'visual request should be handled');
  return response;
}
async function install() {
  let pending; handlers.install({waitUntil:value=>{pending=value;}}); return pending;
}
(async()=>{
  await install();
  const assets = vm.runInContext('ASSETS',context);
  assert.ok(Array.from(assets).every(asset=>asset.startsWith('./')),'offline shell has no CDN dependencies');
  for (const file of ['assets/default-cover.png','icon-192.png','icon-512.png',
    'assets/fontawesome/css/all.min.css','assets/fontawesome/webfonts/fa-solid-900.woff2']) {
    missing=file; await assert.rejects(install(),/required app files/,`${file} is essential for offline use`);
  }
  missing=null;await install();online=false;fetches=0;
  const cover=await fetchAsset('./assets/default-cover.png');
  assert.ok(Buffer.from(await cover.arrayBuffer()).subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])));
  const font=await fetchAsset('./assets/fontawesome/webfonts/fa-solid-900.woff2','font');
  assert.equal(Buffer.from(await font.arrayBuffer()).subarray(0,4).toString(),'wOF2');
  assert.equal(fetches,0,'offline cover and icon font load entirely from cache');
  const fallback=await fetchAsset('https://images.example.com/unseen.png');
  assert.equal(fallback.status,200,'unseen external image falls back to packaged artwork offline');
  assert.ok(Buffer.from(await fallback.arrayBuffer()).subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])));
  entries.delete(key('./assets/default-cover.png'));
  assert.equal((await fetchAsset('./missing.png')).status,200,'app icon is a second fallback');
  entries.delete(key('./icon-192.png'));
  assert.equal((await fetchAsset('./missing.png')).type,'error','no undefined response when storage is empty');
  await install();online=true;httpStatus=404;
  assert.equal((await fetchAsset('https://images.example.com/404.png')).status,200,'HTTP errors also use fallback');
  assert.equal(entries.has('https://images.example.com/404.png'),false,'do not cache HTTP error images');
  httpStatus=200;opaque=true;
  let allowSave;saveGate=new Promise(resolve=>{allowSave=resolve;});let returned=false;
  const remote=fetchAsset('https://images.example.com/new.png').then(value=>{returned=true;return value;});
  await flush();assert.equal(returned,false,'image response keeps cache write alive until it finishes');
  allowSave();await remote;saveGate=null;online=false;
  assert.equal((await fetchAsset('https://images.example.com/new.png')).type,'opaque','opaque images are reused offline');

  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');let imageError;
  vm.runInNewContext(app.slice(app.indexOf('const COVER ='),app.indexOf('const songs =')),{
    URL, document:{baseURI:scope,addEventListener:(name,handler,capture)=>{assert.equal(capture,true);imageError=handler;}}
  });
  const image={tagName:'IMG',dataset:{},src:'failed.png'};imageError({target:image});
  assert.equal(image.src,scope+'icon-192.png');imageError({target:image});
  assert.equal(image.src,scope+'icon-192.png','image fallback cannot loop forever');
  image.src='failed-again';imageError({target:image});
  assert.equal(image.src,scope+'icon-192.png','reused player artwork can fall back again for another song');
  imageError({target:{tagName:'AUDIO'}});
  for (const file of ['index.html','faq.html']) {
    const html=fs.readFileSync(path.join(root,file),'utf8');
    assert.ok(!html.includes('cdnjs.cloudflare.com')&&!html.includes('blogger.googleusercontent.com'));
    assert.ok(html.includes('assets/fontawesome/css/all.min.css'));
  }
  const css=fs.readFileSync(path.join(root,'assets/fontawesome/css/all.min.css'),'utf8');
  for (const match of css.matchAll(/url\(\.\.\/webfonts\/([^\)]+)\)/g)) {
    const file='assets/fontawesome/webfonts/'+match[1];
    assert.ok(assets.includes('./'+file),`Font must be precached: ${file}`);
    assert.equal(fs.readFileSync(path.join(root,file)).subarray(0,4).toString(),'wOF2');
  }
  console.log('PASS: local assets, offline images/icons, essential asset install failures, unseen/failed image fallbacks, opaque caching, awaited cache writes and fallback loop protection.');
})().catch(error=>{console.error(error);process.exitCode=1});

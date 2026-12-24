import w from '../worker/index.js'
import assert from 'node:assert/strict'
const data=new Map()
const BUCKET={put:(key,body,opts)=>data.set(key,{key,body,...opts,json:()=>JSON.parse(body)}),get:key=>data.get(key),list:({prefix})=>({objects:[...data.values()].filter(o=>o.key.startsWith(prefix))}),delete:keys=>[keys].flat().forEach(k=>data.delete(k))}
let id=crypto.randomUUID(),api=(path,method='GET',body,user='owner')=>w.fetch(new Request('https://local/'+path,{method,body,headers:{origin:'https://local','x-album':'1',...user?{'oai-authenticated-user-id':user,'oai-authenticated-user-email':user}:{} }}),{BUCKET,QIF_CODE:'0000000000',ALBUM_OWNER:'owner'})
const guest=path=>api(path,'GET',null,'')
const js=h=>h.match(/<script>([\s\S]*?)<\/script>/)[1]
new Function(js(await(await api('')).text()))
assert.ok((await api('photo/'+id+'/0','PUT',new Uint8Array([255,216,255]))).ok)
assert.ok((await api('album/'+id,'POST',JSON.stringify({title:'Uji',date:'2026-12-20',place:'Bogor',count:1}))).ok)
for(let path of ['list','photo/'+id+'/0','share/'+id]){assert.equal((await guest(path)).status,403);assert.equal((await api(path,'GET',null,'other')).status,403)}
const create=async()=> 'a/'+(await(await api('share/'+id,'POST')).json()).token
let url=await create()
assert.equal(url,await create())
let view=await(await guest(url)).text()
assert.ok(view.includes('Uji')&&!view.includes('Buat Album'))
let elements={book:{},num:{},next:{},prev:{}}
new Function('document','innerWidth','window',js(view))({getElementById:id=>elements[id]},375,{})
assert.ok(elements.book.innerHTML.includes(url+'/0'))
assert.ok((await guest(url+'/0')).ok)
assert.equal((await guest(url+'/1')).status,404)
await api('share/'+id,'DELETE')
assert.equal((await guest(url)).status,404)
assert.equal((await guest(url+'/0')).status,404)
let fresh=await create();assert.notEqual(url,fresh)
await api('album/'+id,'DELETE')
assert.equal((await guest(fresh)).status,404)
assert.equal(data.size,0);console.log('OK')
let festivalPath='a/'+(await(await api('share/qif2026','POST')).json()).token
let festivalPage=await(await guest(festivalPath)).text()
assert.ok(festivalPage.includes('https://heyzine.com/flip-book/0000000000.html')&&festivalPage.includes('<iframe')&&!festivalPage.includes('Buat Album'))
await api('share/qif2026','DELETE')
assert.equal((await guest(festivalPath)).status,404)
id=crypto.randomUUID()
for(let i=0;i<11;i++)await api('photo/'+id+'/'+i,'PUT',new Uint8Array([255,i]))
const meta={title:'Contoh',date:'2026-12-24',place:'Solo',count:11}
const save=async o=>api('album/'+id,'POST',JSON.stringify(o))
assert.ok((await save(meta)).ok)
const original=await create()
const order=[10,0,1,2,3,4,5,6,7,8,9]
const edit={...meta,title:'Judul Baru',revision:1,order}
assert.equal((await save({...edit,order:order.map(()=>0)})).status,400)
assert.ok((await save(edit)).ok)
assert.equal((await save(edit)).status,409)
assert.deepEqual((await(await api('list')).json())[0].order,order)
assert.equal(new Uint8Array(await(await guest(original+'/0')).arrayBuffer())[1],10)
assert.equal(new Uint8Array(await(await guest(original+'/1')).arrayBuffer())[1],0)
assert.equal(await create(),original)
assert.ok((await(await guest(original)).text()).includes('Judul Baru'))
console.log('11 photos, edits, same link and conflict handling OK')

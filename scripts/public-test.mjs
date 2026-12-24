import assert from 'node:assert/strict'
import app from '../cloudflare.mjs'
const get=(path,method='GET')=>app.fetch(new Request('https://local'+path,{method,headers:{cookie:'test'}}))
const home=await(await get('/')).text()
assert.ok(home.includes('https://qq-family-album.maher-8896.chatgpt.site/signin-with-chatgpt')&&home.includes('QQ Family')&&!home.includes('Buat Album'))
assert.equal((await get('/list')).status,404)
assert.equal((await get('/album','POST')).status,405)
const path='/a/'+'a'.repeat(32)
global.fetch=async(url,options)=>{assert.equal(options.headers,undefined);assert.equal(url,'https://qq-family-album.maher-8896.chatgpt.site'+path);return new Response('test',{headers:{'Content-Type':'text/html'}})}
assert.equal(await(await get(path+'?x=1')).text(),'test')
console.log('Public viewer OK')

// Public viewer only. Never forward request headers, cookies, query strings or owner routes.
const landing=/*LANDING*/""
const origin='https://qq-family-album.maher-8896.chatgpt.site'
const headers={'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow, noarchive'}
export default {async fetch(request){
 const path=new URL(request.url).pathname
 if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405})
 if(path==='/')return new Response(landing.replace('href="/signin-with-chatgpt?return_to=/"','href="'+origin+'/signin-with-chatgpt?return_to=/"'),{headers:{...headers,'Content-Type':'text/html;charset=utf-8'}})
 if(!/^\/a\/[a-f0-9]{32}(?:\/\d{1,3})?\/?$/.test(path))return new Response('Halaman tidak tersedia.',{status:404,headers})
 try{
 const result=await fetch(origin+path,{redirect:'manual',cache:'no-store'})
 const type=result.headers.get('Content-Type')||''
 if([200,404].includes(result.status)&&/^(text\/html|image\/(jpeg|webp))\b/i.test(type)){
 return new Response(result.body,{status:result.status,headers:{...headers,'Content-Type':type}})
 }
 }catch{}
 return new Response(null,{status:302,headers:{...headers,Location:origin+path}})
}}

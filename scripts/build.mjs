import worker from '../worker/index.js'
import {readFile,writeFile} from 'node:fs/promises'
const page=await(await worker.fetch(new Request('https://localhost/'),{})).text()
const landing=page.replace(/@font-face[^\n]+/g,'').replace(/\/\*[\s\S]*?\*\//g,'').replace('f[]=clash-display@500,600,700','f[]=clash-display@500,600,700&f[]=dm-sans@400,700').replaceAll('DM,sans-serif','"DM Sans",sans-serif')
const code=await readFile('public.mjs','utf8')
await writeFile('cloudflare.mjs',code.replace('/*LANDING*/""',JSON.stringify(landing)))

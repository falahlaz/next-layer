import fs from 'node:fs/promises';
import {createWriteStream} from 'node:fs';
import {Readable} from 'node:stream';
import {pipeline} from 'node:stream/promises';
const key=process.env.PEXELS_API_KEY; if(!key)throw new Error('Set PEXELS_API_KEY');
const [id,slot,approval]=process.argv.slice(2);const root='episodes/001-ai-gold-rush/opening';
const timeline=JSON.parse(await fs.readFile(`${root}/src/timeline.json`,'utf8'));
if(!/^\d+$/.test(id||'')||!timeline.some(s=>s.footage===slot)||approval!=='--reviewed')throw new Error('Usage: npm run download:footage -- PEXELS_ID slot.mp4 --reviewed (after asset-specific rights review)');
const r=await fetch(`https://api.pexels.com/videos/videos/${id}`,{headers:{Authorization:key},signal:AbortSignal.timeout(30000)});if(!r.ok)throw new Error(`Pexels HTTP ${r.status}`);const v=await r.json();
const files=v.video_files.filter(f=>f.file_type==='video/mp4'&&f.width>=960&&f.width<=1920&&f.width>f.height).sort((a,b)=>b.width-a.width);if(!files.length)throw new Error('No suitable landscape MP4');
const url=new URL(files[0].link);if(url.protocol!=='https:'||!(url.hostname==='pexels.com'||url.hostname.endsWith('.pexels.com')))throw new Error('Unexpected media host; inspect manually');
const dir=`${root}/public/footage`;await fs.mkdir(dir,{recursive:true});const dest=`${dir}/${slot}`;try{await fs.access(dest);throw new Error('Refusing to overwrite existing asset')}catch(e){if(e.code!=='ENOENT')throw e;}
const m=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(120000)});if(!m.ok||!m.body)throw new Error(`Download HTTP ${m.status}`);const tmp=dest+'.part';try{await pipeline(Readable.fromWeb(m.body),createWriteStream(tmp,{flags:'wx'}));await fs.rename(tmp,dest);}catch(e){await fs.rm(tmp,{force:true});throw e;}
await fs.appendFile(`${root}/download-log.jsonl`,JSON.stringify({id:v.id,page:v.url,creator:v.user?.name,slot,width:files[0].width,height:files[0].height,downloadedAt:new Date().toISOString(),licenseReference:'https://www.pexels.com/license/',review:'operator asserted reviewed; complete asset-register.csv manually'})+'\n');console.log(dest);

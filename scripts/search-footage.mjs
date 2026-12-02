import fs from 'node:fs/promises';
const key=process.env.PEXELS_API_KEY;
if(!key)throw new Error('Set PEXELS_API_KEY in .env');
const q=process.argv.slice(2).join(' ').trim();if(!q)throw new Error('Usage: npm run search:footage -- data center servers');
const url=new URL('https://api.pexels.com/videos/search');url.search=new URLSearchParams({query:q,orientation:'landscape',per_page:'12'});
const response=await fetch(url,{headers:{Authorization:key},signal:AbortSignal.timeout(30000)});if(!response.ok)throw new Error(`Pexels HTTP ${response.status}`);
const data=await response.json();const rows=data.videos.map(v=>({id:v.id,page:v.url,creator:v.user?.name,duration:v.duration,files:v.video_files.filter(f=>f.file_type==='video/mp4').map(f=>({id:f.id,width:f.width,height:f.height,link:f.link}))}));
await fs.mkdir('asset-cache',{recursive:true});const output=`asset-cache/pexels-${q.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,80)}.json`;await fs.writeFile(output,JSON.stringify(rows,null,2));console.log(output,rows.length,'candidates; rights review required');

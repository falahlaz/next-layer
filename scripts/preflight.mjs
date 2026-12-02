import {spawnSync} from 'node:child_process';
let failed=false;
console.log(`Node ${process.version}, architecture ${process.arch}, platform ${process.platform}`);
if(Number(process.versions.node.split('.')[0])<22){console.error('Need Node 22+');failed=true;}
if(process.platform==='darwin'&&process.arch!=='arm64')console.warn('Use native arm64 Node on Apple Silicon.');
for(const [cmd,args] of [['npm',['--version']],['git',['--version']],['ffmpeg',['-version']],['ffprobe',['-version']],['codex',['--version']]]){const r=spawnSync(cmd,args,{encoding:'utf8'});console.log(`${r.status===0?'OK':'MISSING'} ${cmd}: ${(r.stdout||'').split('\n')[0]}`);if(r.status!==0)failed=true;}
console.log('Check Codex MCP login/capabilities separately; no API calls made.');if(failed)process.exitCode=1;

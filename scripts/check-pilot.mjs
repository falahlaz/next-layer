import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const root='episodes/001-ai-gold-rush/opening';
const timeline=JSON.parse(fs.readFileSync(`${root}/src/timeline.json`));
const assets=['narration.mp3','music-elevenlabs.wav','sfx.wav',...timeline.filter(s=>s.footage).map(s=>`footage/${s.footage}`),...new Set(timeline.map(s=>`graphics/${s.kind}.png`))];
let failed=false;
for (const asset of [...new Set(assets)]) {const f=path.join(root,'public',asset); const ok=fs.existsSync(f)&&fs.statSync(f).size>0; console.log(`${ok?'OK':'MISSING'} ${asset}`); if(!ok) failed=true;}
if(fs.existsSync(`${root}/public/narration.mp3`)){const p=spawnSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',`${root}/public/narration.mp3`],{encoding:'utf8'});const d=Number(p.stdout?.trim());console.log('Narration seconds:',d);if(p.status!==0||!Number.isFinite(d)||Math.abs(d-33.52)>0.25){console.error('Check approved take identity/duration');failed=true;}}
const planned=timeline.filter(s=>s.footage).reduce((n,s)=>n+s.end-s.start,0);console.log(`Planned footage slots: ${planned.toFixed(2)}s; file presence does not establish rights or quality.`);const meta=`${root}/music-provenance.json`;
try {const m=JSON.parse(fs.readFileSync(meta,'utf8'));if(m.provider!=='ElevenLabs'||!m.generationId||!m.model||!Number.isFinite(m.actualCredits)||!m.commercialRightsReviewed||!m.licenseEvidence||!m.approvedByOwner)throw new Error('Incomplete music provenance');console.log('OK music provenance (owner assertions, not legal verification)');}catch(e){console.error('MISSING/INVALID music-provenance.json:',e.message);failed=true;}
const music=`${root}/public/music-elevenlabs.wav`;if(fs.existsSync(music)){const r=spawnSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',music],{encoding:'utf8'});const d=Number(r.stdout?.trim());if(r.status!==0||!Number.isFinite(d)||d<timeline.at(-1).end){console.error('Music must cover timeline');failed=true;}}
if(failed)process.exitCode=1;

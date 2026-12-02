import fs from 'node:fs';import {spawnSync} from 'node:child_process';
const root='episodes/001-ai-gold-rush/opening';
if(!fs.existsSync(`${root}/QC-APPROVED.md`))throw new Error('Human approval required: document verified review in opening/QC-APPROVED.md');
let r=spawnSync(process.execPath,['scripts/check-pilot.mjs'],{stdio:'inherit'});if(r.status!==0)process.exit(1);
r=spawnSync('npm',['--prefix',root,'run','render:final','--','--concurrency=1','--props','{"realFootage":true,"draftLabel":false}'],{stdio:'inherit'});process.exit(r.status??1);

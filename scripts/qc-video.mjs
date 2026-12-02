import {spawnSync} from 'node:child_process';
const f=process.argv[2];if(!f)throw new Error('Usage: npm run qc:video -- FILE');
for(const [cmd,args] of [['ffprobe',['-v','error','-show_format','-show_streams','-of','json',f]],['ffmpeg',['-v','error','-xerror','-i',f,'-f','null','-']]]){const r=spawnSync(cmd,args,{stdio:'inherit'});if(r.status!==0)process.exit(1);}console.log('Technical decode passed. Human visual/audio, no-subtitle, factual and rights review still required.');

const loudness=spawnSync('ffmpeg',['-hide_banner','-nostats','-i',f,'-vn','-af','loudnorm=I=-14:TP=-1:LRA=11:print_format=json','-f','null','-'],{encoding:'utf8'});console.log(loudness.stderr||'');if(loudness.status!==0)process.exit(1);console.log('Review measured input_i and input_tp; targets are not an automatic pass.');

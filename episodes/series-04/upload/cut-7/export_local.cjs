// Explicit Series 04 local export only. Run with --proof, then --video.
const fs=require('node:fs'),p=require('node:path'),os=require('node:os')
const {spawn,execFileSync}=require('node:child_process')
const {once}=require('node:events'),{pathToFileURL}=require('node:url')
const {chromium}=require(p.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'))
const input=p.resolve(__dirname,'../../../../videos/series-04/episode-v7')
const out=p.join(input,'local-v4'),file=n=>p.join(out,n)
const player=p.join(input,'Episode.html'),thumb=p.join(__dirname,'cover-v4/Thumbnail.svg')
const ff=(...args)=>execFileSync('ffmpeg',['-v','error','-threads','2','-filter_threads','1','-y',...args],{windowsHide:true})
const frames=f=>Number(execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',f]))
const proof=process.argv[2]==='--proof'
async function main(){
 if(!proof&&process.argv[2]!=='--video')throw Error('Choose --proof or --video')
 os.setPriority(0,os.constants.priority.PRIORITY_BELOW_NORMAL)
 fs.mkdirSync(out,{recursive:true})
 const fingerprint=require('crypto').createHash('sha256').update(fs.readFileSync(player)).update(fs.readFileSync(thumb)).update(fs.readFileSync(__filename)).digest('hex')
 if(fs.existsSync(file('source.txt'))&&fs.readFileSync(file('source.txt'),'utf8')!==fingerprint)throw Error('Changed input. Choose a new output folder.')
 fs.writeFileSync(file('source.txt'),fingerprint)
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--renderer-process-limit=2']})
 try{
 const page=await browser.newPage({viewport:{width:3840,height:2160}})
 page.on('pageerror',e=>console.error(e.message))
 if(proof){
 await page.goto(pathToFileURL(thumb).href)
 if(!await page.evaluate(async()=>{await document.fonts.ready;return [...document.fonts].some(f=>f.family==='KnitterML'&&f.status==='loaded')}))throw Error('Font failed')
 await page.screenshot({path:file('Thumbnail.png')})
 ff('-i',file('Thumbnail.png'),'-vf','scale=640:-1:flags=lanczos',file('cover-check.png'))
 }
 await page.setViewportSize({width:640,height:360})
 await page.goto(pathToFileURL(player).href)
 await page.waitForFunction(()=>ready&&Object.keys(cues).length===107,null,{timeout:90000})
 const duration=await page.evaluate(()=>audio.duration/1.25)
 if(Math.abs(duration-460.248)>.2)throw Error('Unexpected duration '+duration)
 const n=Math.ceil(duration*30)
 console.log('Duration',duration,'frames',n)
 if(!fs.existsSync(file('mix.wav'))){
 const length=await page.evaluate(async()=>{window.wavBlob=await (await fetch(audio.src)).blob();return wavBlob.size})
 const fd=fs.openSync(file('mix.tmp'),'w')
 try{for(let i=0;i<length;i+=524288){
 const data=await page.evaluate(i=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=reject;reader.readAsDataURL(wavBlob.slice(i,i+524288))}),i)
 fs.writeSync(fd,Buffer.from(data,'base64'))
 }}finally{fs.closeSync(fd)}
 if(fs.statSync(file('mix.tmp')).size!==length)throw Error('Audio transfer incomplete')
 fs.renameSync(file('mix.tmp'),file('mix.wav'))
 }
 await page.evaluate(()=>{
 const cv=document.createElement('canvas');cv.width=1920;cv.height=1080
 const ctx=cv.getContext('2d',{alpha:false,willReadFrequently:true})
 const font=document.querySelector('style').textContent.match(/@font-face\s*\{[^}]+\}/)[0]
 const image=new Image()
 window.picture=async i=>{
 const svg=episodeFrame(i*1.25/30,cues).replace('<svg ','<svg width="1920" height="1080" ').replace('<defs>','<defs><style>'+font+'</style>')
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}))
 try{image.src=url;await image.decode();ctx.fillStyle='#23184e';ctx.fillRect(0,0,1920,1080);ctx.drawImage(image,0,0)
 return cv.toDataURL('image/jpeg',.99).split(',')[1]}finally{URL.revokeObjectURL(url)}
 }
 })
 const picture=async i=>Buffer.from(await page.evaluate(i=>window.picture(i),i),'base64')
 if(proof)for(const sec of [1,65,195,313,410,441,456]){
 fs.writeFileSync(file('sample'+sec+'.jpg'),await picture(sec*30))
 ff('-i',file('sample'+sec+'.jpg'),'-vf','scale=512:-1',file('check'+sec+'.png'))
 }
 const parts=[],start=Date.now()
 for(let i=0;i<n;){
 const end=Math.min(n,i===0?90:i+600)
 const name='part'+i+'.mp4'
 parts.push("file '"+name+"'")
 if(!fs.existsSync(file(name))){
 if(os.freemem()<650e6)throw Error('Low memory. Resume with --video when memory is available.')
 const child=spawn('ffmpeg',['-v','error','-y','-threads','1','-filter_threads','1','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','pipe:0','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-crf','16','-preset','veryfast','-threads','2',file('partial.mp4')],{windowsHide:true,stdio:['pipe','ignore','inherit']})
 const done=once(child,'close')
 try{for(let j=i;j<end;j++)if(!child.stdin.write(await picture(j)))await once(child.stdin,'drain')}
 finally{child.stdin.end()}
 if((await done)[0]!==0||frames(file('partial.mp4'))!==end-i)throw Error('Chunk failed '+i)
 fs.renameSync(file('partial.mp4'),file(name))
 }else if(frames(file(name))!==end-i)throw Error('Incomplete part '+name)
 i=end
 console.log(i+'/'+n,Math.round((Date.now()-start)/1000)+'s',Math.round(os.freemem()/1e6)+'MB free')
 if(proof)break
 }
 fs.writeFileSync(file('parts.txt'),parts.join('\n')+'\n')
 const dest=file(proof?'proof.mp4':'Knitter-Series-04.mp4')
 ff('-f','concat','-safe','1','-i',file('parts.txt'),'-i',file('mix.wav'),'-map','0:v','-map','1:a','-c:v','copy','-af','atempo=1.25,apad','-t',String(proof?3:n/30),'-c:a','aac','-ar','48000','-b:a','192k','-movflags','+faststart',dest)
 if(frames(dest)!==(proof?90:n))throw Error('Unexpected final count')
 console.log('Complete',dest,fs.statSync(dest).size)
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})

// Local, resumable vertical derivatives of the Series 04 master. No external calls.
const fs=require('fs'),os=require('os'),p=require('path'),{spawn,execFileSync}=require('child_process'),{once}=require('events')
const {chromium}=require(p.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'))
const edit=require('./edits.cjs')
const base=p.resolve(__dirname,'../../../videos/series-04/episode-v7'),master=p.join(base,'local-v4/Knitter-Series-04.mp4')
const timing=require(p.join(base,'timing.json')).cues
const read=f=>fs.readFileSync(f,'utf8')
const out=p.resolve(base,'../shorts-v1'),file=name=>p.join(out,name)
const ff=(...args)=>execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-nostdin','-y','-threads','2','-filter_threads','1','-filter_complex_threads','1',...args],{windowsHide:true})
const speakBreaks={1:[1.28],2:[1.16],102:[1.63],103:[2.56,4.32],14:[2.57],24:[1.31],31:[1.28],78:[1.35],79:[1.04],84:[1.05,2.87],88:[1.30,2.55]}
const stamp=t=>new Date(Math.round(1000*t)).toISOString().slice(11,23).replace('.',',')
function timeline(id){
 let head='',pos=0,srt=[],rows=[]
 for(const [num,gap,mode,label,words] of edit[id]){
   head=label||head
   const {start,end}=timing[num-1]
   const src=Math.max(0,start-.085),frames=Math.round((end-src+gap)*30)
   const final=num===edit[id].at(-1)[0]
   const times=[0,...(speakBreaks[num]||[]),end-start]
   const caps=words.split('|')
   if(times.length!==caps.length+1)throw Error('Missing timestamps')
   for(const [i,cap] of caps.entries())srt.push((srt.length+1)+'\n'+stamp(pos/30+start-src+times[i])+' --> '+stamp(pos/30+start-src+times[i+1])+'\n'+cap.replaceAll('/','\n')+'\n')
   rows.push({pos,frames,num,mode,header:head,src,final,accent:id==='regret'?'gold':'mint',times,caps,end,start})
   pos+=frames
 }
 fs.writeFileSync(file(id+'.ml.srt'),srt.join('\n'))
 return rows
}
function draw(page,row,i){
 const elapsed=i/30
 const caption=row.caps[Math.max(0,row.caps.findLastIndex((_,j)=>elapsed+row.src-row.start>=row.times[j]))]
 return page.evaluate(([r,t,left])=>window.drawShort(r,t,left),[{...row,caption},elapsed,(row.frames-i)/30]).then(data=>Buffer.from(data,'base64'))
}
function mix(id,rows){
 // Cut only at complete line boundaries. Leave a short handle on both sides of the voice.
 const filters=rows.map(({num,src,frames,end},i)=>{
    const dur=frames/30,next=timing[num].start
    const readFor=Math.min(dur,next-src-.05,end-src+.49)
    return '[0:a]atrim=start='+src+':duration='+readFor+',asetpts=PTS-STARTPTS,afade=t=in:d='+(src===0?.001:.026)+',afade=t=out:st='+(readFor-.05)+':d=.05,apad,atrim=end='+dur+'[v'+i+']'
 })
 filters.push(rows.map((_,i)=>'[v'+i+']').join('')+'concat=n='+rows.length+':v=0:a=1,volume=2dB,alimiter=limit=0.82:level=false:latency=true[out]')
 ff('-i',master,'-filter_complex',filters.join(';').replaceAll('d=.05','d=0.05'),'-map','[out]','-ar','48000',file(id+'.wav'))
}
async function main(){
 os.setPriority(0,os.constants.priority.PRIORITY_BELOW_NORMAL)
 const proof=process.argv[2]==='--proof'
 if(!proof&&process.argv[2]!=='--video')throw Error('Choose --proof or --video')
 fs.mkdirSync(out,{recursive:true})
 const portrait=read(p.join(__dirname,'portrait.js'))
 const html=read(p.join(base,'Episode.html'))
   .replace(/const shot=opening[\s\S]+?const marker=/,'const shot=seated?room:kitchen;const marker=')
   .replace('+shot+badge+', '+shot+')
   .replace('function shot(){','function shot(){return seated?room:kitchen;')
   .replace('+shot()+ribbon+fade+', '+shot()+')
   .replaceAll('316, (seated?', '412, (seated?').replace('cleaning?586:316','cleaning?586:412')
   .replaceAll('1000+9*flinch','856+9*flinch')
   .replace('const day=morning||nextDay','const day=morning')
   .replace('init().catch(fail)',portrait+'\ninit().catch(fail)')
 const hash=require('crypto').createHash('sha256').update(html).update(JSON.stringify(edit)).update(read(__filename)).update(String(fs.statSync(master).mtimeMs)).digest('hex').slice(0,10)
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--renderer-process-limit=2','--disable-background-networking']})
 try{
  const page=await browser.newPage({viewport:{width:480,height:800}})
  page.on('pageerror',e=>console.error(e.message))
  await page.setContent(html)
  await page.waitForFunction(()=>ready&&Object.keys(cues).length===107,null,{timeout:60000})
  await page.evaluate(()=>portraitSetup())
  for(const id of Object.keys(edit)){
   const rows=timeline(id),parts=[]
   const total=rows.reduce((s,r)=>s+r.frames,0)
   console.log(id,total,total/30)
   mix(id,rows)
   for(const row of rows){
    const name=hash+'-'+id+'-'+row.num+'.mp4'
    if(proof){
      for(let j=0;j<row.caps.length;j++){
        const i=Math.round((row.times[j]+.45)*30)
        fs.writeFileSync(file('test.jpg'),await draw(page,row,i))
        ff('-i',file('test.jpg'),'-vf','scale=270:480',file('check-'+row.num+'-'+j+'.png'))
      }
      continue
    }
    parts.push("file '"+name+"'")
    if(fs.existsSync(file(name)))continue
    if(os.freemem()<550e6)throw Error('Low memory. Resume with --video.')
    const encoder=spawn('ffmpeg',['-loglevel','error','-y','-threads','1','-filter_threads','1','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','pipe:0','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-crf','16','-preset','veryfast','-threads','2',file('building.mp4')],{stdio:['pipe','ignore','inherit'],windowsHide:true})
    const done=once(encoder,'close')
    try{for(let i=0;i<row.frames;i++)if(!encoder.stdin.write(await draw(page,row,i)))await once(encoder.stdin,'drain')}
    finally{encoder.stdin.end()}
    if((await done)[0])throw Error('Encoder failed')
    fs.renameSync(file('building.mp4'),file(name))
    console.log(row.num,row.pos+row.frames,'of',total)
   }
   if(proof)continue
   fs.writeFileSync(file(id+'.txt'),parts.join('\n')+'\n')
   ff('-f','concat','-safe','1','-i',file(id+'.txt'),'-i',file(id+'.wav'),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',file('Knitter-'+id+'.mp4'))
  }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})

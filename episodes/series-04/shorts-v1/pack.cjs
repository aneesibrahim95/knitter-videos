const fs=require('fs'),p=require('path'),{execFileSync:exec}=require('child_process')
const edits=require('./edits.cjs')
const out=p.resolve(__dirname,'../../../videos/series-04/shorts-v1')
const dir=p.join(out,'Delivery')
fs.mkdirSync(dir,{recursive:true})
const text=path=>fs.readFileSync(path,'utf8').trim().split(/\r?\n\r?\n/)
const source=lang=>text(p.resolve(__dirname,'../upload/cut-7/series-04.'+lang+'.srt'))
const ml=source('ml'),en=source('en')
const parts=block=>block.split(/\r?\n/)
const clean=s=>s.replace(/\s+/gu,'')
for(const name of ['RELEASE.md','Review.html'])fs.copyFileSync(p.join(__dirname,name),p.join(dir,name))
for(const [id,rows] of Object.entries(edits)){
 const name='Knitter-'+id,src=p.join(out,name+'.mp4'),cues=text(p.join(out,id+'.ml.srt'))
 let n=0
 const english=rows.map(([num,gap,mode,header,cap],i)=>{
  const count=cap.split('|').length
  const a=parts(cues[n])[1].split(' --> ')[0],b=parts(cues[n+count-1])[1].split(' --> ')[1]
  if(clean(cues.slice(n,n+count).map(t=>parts(t).slice(2).join(' ')).join(' '))!==clean(parts(ml[num-1]).slice(2).join(' ')))throw Error('Caption mismatch '+num)
  n+=count
  return [i+1,a+' --> '+b,...parts(en[num-1]).slice(2)].join('\n')
 })
 if(n!==cues.length)throw Error('Extra captions')
 fs.writeFileSync(p.join(dir,name+'.en.srt'),english.join('\n\n')+'\n')
 fs.copyFileSync(p.join(out,id+'.ml.srt'),p.join(dir,name+'.ml.srt'))
 const info=JSON.parse(exec('ffprobe',['-v','error','-show_streams','-of','json',src],{windowsHide:true}))
 const [v,a]=info.streams
 if(v.width!==1080||v.height!==1920||v.avg_frame_rate!=='30/1'||+v.nb_frames!==(id==='regret'?1002:1254)||Math.abs(v.duration-a.duration)>.04)throw Error('Invalid output')
 exec('ffmpeg',['-v','error','-xerror','-threads','2','-i',src,'-f','null','-'],{windowsHide:true})
 fs.copyFileSync(src,p.join(dir,name+'.mp4'))
 exec('ffmpeg',['-v','error','-y','-threads','1','-ss',id==='regret'?'15.8':'0.6','-i',src,'-frames:v','1','-q:v','2',p.join(dir,name+'.jpg')],{windowsHide:true})
 console.log(name,v.duration,a.duration,n,english.length)
}

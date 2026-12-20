// Validate storyboard source and timing without a browser, media decoding or rendering.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const out=path.resolve(__dirname,'../../../videos/series-04/episode-v4')
const html=fs.readFileSync(path.join(out,'Episode.html'),'utf8')
const js=html.split('<script>')[1].split('</script>')[0]
new Function(js)
const {episodeFrame,frame,takes}=new Function(js.split('const $=')[0]+';bannerWidth=undefined;return {episodeFrame,frame,takes}')()
const {cues:rows,duration}=JSON.parse(fs.readFileSync(path.join(out,'timing.json')))
const cues={}
assert.equal(rows.length,94)
for(const [i,{id,start,end}] of rows.entries()){
 assert.equal(takes[i][0],id)
 assert.ok(takes[i][2].length>1000)
 cues[id]={start:start*1.25,end:end*1.25,env:Array(1500).fill(.6)}
}
const view=(id,p=.5)=>episodeFrame(cues[id].start+(cues[id].end-cues[id].start)*p,cues)
for(const [i,{id}] of rows.entries()){
 for(const p of [0,.23,.5,.85,1]){
 const x=view(id,p)
 assert(!/NaN|undefined|Infinity/.test(x),id)
 assert.equal(x.split('<g ').length,x.split('</g>').length,id)
 assert.equal(x.split('<svg ').length,2)
 if(i<14)assert.equal(x,frame(cues[id].start+(cues[id].end-cues[id].start)*p,cues))
 }
}
for(const id of ['v_05','t_11','v_07','t_12','v_19','r_02','r_21','v_26'])assert(view(id).includes('two-striped-glasses'),id)
assert(!view('v_05').includes('plates-since-morning'))
assert(view('t_11').includes('plates-since-morning'))
assert(!view('v_26').includes('plates-since-morning'))
assert(view('v_07').includes('handle-grip'))
assert(view('k_05').includes('manu-tumbler'))
assert(!view('k_04').includes('manu-tumbler'))
assert(view('r_16').includes('രാത്രി 9 മണി'))
assert(view('e_06').includes('14416'))
console.log(rows.length,'cues,',duration,'seconds. Hook, prop and story checks passed.')

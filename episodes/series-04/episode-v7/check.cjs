// Validate storyboard source and timing without a browser, media decoding or rendering.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const out=path.resolve(__dirname,'../../../videos/series-04/episode-v7')
const html=fs.readFileSync(path.join(out,'Episode.html'),'utf8')
const js=html.split('<script>')[1].split('</script>')[0]
new Function(js)
const {episodeFrame,frame,takes}=new Function(js.split('const $=')[0]+';bannerWidth=undefined;return {episodeFrame,frame,takes}')()
const {cues:rows,duration}=JSON.parse(fs.readFileSync(path.join(out,'timing.json')))
const cues={}
assert.equal(rows.length,107)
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
for(const id of ['t_10','t_11','v_07','k_02','v_19','k_06','r_21','v_26'])assert(view(id).includes('two-striped-glasses'),id)
assert(!view('t_10').includes('plates-since-morning'))
assert(view('t_11').includes('plates-since-morning'))
assert(!view('v_26').includes('plates-since-morning'))
assert(view('v_07').includes('handle-grip'))
assert(view('k_05').includes('manu-tumbler'))
assert(!view('k_04').includes('manu-tumbler'))
assert(view('r_16').includes('രാത്രി 9 മണി'))
assert(view('e_06').includes('14416'))
const order=['k_01','t_10','t_11','v_07','k_02','k_05','v_27','v_19','e_02','r_03','r_07','r_16','r_21','x02','v_25','x03','r_04','r_05','r_08','r_15','x26','e_08']
for(let i=1;i<order.length;i++)assert(cues[order[i]].start>cues[order[i-1]].end)
for(const id of ['r_01','r_02','v_09','v_10','r_06'])assert(!cues[id])
for(const id of ['h_13','h_14','h_15','r_03','r_07','r_09'])assert(!view(id).includes('two-striped-glasses'))
for(const id of ['k_06','f_07','b_10','v_15','v_16'])assert(view(id).includes('manu-tumbler'))
assert(!cues.x01)
assert(view('x02').includes('water'))
assert(view('x23').includes('9:00'))
for(const m of js.matchAll(/(?:start|end|point)\('([a-z]_?\d+b?)'/g))assert(cues[m[1]],m[1])
console.log(rows.length,'cues,',duration,'seconds. Hook, prop and story checks passed.')


const previous=fs.readFileSync(path.join(out,'../episode-v6/Episode.html'),'utf8')
const old=new Function(previous.split('<script>')[1].split('const $=')[0]+';bannerWidth=undefined;return {episodeFrame,takes}')()
assert.deepEqual(old.takes,takes)
for(const row of rows){
 if(row.start<cues.x03.start/1.25||row.start>=cues.e_05.start/1.25){
  const {start,end}=cues[row.id]
  assert.equal(view(row.id),old.episodeFrame(start+(end-start)*.5,cues),row.id)
 }
}
for(const key of ['x11','x16','x21','x23','x26']){
 assert.notEqual(view(key,.1),view(key,.53))
}
console.log('Verified unchanged story, closing and all voice clips')

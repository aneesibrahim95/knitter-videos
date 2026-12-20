// Compose the original animated layers at portrait scale, without moving the camera.
async function portraitSetup(){
 const canvas=document.createElement('canvas')
 canvas.width=1080;canvas.height=1920
 const c=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
 const font=document.querySelector('style').textContent.match(/@font-face\s*\{[^}]+\}/)[0]
 await document.fonts.load('900 70px KnitterML','എന്നെ കെട്ടിയത് തെറ്റായോ?')
 const img=new Image(),ink='#1c153d',gold='#ffd362',mint='#67eed5'
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-clamp(x))**3
 function type(s,y,max,size,color,x=508){
   c.font='900 '+size+'px KnitterML'
   const w=c.measureText(s).width
   size=Math.min(size,Math.floor(size*max/w))
   if(size<43)throw Error('Caption too small: '+s+' '+size)
   c.font='900 '+size+'px KnitterML'
   c.textAlign='center';c.fillStyle=color;c.fillText(s,x,y)
 }
 function panel(x,y,w,h,r,color){
   c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function shade(y,to,colors){
  const fill=c.createLinearGradient(0,y,0,to)
  for(const [pos,col] of colors)fill.addColorStop(pos,col)
  c.fillStyle=fill;c.fillRect(0,y,1080,to-y)
 }
 window.drawShort=async(row,elapsed,remaining)=>{
   const {num,caption,mode,header,src,final,accent}=row
   const t=src+elapsed
   const a=accent==='gold'?gold:mint
   const shot=mode==='shout'?(elapsed<2.72?'pair':'her'):mode==='repair'?(elapsed<2.62?'him':'pair'):mode
   let cx=640,cy=340,w=765
   if(shot==='him'||shot==='her'||shot==='solo'){
     cx=shot==='her'?816:shot==='solo'?446:466;cy=274;w=435
   }
   const h=w*1140/1080
   const scene=num===14?frame(t*1.25,cues):episodeFrame(t*1.25,cues)
   const svg=scene.replace('viewBox="0 0 1280 720"','width="1080" height="1140" viewBox="'+[cx-w/2,cy-h/2,w,h].join(' ')+'"').replace('<defs>','<defs><style>'+font+'</style>')
   const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}))
   try{img.src=url;await img.decode();c.fillStyle=ink;c.fillRect(0,0,1080,1920);c.drawImage(img,0,170)}finally{URL.revokeObjectURL(url)}
   shade(170,520,[[0,ink],[.32,'#1c153dee'],[1,'#1c153d00']])
   shade(1035,1312,[[0,'#1c153d00'],[.66,'#1c153de8'],[1,ink]])
   c.textAlign='center';c.font='800 30px system-ui';c.fillStyle='#fffbeb';c.fillText('K N I T T E R',508,150)
   panel(328,136,48,5,3,a);panel(640,136,48,5,3,a)
   type(header,285+9*(1-ease(elapsed/.19)),893,83,a)
   const lines=caption.split('/')
   for(const [i,s] of lines.entries())type(s,lines.length===1?1326:1274+100*i,875,71,i===1||num===25?a:'#fffcf2')
   if(final){
     const reveal=ease((4.38-remaining)/.3)
     c.save();c.globalAlpha=reveal
     const y=1454+(1-reveal)*18
     panel(154,y,707,119,60,gold)
     type('മുഴുവൻ വീഡിയോ',y+80,538,55,ink,458)
     c.strokeStyle=ink;c.lineWidth=9;c.lineJoin='round';c.lineCap='round'
     const yp=y+60+5*Math.sin(elapsed*5)
     c.beginPath();c.moveTo(765,yp-24);c.lineTo(765,yp+23);c.moveTo(745,yp+4);c.lineTo(765,yp+24);c.lineTo(785,yp+4);c.stroke()
     c.restore()
   }
   return canvas.toDataURL('image/jpeg',.99).split(',')[1]
 }
}

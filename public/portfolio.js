const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const {sin,cos,PI,abs,pow}=Math, tau=PI*2
const menu=$('#menu')
function toggle(open){menu.setAttribute('aria-expanded',open);$('#nav').classList.toggle('open',open)}
menu.onclick=()=>toggle(!$('#nav').classList.contains('open'))
$('#nav').onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
all('[data-project]').forEach(btn=>btn.onclick=()=>{
 const d=$('#study'+btn.dataset.project)
 d.showModal();d.scrollTop=0
 if(!reduced.matches){
  gsap.fromTo(d,{opacity:.2,y:24,scale:.96},{opacity:1,y:0,scale:1,duration:.35,ease:'power3.out',overwrite:true,clearProps:'opacity,transform'})
  gsap.fromTo(d.querySelectorAll('.modal>:not(form)'),{opacity:0,y:12},{opacity:1,y:0,stagger:.04,duration:.32,overwrite:true,clearProps:'opacity,transform'})
 }
})
all('dialog').forEach(d=>d.onclick=e=>{if(e.target===d)d.close()})
all('.filters button').forEach((b,i)=>b.onclick=()=>{
 all('.filters button').forEach(t=>t.setAttribute('aria-pressed',t===b))
 all('details').forEach(d=>{d.hidden=i!==0&&Number(d.dataset.group)!==i;d.open=false})
 if(!reduced.matches)gsap.fromTo('details:not([hidden])',{opacity:.2,x:-16},{opacity:1,x:0,stagger:.047,duration:.35,ease:'power2.out',overwrite:true,clearProps:'opacity,transform'})
 ScrollTrigger.refresh()
})
all('details').forEach(d=>{
 const summary=d.querySelector('summary'),content=d.querySelector('.detail')
 let tween
 summary.onclick=e=>{
  if(reduced.matches)return
  e.preventDefault()
  if(tween?.isActive()){tween.reversed(!tween.reversed());return}
  const expand=!d.open
  d.open=true
  const finish=open=>{d.open=open;gsap.set(content,{clearProps:'height,opacity,overflow'});ScrollTrigger.refresh()}
  gsap.set(content,{overflow:'hidden',height:'auto'})
  const height=content.offsetHeight
  tween=gsap.fromTo(content,{height:expand?0:height,opacity:expand?0:1},{
   height:expand?height:0,opacity:expand?1:0,duration:.36,ease:'power2.inOut',
   onComplete:()=>finish(expand),onReverseComplete:()=>finish(!expand)
  })
 }
 d.ontoggle=()=>{if(!d.open&&tween?.isActive()){tween.kill();gsap.set(content,{clearProps:'height,opacity,overflow'})}ScrollTrigger.refresh()}
})
let seed=6313
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const flow=$('#flow'),ctx=flow.getContext('2d'),pause=$('#motion')
let w,h,size,visible=false,playing=!reduced.matches,last=0,time=0
const covers=new Set()
const stars=Array.from({length:1200},()=>[rand()*tau,.64+rand()*.76,rand(),rand()])
const layers=Array.from({length:155},(_,j)=>{
 let v=j*tau/155
 return [cos(v),sin(v),.24+.76*pow(abs(cos(v*3)),6)]
})
function render(t){
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h)
 ctx.setTransform(size,0,0,size,w*.49,h*.50)
 ctx.globalCompositeOperation='lighter'
 for(const [a,r,b,k] of stars){
  const angle=a+t*.04*k,x=r*cos(angle)*1.13,y=r*sin(angle)
  ctx.fillStyle='rgba(255,126,63,'+(.6*b*Math.max(0,1.45-r))+')'
  ctx.fillRect(x,y,.002+.005*k,.002+.005*k)
 }
 const points=[],N=innerWidth<760?156:218
 for(let i=0;i<=N;i++){
  let u=i*tau/N,A=3*u+t*.45,B=2*u-t*.36,C=u+t*.22
  let a=u+.11*sin(A),R=.72+.12*cos(A)+.06*sin(B),z=.36*sin(B+.8)+.12*sin(A)
  let nx=cos(a),ny=sin(a),r=.285+.085*cos(B+1.3)+.04*sin(A)
  let twist=1.5*u+.32*sin(B)+t*.27
  let ca=cos(twist),sa=sin(twist)
  let baseX=R*nx,baseY=.77*R*ny+.62*z
  let dx=r*ca,ex=-r*sa,dy=.77*ny*dx+.62*r*sa,ey=.77*ny*ex+.62*r*ca
  points.push([baseX,baseY,nx*dx,dy,nx*ex,ey])
 }
 ctx.lineJoin='round'
 for(let j=0;j<layers.length;j+=innerWidth<760?2:1){
  const [c,s,intensity]=layers[j]
  ctx.beginPath()
  for(let i=0;i<=N;i++){
   const p=points[i],x=p[0]+c*p[2]+s*p[4],y=p[1]+c*p[3]+s*p[5]
   ctx.lineTo(1.03*x+.24*y,.94*y-.28*x)
  }
  ctx.strokeStyle='rgba(255,'+Math.floor(56+52*intensity)+',22,'+(.12+.39*intensity)+')'
  ctx.lineWidth=.0028+.0018*intensity
  ctx.stroke()
 }
 for(let i=0;i<N;i+=2){
  let p=points[i]
  ctx.fillStyle='rgba(255,112,43,.52)'
  for(let j=0;j<155;j+=3){
   const [c,s]=layers[j],x=p[0]+c*p[2]+s*p[4],y=p[1]+c*p[3]+s*p[5]
   ctx.fillRect(1.03*x+.24*y,.94*y-.28*x,.005,.005)
  }
 }
}
function fit(){
 let ratio=Math.min(2,devicePixelRatio,1100/flow.clientWidth)
 w=flow.width=flow.clientWidth*ratio;h=flow.height=flow.clientHeight*ratio;size=Math.min(w*.372,h*.415)
 render(time)
}
function tick(seconds){
 const now=seconds*1000
 if(now-last<(innerWidth<760?55:39))return
 time+=Math.min(now-last,70)*.00085;last=now
 if(visible)render(time)
 if(covers.has('pricing'))sunlight(time)
 if(covers.has('sam'))voice(time)
}
function update(){
 gsap.ticker.remove(tick)
 if((visible||covers.size)&&playing&&!document.hidden&&!$('dialog[open]'))gsap.ticker.add(tick)
 pause.title=playing?'Pause animation':'Play animation'
 pause.setAttribute('aria-label',pause.title)
 pause.querySelector('path').setAttribute('d',playing?'M9 6v12m6-12v12':'M8 5l11 7-11 7Z')
}
new ResizeObserver(fit).observe(flow)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(flow)
pause.onclick=()=>{playing=!playing;update()}
reduced.onchange=()=>{playing=!reduced.matches;update()}
document.addEventListener('visibilitychange',update)
fit()

// Project illustrations
function surface(id){
 const a=$(id);a.width=1200;a.height=530
 const c=a.getContext('2d');return c
}
function gradient(g,...colors){colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g}
const sun=surface('#pricing')
sun.fillStyle=gradient(sun.createRadialGradient(602,263,38,602,263,650),'#ffcf75','#f66c26','#973519','#35130e','#130d0b')
sun.fillRect(0,0,1200,530)
sun.fillStyle=gradient(sun.createLinearGradient(0,85,0,350),'#fff9d6','#ffbc56','#ff6c25')
sun.beginPath();sun.arc(600,236,145,0,tau);sun.fill()
for(let j=0;j<5;j++){
 sun.beginPath();sun.moveTo(0,530)
 for(let x=0;x<=1200;x++){
  const y=296+j*32-abs(x-600)*.17+sin(x*.014+j*2)*21+cos(x*.034+j)*7+sin(x*.006)*15+rand()*4
  sun.lineTo(x,y)
 }
 sun.lineTo(1200,530);sun.fillStyle=['#c45120','#a63a15','#70250e','#3e160e','#1f1010'][j];sun.fill()
}
for(let j=0;j<6;j++){
 for(let i=-2;i<10;i++){
  let x=i*172-j*29,y=373+j*42
  sun.fillStyle=gradient(sun.createLinearGradient(x,y,x,y+40),'#663322','#160f13')
  sun.strokeStyle='#ffac68';sun.beginPath();sun.moveTo(x,y);sun.lineTo(x+162,y);sun.lineTo(x+130,y+36);sun.lineTo(x-32,y+36);sun.closePath();sun.fill();sun.stroke()
  sun.fillStyle='#ffaf6d66'
  for(let n=1;n<8;n++){sun.fillRect(x+20*n-15,y+15,1,5)}
 }
}
for(let k=0;k<190000;k++){sun.fillStyle=rand()<.5?'#fff6d116':'#09061318';sun.fillRect(rand()*1200,rand()*530,1.6,1.6)}
const wave=surface('#sam')
wave.fillStyle=gradient(wave.createRadialGradient(630,260,12,630,260,680),'#105356','#092e34','#08151b','#090e14')
wave.fillRect(0,0,1200,530)
for(let x=0;x<=1200;x+=20)for(let y=0;y<530;y+=20){wave.fillStyle='#beffff38';wave.fillRect(x,y,2,2)}
for(let j=0;j<48;j++){
 wave.beginPath()
 for(let x=0;x<=1200;x+=3){
  const m=Math.exp(-(((x-600)/420)**2))
  wave.lineTo(x,265+m*(110*sin(.017*x+j*.061)+47*cos(x*.029-j*.11)+35*sin(x*.008+j*.09)))
 }
 wave.strokeStyle='#5bfeea38';wave.stroke()
}
function cache(c){
 const a=document.createElement('canvas')
 a.width=1200;a.height=530
 a.getContext('2d').drawImage(c.canvas,0,0)
 return a
}
const sky=cache(sun),sound=cache(wave)
const dust=Array.from({length:64},()=>[rand()*1200,rand()*355,rand()*2+.6])
function sunlight(t){
 sun.drawImage(sky,0,0)
 sun.save()
 sun.globalCompositeOperation='screen'
 const halo=sun.createRadialGradient(600,200,60,600,200,330)
 halo.addColorStop(0,'rgba(255,167,67,'+(.25+.2*sin(2*t))+')')
 halo.addColorStop(1,'transparent')
 sun.fillStyle=halo;sun.fillRect(0,0,1200,530)
 for(const [x,y,r] of dust){
  const v=(y+355-(t*12*r)%355)%355
  sun.fillStyle='rgba(255,226,143,'+(.85*sin(PI*v/355))+')'
  sun.beginPath();sun.arc(x+15*sin(t+x),v,r,0,tau);sun.fill()
 }
 const k=(t*325)%2100-400
 const beam=sun.createLinearGradient(k,372,k+200,520)
 beam.addColorStop(0,'transparent');beam.addColorStop(.48,'#ffad4c33')
 beam.addColorStop(.57,'#ffeab26b');beam.addColorStop(1,'transparent')
 sun.fillStyle=beam;sun.fillRect(0,373,1200,157)
 sun.restore()
}
const amplitudes=Array.from({length:94},()=>.58+rand()*.42)
const tint=gradient(wave.createLinearGradient(0,70,0,460),'#29b4bb','#bdfff0','#3cdbd4')
function voice(t){
 wave.drawImage(sound,0,0)
 wave.lineWidth=6;wave.lineCap='round';wave.strokeStyle=tint
 for(let x=0;x<1200;x+=13){
 const pulse=.86+.14*cos(5*t+x*.019)
 const height=4+Math.exp(-(((x-600)/352)**2))*amplitudes[x/13]*pulse*(52+145*pow(abs(sin(x*.017+.8-2.2*t)),3)+46*cos(x*.052+6*t))
 wave.beginPath();wave.moveTo(x,265-height);wave.lineTo(x,265+height);wave.stroke()
 }
}
voice(0)
const observer=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting)covers.add(e.target.id);else covers.delete(e.target.id)
 update()
})
observer.observe(sun.canvas);observer.observe(wave.canvas)
all('dialog').forEach(d=>new MutationObserver(update).observe(d,{attributes:true,attributeFilter:['open']}))
gsap.registerPlugin(ScrollTrigger)
gsap.to('.progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}})
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
 const intro=gsap.timeline({defaults:{ease:'power3.out',clearProps:'transform,opacity,clipPath'}})
 intro.from('.status',{opacity:0,y:12,duration:.48})
 .from('h1>span',{clipPath:'inset(0% 0% 100% 0%)',y:27,stagger:.15,duration:.75},.08)
 .from('.copy p,.copy .btn',{opacity:0,y:15,duration:.52,stagger:.085},.44)
 .from(flow,{scale:.76,rotation:-18,opacity:0,duration:1.1},0)
 const events=new AbortController()
 all('.card').forEach(card=>{
  const opts={signal:events.signal}
  const rx=gsap.quickTo(card,'rotationX',{duration:.38,ease:'power3.out'})
  const ry=gsap.quickTo(card,'rotationY',{duration:.38,ease:'power3.out'})
  let timer
  function reset(){card.classList.remove('lit');rx(0);ry(0)}
  function aim(e){
   const r=card.getBoundingClientRect()
   const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
   card.classList.add('lit')
   card.style.setProperty('--x',x*100+'%');card.style.setProperty('--y',y*100+'%')
   rx((.5-y)*5);ry((x-.5)*6)
  }
  card.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')aim(e)},opts)
  card.addEventListener('pointerdown',e=>{
   if(e.pointerType==='mouse')return
   aim(e);clearTimeout(timer);timer=setTimeout(reset,420)
  },opts)
  card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')reset()},opts)
  card.addEventListener('pointercancel',reset,opts)
  events.signal.addEventListener('abort',()=>{clearTimeout(timer);card.classList.remove('lit')})
 })
 const hero=$('.hero')
 const shift=(x,y)=>gsap.to(flow,{xPercent:x,yPercent:y,duration:.85,ease:'power3.out',overwrite:'auto'})
 hero.addEventListener('pointermove',e=>{
  if(!playing||e.pointerType!=='mouse'||innerWidth<760)return
  const r=hero.getBoundingClientRect()
  shift((e.clientX/r.width-.5)*6,((e.clientY-r.top)/r.height-.5)*7)
 },{signal:events.signal})
 hero.addEventListener('pointerleave',()=>shift(0,0),{signal:events.signal})
 all('.block').forEach(section=>gsap.from(section,{opacity:0,y:20,duration:.55,clearProps:'all',scrollTrigger:{trigger:section,start:'top 97%',once:true}}))
 return ()=>{events.abort();gsap.killTweensOf(flow);gsap.set(flow,{clearProps:'transform,opacity'})}
})


// Run with node physics.test.cjs. Exercise the exact simulation shipped in the page.
const assert = require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {runInNewContext}=require('node:vm');
const html=readFileSync(__dirname+'/index.html','utf8');
const code=html.slice(html.indexOf('// Table coordinates'),html.indexOf('const T=THREE'));
const {MAX_SPEED,holes,ball,gap,advance,predict,X,Z,R,RANGE}=runInNewContext(code+';({MAX_SPEED,holes,ball,gap,advance,predict,X,Z,R,RANGE})');
const noop=()=>{};
function shoot(h,angle,power,step=1/120) {
  const [name,start,end,posts]=h,b=ball(start),t=ball(end);
  b.vx=MAX_SPEED*power*Math.cos(angle); b.vz=MAX_SPEED*power*Math.sin(angle);
  let foul=false,rails=0;
  for(let i=0;i<600 && !foul && Math.hypot(b.vx,b.vz)>1e-7;i++) {
    advance(b,step,posts,t,noop,(_,hit)=>{if(hit)foul=true;else rails++});
    assert(Math.abs(b.x)<=X-R+1e-6 && Math.abs(b.z)<=Z-R+1e-6);
    for(const [x,z,r] of posts) assert(Math.hypot(b.x-x,b.z-z)>=R+r-1e-6);
  }
  return [foul,gap(b,t),rails,b,t];
}
for(const step of [1/60,1/120,1/240]){
  const [f,g]=shoot(holes[0],0,Math.sqrt(8.279/RANGE),step);
  assert(!f && Math.abs(g-.001)<1e-8);
  assert(shoot(holes[0],0,Math.sqrt(8.28/RANGE),step)[0]);
}
let [hit,dist,rails,b,t]=shoot(holes[0],0,1);
assert(hit && t.vx>0 && Math.abs(b.vx/t.vx-0.03/.97)<1e-8);
for (const offset of [.719999,.72,.720001]){
  assert.equal(shoot(['',[-5,0],[4,offset],[]],0,1)[0],offset<=.72);
}
// Known bank shots, in degrees and percent. Each must finish within 3 mm.
const routes=[[-38,63],[47,76],[-18,81],[-50,84],[-44,73],[-16,92]];
assert.equal(holes.length,routes.length);
holes.forEach((hole,i)=>{
  const [angle,power]=routes[i];
  const [foul,gap,rails]=shoot(hole,angle*Math.PI/180,power/100);
  assert(!foul && gap>0 && gap<.03 && rails>0,hole[0]);
});
// Preview must not move either ball or diverge from fixed-step play.
for(const [i,h] of holes.entries()){
  const a=ball(h[1]),b=ball(h[2]),original=JSON.stringify([a,b]);
  for(const [deg,p] of [routes[i],[0,1],[0,49],[0,52],[0,100],[37,99],[-90,92]]){
    const angle=deg*Math.PI/180;
    const preview=predict(a,b,h[3],angle,p);
    const [hit,,,stop]=shoot(h,angle,p/100);
    const [x,z]=preview.points.at(-1);
    assert.equal(preview.contact,hit);
    assert(Math.hypot(x-stop.x,z-stop.z)<1e-7);
    assert.equal(JSON.stringify([a,b]),original);
  }
}
console.log('Passed preview, contact, near miss, restitution, stopping distance and six bank shots.');

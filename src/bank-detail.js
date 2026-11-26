// Deterministic, perspective-scaled microgeometry over the photographic bank.
export const BANK_DETAILS={
 vajgar:[.86,.14,.08,.22,0],jarosov:[.94,.08,.12,.12,0],vlkov:[.12,.32,.04,.04,0],
 hejtman:[.78,.16,.10,.36,0],stankov:[.36,.20,.72,.12,1],lipno:[.26,.92,.09,.04,0],
 orlik:[.16,1,.29,.02,1],hnevkovice:[.35,.78,.16,.10,0],jordan:[.68,.30,.05,.16,0],
 nezarka3:[.55,.29,.80,.24,1],luznice10a:[.82,.23,.36,.36,0],luznice10b:[.14,.38,.07,.08,0],
 luznice10c:[.43,.26,.65,.18,1],zadnikouty:[.52,.12,.90,.25,1],vlkovmala:[.23,.24,.08,.17,0]
};
export function bankRandom(id){let s=2166136261;for(const ch of id)s=Math.imul(s^ch.charCodeAt(0),16777619);return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
export function paintBankDetails(c,w,h,shore,id,high=true){
 const [grass,stone,root,reeds,forest]=BANK_DETAILS[id]||BANK_DETAILS.vajgar,r=bankRandom(id);
 const unit=Math.max(.65,Math.min(1.5,h/760)),area=Math.max(1,w*(h-shore)),density=Math.min(2.1,area/160000)*(high?1:.55);
 const pos=()=>{const t=Math.pow(r(),.85);return [r()*w,shore+12+t*(h-shore-12),unit*(.32+t*1.15)];};
 const colors=forest?['#444b2c','#62663a','#85824d','#343e25']:['#465b29','#718345','#8b9855','#a4a56a'];
 c.save();c.globalCompositeOperation='source-atop';
 // Gravel is individually faceted, with a soft contact shadow and uneven highlights.
 for(let i=0;i<Math.ceil(340*stone*density);i++){
  const [x,y,k]=pos(),a=(1+r()*5)*k,b=a*(.28+r()*.32),tone=65+Math.floor(r()*85);
  c.save();c.translate(x,y);c.rotate((r()-.5)*1.2);
  c.fillStyle='rgba(20,20,15,.24)';c.beginPath();c.ellipse(1*k,b*.6,a*1.15,b*.7,0,0,Math.PI*2);c.fill();
  const g=c.createLinearGradient(0,-b,0,b);g.addColorStop(0,'rgb('+(tone+37)+','+(tone+31)+','+(tone+22)+')');g.addColorStop(1,'rgb('+tone+','+(tone-3)+','+(tone-9)+')');
  c.fillStyle=g;c.beginPath();c.moveTo(-a,0);c.lineTo(-a*.65,-b*.8);c.lineTo(a*.22,-b);c.lineTo(a,-b*.12);c.lineTo(a*.72,b*.78);c.lineTo(-a*.38,b);c.closePath();c.fill();c.restore();
 }
 // Exposed branching roots and small dry twigs, behind the grass.
 for(let i=0;i<Math.ceil(13*root*density);i++){
  const [x,y,k]=pos(),len=(12+r()*34)*k,dir=r()<.5?-1:1;
  for(let j=0;j<3;j++){const dy=(j-1)*len*.24;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+dir*len*.35,y+dy*.2,x+dir*len*(1-j*.19),y+dy);c.strokeStyle='rgba(39,30,22,.68)';c.lineWidth=(3-j*.7)*k;c.lineCap='round';c.stroke();c.strokeStyle='rgba(143,115,79,.38)';c.lineWidth=.6*k;c.stroke();}
 }
 // Blades clustered into irregular tufts, not evenly distributed lines.
 for(let i=0;i<Math.ceil(150*grass*density);i++){
  const [x,y,k]=pos(),n=4+Math.floor(r()*5);
  for(let j=0;j<n;j++){const dx=(r()-.5)*11*k,lean=(r()-.5)*12*k,len=(3+r()*12)*k;c.beginPath();c.moveTo(x+dx,y);c.quadraticCurveTo(x+dx+lean*.25,y-len*.7,x+dx+lean,y-len);c.strokeStyle=colors[Math.floor(r()*colors.length)];c.globalAlpha=.42+r()*.38;c.lineWidth=(.5+r()*.65)*k;c.stroke();}
 }
 c.restore();
 // Sparse emergent shoreline vegetation; keep the center open for casting.
 c.save();
 for(let i=0;i<Math.ceil(45*reeds*density);i++){
  const x=(r()<.5?r()*.18:.82+r()*.18)*w,y=shore+9+r()*h*.04,k=unit*(.6+r()*.5),len=(12+r()*32)*k,lean=(r()-.5)*18*k;
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*.3,y-len*.55,x+lean,y-len);c.strokeStyle=colors[Math.floor(r()*colors.length)];c.globalAlpha=.78;c.lineWidth=1.15*k;c.stroke();
  c.beginPath();c.moveTo(x+lean*.25,y-len*.42);c.quadraticCurveTo(x+lean*.25+9*k,y-len*.68,x+lean*.25+15*k,y-len*.65);c.strokeStyle=colors[1];c.lineWidth=.9*k;c.stroke();
 }
 c.restore();
}

// Finds a way through any Inkdrop page. Runs inside the game.
const ACT=[[0,1,0],[0,1,1],[1,0,0],[1,0,1],[0,0,0]];
window.solve=(L,from,goals,cap)=>{// breadth first over coarse states, six steps at a time
 const seen=new Map(),key=s=>(((s.x/18)|0)*64+((s.y/18)|0))*1024+(Math.round(s.vx/240)+4)*128+(Math.round(s.vy/300)+4)*16+(s.g?8:0)+(s.w+1)*2+(s.was?1:0);let q=[{s:from,p:null,n:0}],hit=goals.map(()=>null),win=null,cnt=0;const reach=new Set();
 while(q.length&&cnt<cap){const nx=[];for(const o of q){for(const [l,r,j] of ACT){const s={...o.s};let ok=true;for(let i=0;i<8;i++){drop(L,s,l,r,j,null,null);if(s.dead){ok=false;break}for(let g=0;g<goals.length;g++)if(!hit[g]&&Math.hypot(goals[g][0]-s.x,goals[g][1]-s.y)<22)hit[g]={...s,won:false};if(s.won)break}if(!ok)continue;cnt++;const c={s,p:o,a:[l,r,j]};if(s.won){if(!win)win=c;continue}const k=key(s),e=seen.get(k)||0;if(e>=(L.wasps.length+L.beams.length?2:1))continue;seen.set(k,e+1);nx.push(c)}}q=nx;if(win&&hit.every(Boolean))break}
 return {win,hit,cnt}};

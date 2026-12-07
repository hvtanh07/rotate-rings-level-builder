import fs from 'fs';
const L=JSON.parse(fs.readFileSync('src/data/levels.json')).levels;
const split=l=>{const base=[],mod=[];let seenOther=false;for(const r of l.rings){const t=r.shape.type;if(t===6||t===9){seenOther=true;continue}
 const p={t,r:r.shape.radius,x:r.position.x,y:r.position.y};(seenOther&&t===1?mod:base).push(p)}return{base,mod}};
const S=L.map(split);
function match(A,B,dx,dy,mx){let m=0;const used=new Set();for(const a of A){for(let j=0;j<B.length;j++){if(used.has(j))continue;const b=B[j];if(a.t===b.t&&Math.abs(a.r-b.r)<0.06&&Math.hypot(mx*a.x+dx-b.x,a.y+dy-b.y)<0.35){m++;used.add(j);break}}}return m}
export function sim(A,B){if(!A.length||!B.length)return 0;let best=0;for(const mx of [1,-1])for(const a of A)for(const b of B){if(a.t!==b.t||Math.abs(a.r-b.r)>0.06)continue;const m=match(A,B,b.x-mx*a.x,b.y-a.y,mx);if(m>best)best=m}return best/Math.max(A.length,B.length)}
const sig=m=>m.map(p=>p.r.toFixed(2)).sort().join(',');
console.log('n base mod-signature');
S.forEach((s,i)=>console.log(i+1,s.base.length,s.mod.length,sig(s.mod)));
const out=[];
for(let i=0;i<40;i++)for(let j=i+1;j<40;j++){const s=sim(S[i].base,S[j].base);if(s>=0.5)out.push([i+1,j+1,s.toFixed(2)])}
out.sort((a,b)=>b[2]-a[2]);console.log('BASE pairs >=0.5\n'+out.map(o=>o.join(' ')).join('\n'));

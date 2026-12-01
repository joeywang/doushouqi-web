// Board indices run from the blue back rank (0..6) to red (56..62).
const Jungle = (() => {
  const den = side => side === 1 ? 59 : 3;
  const trap = i => [2,4,10].includes(i) ? -1 : [52,58,60].includes(i) ? 1 : 0;
  const water = i => i >= 21 && i < 42 && [1,2,4,5].includes(i%7);
  function initial() {
    const b = Array(63).fill(0);
    for (const [i,p] of [[0,7],[6,6],[8,4],[12,2],[14,1],[16,5],[18,3],[20,8]]) { b[i]=-p; b[62-i]=p; }
    return b;
  }
  function targets(b,i) {
    const p=Math.abs(b[i]), s=Math.sign(b[i]), out=[];
    if (!s) return out;
    for (const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]]) {
      let x=i%7+dx,y=Math.floor(i/7)+dy, j=y*7+x;
      if(x<0||x>6||y<0||y>8) continue;
      if(water(j)&&p!==1) {
        if(p!==6&&p!==7) continue;
        while(water(j)&&!b[j]) { x+=dx; y+=dy; j=y*7+x; }
        if(water(j)) continue;
      }
      if(j===den(s)||Math.sign(b[j])===s) continue;
      if(b[j]) {
        if(water(i)!==water(j)) continue;
        const q=Math.abs(b[j]);
        if(trap(j)!==s && (trap(i)===-s || (p===8 && q===1) || (p<q && !(p===1 && q===8)))) continue;
      }
      out.push(j);
    }
    return out;
  }
  const moves=(b,s)=>b.flatMap((p,i)=>Math.sign(p)===s?targets(b,i).map(j=>[i,j]):[]);
  function apply(b,[i,j]) {const n=b.slice(); n[j]=n[i]; n[i]=0; return n;}
  function winner(b,turn) {if(b[3]>0)return 1; if(b[59]<0)return -1; return moves(b,turn).length?0:-turn;}
  function score(b,s) {
    return b.reduce((v,p,i)=>{if(!p)return v; const t=Math.sign(p),d=den(-t);
      const distance=Math.abs(i%7-3)+Math.abs(Math.floor(i/7)-Math.floor(d/7));
      return v+s*t*(25+Math.abs(p)*5-distance*1.6-(trap(i)===-t?12:0));},0);
  }
  function choose(b,s) {
    let best=null, high=-Infinity;
    for(const m of moves(b,s)) {
      const next=apply(b,m); if(winner(next,-s)===s)return m;
      let low=Infinity;
      for(const r of moves(next,-s)) {const n=apply(next,r);low=Math.min(low,winner(n,s)===-s?-10000:score(n,s));}
      low+=Math.random()*1.2; if(low>high){high=low;best=m;}
    }
    return best;
  }
  return {initial,targets,apply,winner,choose,water,trap,den};
})();
if(typeof module!=='undefined') module.exports=Jungle;

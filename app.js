'use strict';
const $=id=>document.getElementById(id), names='·鼠猫狗狼豹虎狮象';
let b,turn,history,selected,timer,mode='ai',last;
function start(){clearTimeout(timer);b=Jungle.initial();turn=1;history=[];selected=null;last=null;render();}
const side=s=>s===1?'红':'蓝';
function render(){
  const win=Jungle.winner(b,turn), allowed=selected===null?[]:Jungle.targets(b,selected);
  $('status').textContent=win?side(win)+'方获胜！':side(turn)+'方走棋';
  $('hint').textContent=win?'可以悔棋复盘，或重新开局。':mode==='ai'&&turn===-1?'电脑正在思考…':selected===null?'请选择'+side(turn)+'方棋子。':`已选${names[Math.abs(b[selected])]}，${allowed.length?'点标记处走棋。':'暂无合法走法，请换一枚。'}`;
  $('undo').disabled=!history.length;
  $('board').replaceChildren(...b.map((p,i)=>{
    const btn=document.createElement('button');const land=Jungle.water(i)?'河':Jungle.trap(i)?'陷阱':[3,59].includes(i)?'兽穴':'';
    btn.className=['cell',land==='河'?'river':land?'special':'',selected===i?'selected':'',allowed.includes(i)?'target':'',last?.includes(i)?'last':''].join(' ');
    btn.setAttribute('aria-label',`${Math.floor(i/7)+1}行${i%7+1}列 ${land} ${p?side(Math.sign(p))+names[Math.abs(p)]:'空'}`);
    if(p){const chip=document.createElement('span');chip.className='piece '+(p>0?'red':'blue');chip.textContent=names[Math.abs(p)];const tag=document.createElement('span');tag.className='tag';tag.textContent=`${side(Math.sign(p))} ${Math.abs(p)}`;chip.append(tag);btn.append(chip);}else btn.textContent=land==='河'?'≈':land;
    btn.onclick=()=>{if(win||(mode==='ai'&&turn===-1))return;if(allowed.includes(i))move([selected,i]);else{selected=Math.sign(p)===turn&&selected!==i?i:null;render();}};return btn;
  }));
}
function move(m){history.push({b,turn,last});b=Jungle.apply(b,m);last=m;turn=-turn;selected=null;render();
 if(mode==='ai'&&turn===-1&&!Jungle.winner(b,turn))timer=setTimeout(()=>move(Jungle.choose(b,turn)),320);
}
$('undo').onclick=()=>{clearTimeout(timer);do{const state=history.pop();if(!state)return;({b,turn,last}=state);}while(mode==='ai'&&turn!==1&&history.length);selected=null;render();};
$('reset').onclick=()=>{if(!history.length||confirm('结束本局，重新开局？'))start();};
$('mode').onchange=()=>{if(history.length&&!confirm('切换模式会重新开局，继续吗？')){$('mode').value=mode;return;}mode=$('mode').value;start();};start();

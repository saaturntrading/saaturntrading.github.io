(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var KEY='saaturn-read',read=[];try{read=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
if(!Array.isArray(read))read=[];
function save(){try{localStorage.setItem(KEY,JSON.stringify(read))}catch(e){}}
function marks(){$$('[data-l]').forEach(function(a){a.classList.toggle('read-ok',read.indexOf(a.getAttribute('data-l'))>-1)});
 var all=$$('.cols [data-l]').map(function(a){return a.getAttribute('data-l')}),n=all.filter(function(x){return read.indexOf(x)>-1}).length,p=$('#prog');
 if(p){p.hidden=!n;p.textContent='You have read '+n+' of '+all.length+' lessons. This is saved only in this browser.'}
 var go=$('#go');if(go&&n){var nx=all.filter(function(x){return read.indexOf(x)<0})[0];if(nx){go.href=nx+'.html';go.textContent='Continue learning'}}
 $$('[data-set]').forEach(function(t){var s=t.getAttribute('data-set').split(' '),d=s.filter(function(x){return read.indexOf(x)>-1}).length;if(d)$('.n',t).textContent=d+' of '+s.length+' lessons read'})}
var rs=function(x,d){return '₹'+x.toLocaleString('en-IN',{maximumFractionDigits:d==null?2:d})};
/* side menu */
var cur=$('.side [aria-current]');if(cur&&window.innerWidth>860){var sb=$('.side');sb.scrollTop=cur.offsetTop-sb.clientHeight/2}
/* replay */
var rp=$('.re');if(rp)rp.addEventListener('click',function(){var f=rp.closest('.plot');f.classList.remove('play');void f.offsetWidth;f.classList.add('play')});
/* read button */
var mk=$('#mark');if(mk){var id=mk.getAttribute('data-id'),pm=function(){var on=read.indexOf(id)>-1;mk.setAttribute('aria-pressed',on);mk.textContent=on?'Marked as read':'Mark as read'};
 mk.addEventListener('click',function(){var i=read.indexOf(id);if(i>-1)read.splice(i,1);else read.push(id);save();pm();marks()});pm()}
/* quiz */
var qz=$('.quiz');if(qz)$$('.ops button',qz).forEach(function(b){b.addEventListener('click',function(){var ok=b.hasAttribute('data-ok');$$('.ops button',qz).forEach(function(x){x.disabled=true;if(x.hasAttribute('data-ok'))x.classList.add('ok')});if(!ok)b.classList.add('no');
 var w=$('.why',qz);w.textContent=(ok?'Correct. ':'Not quite. ')+w.getAttribute('data-w')})});
/* library menu */
var lib=$('#lib'),menu=$('#menu');if(lib&&menu){var small=function(){return window.innerWidth<=860},f=$('#find'),secs=$$('.cols section',menu);
 lib.setAttribute('role','button');lib.setAttribute('aria-expanded','false');
 var here=location.pathname.split('/').pop();$$('.cols li a',menu).forEach(function(x){if(x.getAttribute('href')===here){x.setAttribute('aria-current','page');x.closest('section').classList.add('open')}});
 var tog=function(on,back){menu.hidden=!on;lib.setAttribute('aria-expanded',on);if(!on&&back)lib.focus()};
 lib.addEventListener('click',function(e){e.preventDefault();tog(menu.hidden)});lib.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();tog(menu.hidden)}});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!menu.hidden)tog(false,true)});
 document.addEventListener('click',function(e){if(!menu.hidden&&!menu.contains(e.target)&&!lib.contains(e.target))tog(false)});
 $$('.cols h3 a',menu).forEach(function(x){x.addEventListener('click',function(e){if(!small())return;e.preventDefault();var s=x.closest('section'),o=s.classList.contains('open');secs.forEach(function(y){y.classList.remove('open')});if(!o)s.classList.add('open')})});
 f.addEventListener('input',function(){var q=f.value.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().split(' '),any=0;secs.forEach(function(s){var n=0;$$('li',s).forEach(function(l){var t=(' '+l.firstChild.getAttribute('data-l')+' '+l.textContent).toLowerCase().replace(/[^a-z0-9]+/g,' ');var k=q.every(function(w){return t.indexOf(' '+w)>-1});l.hidden=!k;if(k)n++});s.hidden=!n;any+=n;if(f.value.trim())s.classList.add('open');else s.classList.remove('open')});var z=$('#none');z.textContent=any?'':'No lesson matches that. Try a shorter word.';z.hidden=any>0})}
marks();
/* calculators */
var g=function(i){return parseFloat($('#'+i).value)},show=function(o,a,msg){o.textContent='';a.forEach(function(r){var d=document.createElement('div'),b=document.createElement('b');b.textContent=r[1];d.appendChild(b);d.appendChild(document.createTextNode(r[0]));o.appendChild(d)});if(msg){var p=document.createElement('p');p.textContent=msg;o.appendChild(p)}};
var cf=$('#calc');if(cf){var o=$('#o'),out=function(a,m){show(o,a,m)};
 var calc=function(){var a=g('a'),r=g('r'),n=g('n'),s=g('s');
  if(!(a>0&&r>0&&r<=100&&n>0&&s>0))return out([],'Enter a value above zero in every box, with risk up to 100%.');
  var d=Math.abs(n-s);if(!d)return out([],'Entry and stop loss cannot be the same price.');
  var q=Math.floor(a*r/100/d+1e-9);if(q<1)return out([],'At this risk even one share is too many. One share risks '+rs(d)+'.');
  out([['Shares',q.toLocaleString('en-IN')],['Loss at the stop',rs(q*d)],['Position value',rs(q*n,0)]],q*n>a?'The position is larger than your account, so it would need leverage.':'')};
 cf.addEventListener('input',calc);cf.addEventListener('submit',function(e){e.preventDefault()});calc()}
var sg=function(x){return (x<0?'−':x>0?'+':'')+rs(Math.abs(x),0)};
var xf=$('#xcalc');if(xf){var xr=function(){var w=g('xw')/100,a=g('xa'),l=g('xl'),c=g('xc'),o=$('#xo');
  if(!(w>=0&&w<=1&&a>=0&&l>=0&&c>=0)||a+l===0)return show(o,[],'Enter a win rate from 0 to 100 and amounts of zero or more.');
  var x=w*a-(1-w)*l-c,be=(l+c)/(a+l)*100;show(o,[['Average result per trade',sg(x)],['Average over 100 trades',sg(x*100)],['Win rate to break even',be>100?'Not possible':be.toFixed(1)+'%']],x<0?'With these numbers the average trade loses money. Keep the size tiny while you improve the win size, the loss size or the costs.':'')};
 xf.addEventListener('input',xr);xf.addEventListener('submit',function(e){e.preventDefault()});xr()}
var df=$('#dcalc');if(df){var dr=function(){var l=g('dl'),o=$('#do');if(!(l>=0&&l<100))return show(o,[],'Enter a loss from 0 to 99.9%.');show(o,[['Gain needed to recover',(l/(100-l)*100).toFixed(1)+'%']])};
 df.addEventListener('input',dr);df.addEventListener('submit',function(e){e.preventDefault()});dr()}
/* twenty traders */
var sm=$('#sim');if(sm){var runs=[],cnt=20,ds=function(){var W=sm.clientWidth,H=sm.clientHeight,hi=5,lo=-5;runs.forEach(function(r){r.forEach(function(v){if(v>hi)hi=v;if(v<lo)lo=v})});sm.setAttribute('viewBox','0 0 '+W+' '+H);
  var y=function(v){return 12+(hi-v)/(hi-lo)*(H-24)},x=function(i){return 8+i/cnt*(W-16)},s='<path d="M8 '+y(0)+'H'+(W-8)+'" stroke="#8495af" stroke-dasharray="4 4"/><text x="8" y="'+(y(0)+17)+'" fill="#a9b8ce" font-size="12">Starting amount</text>';
  runs.forEach(function(r){s+='<path d="M'+r.map(function(v,i){return x(i).toFixed(1)+' '+y(v).toFixed(1)}).join('L')+'" fill="none" stroke="'+(r[r.length-1]<0?'#f0525f':'#22c55e')+'" stroke-width="1.6" opacity=".8"/>'});sm.innerHTML=s};
 var go2=function(k){cnt=k;runs=[];for(var a=0;a<20;a++){var r=[0];for(var i=0;i<k;i++)r.push(r[i]+(Math.random()<.4?2:-1));runs.push(r)}ds();var l=runs.filter(function(r){return r[k]<0}).length;$('#simt').textContent='After '+k+' trades, '+l+' of these 20 traders '+(l===1?'is':'are')+' in loss. Run it again and the number changes.'};
 $$('[data-sim]').forEach(function(b){b.addEventListener('click',function(){go2(+b.getAttribute('data-sim'))})});window.addEventListener('resize',ds);go2(20)}
/* practice trade */
var box=$('#chart');if(box&&window.PRACTICE){
 var P=window.PRACTICE,k=0,S,n,stop,state,timer,sl=$('#stop'),NS='http://www.w3.org/2000/svg';
 var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var say=function(t,l){var e=$('#say');e.textContent=t+' ';if(l){var a=document.createElement('a');a.href=l[0]+'.html';a.textContent=l[1];e.appendChild(a)}};
 var load=function(){clearInterval(timer);S=P[k];n=S.h;state='set';stop=S.start;sl.min=S.min;sl.max=S.max;sl.step=.1;sl.value=stop;sl.disabled=false;$('#ttl').textContent=S.title;$('#play').textContent='Play the trade';$('#play').disabled=false;box.classList.remove('done');say(S.ask);draw();nums()};
 var qty=function(){return Math.floor(1000/(S.entry-stop)+1e-9)};
 var nums=function(x){var d=S.entry-stop;$('#r1').textContent=rs(d);$('#r2').textContent=qty().toLocaleString('en-IN');$('#r3').textContent='1 : '+((S.target-S.entry)/d).toFixed(1);var e=$('#r4');e.textContent=x==null?'Not played':(x<0?'−':'+')+rs(Math.abs(x),0);e.style.color=x==null?'':x<0?'#ff8a94':'#4ade80';sl.setAttribute('aria-valuetext','₹'+stop.toFixed(1))};
 var draw=function(){var W=box.clientWidth,H=box.clientHeight,R=62,T=14,B=14;box.setAttribute('viewBox','0 0 '+W+' '+H);
  var y=function(p){return T+(S.hi-p)/(S.hi-S.lo)*(H-T-B)},N=S.c.length,dx=(W-R-10)/N,x=function(i){return 10+(i+.5)*dx},s='',X0=x(S.h-1);
  for(var j=0;j<6;j++){var p=S.lo+(S.hi-S.lo)*(j+.5)/6;s+='<path d="M0 '+y(p)+'H'+(W-R)+'" stroke="#1e2a40"/><text x="'+(W-R+8)+'" y="'+(y(p)+4)+'" fill="#8495af">'+p.toFixed(1)+'</text>'}
  s+='<rect x="'+X0+'" y="'+y(S.target)+'" width="'+(W-R-X0)+'" height="'+(y(S.entry)-y(S.target))+'" fill="#22c55e" opacity=".13"/><rect x="'+X0+'" y="'+y(S.entry)+'" width="'+(W-R-X0)+'" height="'+Math.max(0,y(stop)-y(S.entry))+'" fill="#f0525f" opacity=".18"/>';
  if(S.level)s+='<path d="M10 '+y(S.level)+'H'+(W-R)+'" stroke="#7db2ff" stroke-dasharray="4 5" opacity=".8"/><text x="12" y="'+(y(S.level)-7)+'" fill="#7db2ff">'+S.lname+'</text>';
  var w=Math.max(2,dx*.62);for(var i=0;i<n;i++){var c=S.c[i],u=c[3]>=c[0],q=u?'#22c55e':'#f0525f';s+='<path d="M'+x(i)+' '+y(c[1])+'V'+y(c[2])+'" stroke="'+q+'" stroke-width="1.4"/><rect x="'+(x(i)-w/2)+'" y="'+y(Math.max(c[0],c[3]))+'" width="'+w+'" height="'+Math.max(1.5,Math.abs(y(c[0])-y(c[3])))+'" fill="'+q+'"/>'}
  var tg=y(stop)-y(S.entry)<23?23-(y(stop)-y(S.entry)):0;[['Target',S.target,'#15803d'],['Entry',S.entry,'#2468e5'],['Stop',stop,'#c62839']].forEach(function(L){var Y=y(L[1]);s+='<path d="M'+X0+' '+Y+'H'+(W-R)+'" stroke="'+(L[2]==='#15803d'?'#22c55e':L[2]==='#2468e5'?'#5b9cf8':'#f0525f')+'" stroke-width="1.6"/><rect x="'+(W-R+1)+'" y="'+(Y-11+(L[0]==='Stop'?tg:0))+'" width="'+(R-3)+'" height="22" rx="3" fill="'+L[2]+'"/><text x="'+(W-R/2)+'" y="'+(Y+4+(L[0]==='Stop'?tg:0))+'" fill="#fff" text-anchor="middle" font-weight="600">'+L[1].toFixed(1)+'</text><text x="'+(W-R-8)+'" y="'+(Y+(L[0]==='Stop'?16:-7))+'" fill="#eef2f9" text-anchor="end" font-weight="600">'+L[0]+'</text>'});
  if(state==='set'){var Y=y(stop);s+='<circle cx="'+(X0+24)+'" cy="'+Y+'" r="9" fill="#f0525f" stroke="#fff" stroke-width="2"/><path d="M'+(X0+21)+' '+(Y-2)+'h6M'+(X0+21)+' '+(Y+2)+'h6" stroke="#fff" stroke-width="1.5"/>'}
  box.innerHTML='<g font-family="Poppins,Segoe UI,Arial,sans-serif" font-size="12">'+s+'</g>';box._p=function(py){return S.hi-(py-T)/(H-T-B)*(S.hi-S.lo)}};
 var set=function(v){stop=Math.round(Math.min(S.max,Math.max(S.min,v))*10)/10;sl.value=stop;draw();nums()};
 sl.addEventListener('input',function(){if(state==='set')set(parseFloat(sl.value))});
 var drag=false;box.addEventListener('pointerdown',function(e){if(state!=='set')return;drag=true;try{box.setPointerCapture(e.pointerId)}catch(x){}mv(e)});
 var mv=function(e){if(drag&&state==='set')set(box._p(e.clientY-box.getBoundingClientRect().top))};box.addEventListener('pointermove',mv);['pointerup','pointercancel'].forEach(function(t){box.addEventListener(t,function(){drag=false})});
 var fin=function(res){state='done';box.classList.add('done');draw();var pl=res?qty()*(res[1]-S.entry):qty()*(S.c[S.c.length-1][3]-S.entry),t=res?res[0]:'open';nums(pl);
  var m=S.end[t];if(t==='stop'&&S.tight&&stop>S.tight)m=S.end.tight;say(m[0],[m[1],m[2]]);$('#play').textContent=k<P.length-1?'Next chart':'Start again';$('#play').disabled=false};
 $('#play').addEventListener('click',function(){if(state==='done'){k=(k+1)%P.length;load();return}
  state='run';sl.disabled=true;this.disabled=true;say('Candles are printing.');var res=null;
  var step=function(){var c=S.c[n];n++;if(!res){if(c[0]<=stop)res=['gap',c[0]];else if(c[2]<=stop)res=['stop',stop];else if(c[1]>=S.target)res=['target',S.target];if(res&&res[0]==='gap'&&!S.end.gap)res[0]='stop'}
   draw();if(res)nums(qty()*(res[1]-S.entry));if(n>=S.c.length){clearInterval(timer);fin(res)}};
  if(calm){while(n<S.c.length)step()}else timer=setInterval(step,190)});
 window.addEventListener('resize',draw);load()}
})();

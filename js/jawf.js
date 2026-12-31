/* Al-Jawf only: the branch of the month (home), the filling tin and the acidity reader (zayt.html) */
(function(){
'use strict';
var d=document,$=function(i){return d.getElementById(i)},w=$('when');
if(w){var M=JSON.parse(w.dataset.months),bs=[].slice.call(w.querySelectorAll('[data-m]')),fr=[].slice.call(w.querySelectorAll('.fru ellipse')),fs=[].slice.call(w.querySelectorAll('.fru path')),fl=w.querySelector('.flo'),
 set=function(n){var m=M[n];$('g-d').textContent=m[0]+'°';$('g-n').textContent=m[1]+'°';$('g-t').textContent=m[2];$('g-s').textContent=m[6];
  fr.forEach(function(e,i){e.setAttribute('fill',m[3]);e.style.transform='scale('+(m[4]*(1-(i%3)*.07)).toFixed(2)+')'});fs.forEach(function(e){e.style.opacity=m[4]?1:0});fl.style.opacity=m[5];bs.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===n))})};
 bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});set(new Date(Date.now()+108e5).getUTCMonth())}
var p=$('pour');
if(p){var box=p.querySelector('.pour'),li=[].slice.call(p.querySelectorAll('.stp li')),lv=p.querySelector('.lv'),out=p.querySelector('output'),b=[].slice.call(p.querySelectorAll('[data-go]')),k=0;p.classList.add('js');
 var go=function(s){k=Math.max(0,Math.min(li.length-1,k+s));li.forEach(function(e,i){e.classList.toggle('on',i===k)});lv.style.transform='translateY('+(225-225*k/(li.length-1))+'px)';out.textContent=(k+1)+' من '+li.length;b[0].disabled=k===0;b[1].textContent=k===li.length-1?'من أول':'كمّل';if(s>0){box.classList.remove('on');void box.offsetWidth;box.classList.add('on')}};
 b.forEach(function(e){e.addEventListener('click',function(){var s=+e.dataset.go;if(s>0&&k===li.length-1){k=0;go(0)}else go(s)})});go(0)}
var a=$('ac');
if(a){var T=[[.8,'بكر ممتاز. حده 0.8%، وهذا اللي تاكله على خبزك.'],[2,'بكر. طيب للأكل، بس أقل من الممتاز.'],[3.3,'بكر عادي. حموضته عالية، وبعض الدول ما تسمح ببيعه للناس مباشرة.'],[9,'ما يؤكل كذا. يروح للتكرير أو لاستعمال ثاني مثل الصابون.']],r=function(){var v=+a.value/10,t=T.filter(function(x){return v<=x[0]+1e-9})[0];$('ac-v').textContent=v.toFixed(1)+'%';$('ac-t').textContent=t[1];a.setAttribute('aria-valuetext',v.toFixed(1)+' بالمئة')};a.addEventListener('input',r);r()}
})();

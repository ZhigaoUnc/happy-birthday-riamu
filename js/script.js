const $=id=>document.getElementById(id);
const cards=[{"n": "awakeamu", "img": "assets/images/awakeamu.jpg"},
{"n": "riamutar", "img": "assets/images/riamutar.jpg"},
{"n": "crackable amu", "img": "assets/images/crackable-amu.jpg"},
{"n": "bunny girl riamu", "img": "assets/images/bunny-girl-riamu.jpg"},
{"n": "mega goatamu", "img": "assets/images/mega-goatamu.jpg"},
];
let i=0;
function show(){
  const last=i==cards.length,ph=$('photo');ph.hidden=true;
  if(!last){const c=cards[i];ph.firstChild.src=c.img;ph.firstChild.alt=c.n;void ph.offsetWidth;ph.hidden=false;$('next').hidden=false;$('next').textContent=i==cards.length-1?'One more thing':'Next card';return}
  $('next').hidden=true;$('party').hidden=false;$('coconut').pause();
  $('all').innerHTML=cards.map(c=>`<div class="shiny"><img src="${c.img}" alt="${c.n}"></div>`).join('');
  const b=$('bg');b.hidden=false;b.volume=.15;b.play().catch(()=>{});
}
function pop(no){$('pop').hidden=false;$('ph').style.display=no?'none':'';const v=$('nov');v.hidden=!no;if(no){$('bg').pause();v.currentTime=0;v.play().catch(()=>{})}}
$('yay').onclick=()=>pop(false);$('no').onclick=()=>pop(true);
$('close').onclick=()=>{$('nov').pause();$('pop').hidden=true;$('bg').play().catch(()=>{})};
function check(){if($('ans').value.trim().toLowerCase()=='weed'){$('quiz').hidden=true;$('pack').hidden=false;const m=$('coconut');m.play().catch(()=>{})}else $('msg').textContent='Nope, try again.'}
$('go').onclick=check;$('ans').onkeydown=e=>{if(e.key=='Enter')check()};
$('pack').onclick=()=>{const p=$('pack');p.classList.add('shake');p.disabled=true;setTimeout(()=>{p.hidden=true;p.disabled=false;p.classList.remove('shake');i=0;show()},750)};
$('next').onclick=()=>{i++;show()};

const $=s=>document.querySelector(s);
const L=(k,f)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}};
const S=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const COL={Books:'#cfe0ff',Electronics:'#d7ece4',Furniture:'#fff1b8',Clothing:'#ffd6d6',Sports:'#ffe9b5',Other:'#e7e3ff'};
const CATS=['Books','Electronics','Furniture','Clothing','Sports','Other'];
const ICON={All:'✨',Books:'📚',Electronics:'💻',Furniture:'🛋️',Clothing:'👕',Sports:'🏸',Other:'📦'};
const SEED=[
['Calculus: Early Transcendentals',900,'Books','Good','Nabila','📘','8th edition. Some highlighting, no torn pages.'],
['Casio fx-991EX Calculator',1500,'Electronics','Like New','Rafi','🧮','Used for one semester. Cover included.'],
['LED Study Desk Lamp',600,'Furniture','Good','Tania','💡','Three brightness levels, USB powered.'],
['HP Laptop 14-inch, 8GB RAM',28000,'Electronics','Good','Imran','💻','About 4 hours of battery. Charger included.'],
['Mini Fridge',8500,'Furniture','Fair','Sadia','🧊','Works well, small dent on the side.'],
['Data Structures Notes Bundle',300,'Books','Like New','Arif','📝','Handwritten, neat, covers the full semester.'],
['Waterproof Backpack 30L',1200,'Clothing','Good','Mim','🎒','Fits a 15-inch laptop. All zips work.'],
['Wireless Headphones',1800,'Electronics','Like New','Shuvo','🎧','Bluetooth 5.0, around 20 hours of battery.'],
['Office Chair',2500,'Furniture','Fair','Lamia','🪑','Height adjustable. Cushion slightly worn.'],
['Hoodie, Size M',700,'Clothing','Good','Fahim','🧥','Warm fleece hoodie, washed and ready.'],
['Physics for Engineers Vol. 1',750,'Books','Fair','Nusrat','📗','Worn cover but all pages intact.'],
['Badminton Racket Set',1400,'Sports','Like New','Tanvir','🏸','Two rackets, three shuttlecocks and a bag.']];
let PR=L('pv','')==='bdt'?L('p',null):null;
if(!PR){PR=SEED.map((a,i)=>({id:i+1,t:a[0],p:a[1],c:a[2],d:a[3],s:a[4],se:'',e:a[5],x:a[6],dt:'2026-11-'+String(10+(i*5)%16).padStart(2,'0')}));S('p',PR);S('pv','bdt')}
let U=L('u',[]),ss=L('s',null),D=L('d',{cart:{},wish:{},ord:{},note:{}}),mode='in',reopen=null;
const me=()=>U.find(u=>u.e===ss);
const G=k=>D[k][ss]||[];
const SD=(k,v)=>{D[k][ss]=v;S('d',D)};
const pr=id=>PR.find(p=>p.id==id);
const col=p=>COL[p.c]||COL.Other;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2400)}
function note(m){SD('note',[{m,dt:new Date().toLocaleString(),r:0},...G('note')])}
function need(){if(me())return true;toast('Please log in first');auth('in');return false}
function P(html,fn){reopen=fn||null;$('#dc').innerHTML=html;if(!$('#dlg').open)$('#dlg').showModal()}

/* ---------- Product pictures (drawn SVG, or an uploaded photo) ---------- */
const bk=c=>`<rect x='22' y='12' width='56' height='76' rx='4' fill='${c}' stroke='#14213d' stroke-width='3'/><rect x='22' y='12' width='11' height='76' rx='3' fill='#14213d' opacity='.35'/><rect x='41' y='28' width='30' height='7' fill='#fff'/><rect x='41' y='42' width='22' height='4' fill='#fff' opacity='.7'/>`;
const ART={
'📘':bk('#3b6fd4'),'📗':bk('#2e9e6b'),
'📝':`<rect x='24' y='12' width='52' height='76' rx='3' fill='#fff' stroke='#14213d' stroke-width='3'/><path d='M34 32h32M34 44h32M34 56h32M34 68h20' stroke='#14213d' stroke-width='2.5'/><g fill='#14213d'><circle cx='24' cy='24' r='3'/><circle cx='24' cy='40' r='3'/><circle cx='24' cy='56' r='3'/><circle cx='24' cy='72' r='3'/></g>`,
'🧮':`<rect x='26' y='10' width='48' height='80' rx='6' fill='#14213d'/><rect x='33' y='18' width='34' height='16' rx='2' fill='#d8f35a'/><g fill='#fff'>${[0,1,2,3].map(r=>[0,1,2].map(c=>`<rect x='${33+c*12}' y='${42+r*12}' width='9' height='8' rx='2'/>`).join('')).join('')}</g>`,
'💡':`<ellipse cx='50' cy='88' rx='20' ry='5' fill='#14213d'/><path d='M50 88V50L66 32' stroke='#14213d' stroke-width='4' fill='none'/><path d='M56 12l26 24H52z' fill='#d8f35a' stroke='#14213d' stroke-width='3'/><circle cx='68' cy='46' r='4' fill='#ffb703'/>`,
'💻':`<rect x='18' y='20' width='64' height='42' rx='3' fill='#14213d'/><rect x='23' y='25' width='54' height='32' fill='#9fc4ff'/><path d='M8 66h84l-6 10H14z' fill='#586178'/>`,
'🧊':`<rect x='28' y='8' width='44' height='84' rx='5' fill='#e8f3fb' stroke='#14213d' stroke-width='3'/><path d='M28 38h44M34 20v10M34 46v14' stroke='#14213d' stroke-width='3'/>`,
'🎒':`<rect x='24' y='22' width='52' height='66' rx='14' fill='#e0533d' stroke='#14213d' stroke-width='3'/><path d='M36 22v-6a14 14 0 0 1 28 0v6' fill='none' stroke='#14213d' stroke-width='4'/><rect x='34' y='56' width='32' height='22' rx='6' fill='#14213d' opacity='.35'/><path d='M34 42h32' stroke='#fff' stroke-width='3'/>`,
'🎧':`<path d='M24 60V50a26 26 0 0 1 52 0v10' fill='none' stroke='#14213d' stroke-width='6'/><rect x='16' y='54' width='16' height='28' rx='6' fill='#2f5bd8' stroke='#14213d' stroke-width='3'/><rect x='68' y='54' width='16' height='28' rx='6' fill='#2f5bd8' stroke='#14213d' stroke-width='3'/>`,
'🪑':`<rect x='34' y='10' width='32' height='36' rx='6' fill='#14213d'/><rect x='26' y='48' width='48' height='10' rx='4' fill='#586178'/><path d='M50 58v18M30 88l20-12 20 12' stroke='#14213d' stroke-width='5' fill='none'/>`,
'🧥':`<polygon points='34,14 50,24 66,14 88,28 80,46 72,42 72,86 28,86 28,42 20,46 12,28' fill='#5aa86a' stroke='#14213d' stroke-width='3'/><path d='M38 64h24l4 14H34z' fill='#14213d' opacity='.25'/><path d='M44 26v14M56 26v14' stroke='#fff' stroke-width='3'/>`,
'🏸':`<g transform='rotate(35 50 50)'><ellipse cx='50' cy='34' rx='20' ry='26' fill='none' stroke='#14213d' stroke-width='4'/><path d='M38 20v28M50 8v52M62 20v28M32 34h36' stroke='#14213d' stroke-width='1.5'/><rect x='47' y='60' width='6' height='30' rx='3' fill='#d8f35a' stroke='#14213d' stroke-width='2'/></g>`,
'📱':`<rect x='30' y='8' width='40' height='84' rx='8' fill='#14213d'/><rect x='34' y='18' width='32' height='60' rx='2' fill='#9fc4ff'/><circle cx='50' cy='85' r='3' fill='#fff'/>`,
'🚲':`<g fill='none' stroke='#14213d' stroke-width='4'><circle cx='24' cy='64' r='16'/><circle cx='76' cy='64' r='16'/><path d='M24 64l16-26h28l8 26M40 38l16 26M36 30h10M64 38l-4-10h10'/></g>`,
'📦':`<g stroke='#14213d' stroke-width='3'><polygon points='50,14 86,30 50,46 14,30' fill='#e8c98a'/><polygon points='14,30 50,46 50,88 14,72' fill='#c9a45c'/><polygon points='50,46 86,30 86,72 50,88' fill='#b38d47'/></g>`};
const pic=p=>p.img?`<img src='${p.img}' alt='${p.t}'>`:`<svg viewBox='0 0 100 100' aria-hidden='true'>${ART[p.e]||ART['📦']}</svg>`;
function shrink(file,cb){if(!file)return cb('');const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,500/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.7))};im.onerror=()=>cb('');im.src=r.result};r.onerror=()=>cb('');r.readAsDataURL(file)}

/* ---------- Nav + filters ---------- */
function nav(){
  const u=me(),un=G('note').filter(n=>!n.r).length;
  $('#nav').innerHTML=`<button class="btn" data-a="sell">+ Sell</button>`+(u?
   `<button class="btn soft" data-a="wishp">Wishlist<span class="n">${G('wish').length}</span></button>
    <button class="btn soft" data-a="cartp">Cart<span class="n">${G('cart').length}</span></button>
    <button class="btn soft" data-a="notep">Alerts<span class="n">${un}</span></button>
    <button class="btn soft" data-a="ordp">Orders</button>
    <button class="btn soft" data-a="profp">${esc(u.n.split(' ')[0])}</button>
    <button class="btn soft" data-a="out">Log out</button>`:
   `<button class="btn soft" data-a="in">Log in</button>`)+
   `<button class="btn soft" data-a="theme">Dark mode</button>`;
}
function cats(){const v=$('#cat').value||'All';$('#cat').innerHTML=['All',...new Set(PR.map(p=>p.c))].map(c=>`<option>${c}</option>`).join('');$('#cat').value=v;
  $('#chips').innerHTML=['All',...CATS.slice(0,5)].map(c=>`<button class="chip" data-a="chip" data-i="${c}">${c}</button>`).join('')}
function draw(){
  const q=$('#q').value.toLowerCase(),c=$('#cat').value,d=$('#cond').value,m=+$('#max').value,s=$('#sort').value,w=G('wish');
  $('#pl').textContent='৳'+m;
  document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x.dataset.i===c));
  let l=PR.filter(p=>(!q||(p.t+p.c+p.x).toLowerCase().includes(q))&&(c==='All'||p.c===c)&&(d==='Any'||p.d===d)&&p.p<=m);
  l.sort(s==='l'?(a,b)=>a.p-b.p:s==='h'?(a,b)=>b.p-a.p:s==='a'?(a,b)=>a.t.localeCompare(b.t):(a,b)=>b.dt.localeCompare(a.dt)||b.id-a.id);
  $('#cnt').textContent=l.length+(l.length===1?' item found':' items found');
  $('#grid').innerHTML=l.map(p=>`<div class="card" tabindex="0" data-a="open" data-i="${p.id}"><div class="th" style="background:${col(p)}">${pic(p)}<b class="pt">৳${p.p}</b><button class="hb" data-a="wish" data-i="${p.id}" aria-label="Save to wishlist">${w.includes(p.id)?'Saved':'Save'}</button></div><div class="cb"><h3>${p.t}</h3><div class="cf"><span class="bd c${p.d[0]}">${p.d}</span><small>by ${p.s}</small></div></div></div>`).join('')||'<div class="empty">No items match. Try another word or reset the filters.</div>';
}

/* ---------- Panels ---------- */
function item(p,btn){return`<div class="it"><span class="g">${p.t}<small>৳${p.p} · ${p.d}</small></span>${btn||''}</div>`}
function detail(id){const p=pr(id);if(!p)return;P(`<div class="dg"><div class="th" style="background:${col(p)}">${pic(p)}</div><div class="di"><h2>${p.t}</h2><p class="pr">৳${p.p}</p><p>${p.x}</p><dl><dt>Condition</dt><dd>${p.d}</dd><dt>Category</dt><dd>${p.c}</dd><dt>Seller</dt><dd>${p.s}</dd><dt>Listed</dt><dd>${p.dt}</dd></dl><div class="row"><button class="btn" data-a="cart" data-i="${id}">Add to cart</button><button class="btn soft" data-a="wish" data-i="${id}">${G('wish').includes(p.id)?'Saved':'Save to wishlist'}</button></div></div></div>`,()=>detail(id))}
function cartp(){if(!need())return;const l=G('cart').map(pr).filter(Boolean),t=l.reduce((a,p)=>a+p.p,0);
  P('<h2>Your cart</h2>'+(l.length?l.map(p=>item(p,`<button class="del" data-a="rmcart" data-i="${p.id}">Remove</button>`)).join('')+`<p class="tot">Total: ৳${t}</p><button class="btn w" data-a="checkout">Checkout</button>`:'<p class="hint">Your cart is empty. Browse items and tap “Add to cart”.</p>'),cartp)}
function wishp(){if(!need())return;const l=G('wish').map(pr).filter(Boolean);
  P('<h2>Wishlist</h2>'+(l.length?l.map(p=>item(p,`<button class="btn soft" data-a="cart" data-i="${p.id}">Add to cart</button><button class="del" data-a="wish" data-i="${p.id}">✕</button>`)).join(''):'<p class="hint">Nothing saved yet. Tap the heart on any item.</p>'),wishp)}
function ordp(){if(!need())return;const l=G('ord');
  P('<h2>Order history</h2>'+(l.length?l.map(o=>`<div class="it" style="display:block"><b>Order ${o.id}</b> · ${o.dt}<br>${o.items.map(i=>i.e+' '+i.t).join(', ')}<br><b>Total: ৳${o.total}</b> · Paid with ${o.pay} (simulated)</div>`).join(''):'<p class="hint">No orders yet. Your completed checkouts will appear here.</p>'),ordp)}
function notep(){if(!need())return;const l=G('note');
  P('<h2>Notifications</h2>'+(l.length?l.map(n=>`<div class="it nt ${n.r?'r':''}"><span class="g">${n.m}<small>${n.dt}</small></span></div>`).join(''):'<p class="hint">No notifications yet.</p>'),notep);
  SD('note',l.map(n=>({...n,r:1})));nav()}
function profp(){if(!need())return;const u=me(),mine=PR.filter(p=>p.se===u.e);
  P(`<div class="ph"><div class="av">${esc(u.n[0].toUpperCase())}</div><div><h2 style="margin:0">${esc(u.n)}</h2><p>${esc(u.e)}</p><p>Member since ${u.j} · ${G('ord').length} orders</p></div></div><h3>My listings (${mine.length})</h3>`+(mine.length?mine.map(p=>item(p,`<button class="del" data-a="del" data-i="${p.id}">Delete</button>`)).join(''):'<p class="hint">You haven’t listed anything yet. Tap “+ Sell”.</p>'),profp)}
function auth(m){mode=m;const r=m==='up';
  P(`<h2>${r?'Create your account':'Log in'}</h2><p class="hint">Demo only: details stay in this browser.</p><form id="af">${r?'<label>Full name<input name="n" required placeholder="e.g. Nabila Rahman"></label>':''}<label>University email<input name="e" type="email" required placeholder="you@university.edu"></label><label>Password<input name="p" type="password" required minlength="4" placeholder="At least 4 characters"></label><p class="err" id="er" role="alert"></p><button class="btn w">${r?'Sign up':'Log in'}</button></form><p style="text-align:center">${r?'Already have an account?':'New here?'} <button class="lk" data-a="${r?'in':'up'}">${r?'Log in':'Create an account'}</button></p>`)}
function sell(){if(!need())return;
  P(`<h2>Sell an item</h2><form id="sf"><label>Title<input name="t" required maxlength="60" placeholder="e.g. Chemistry textbook"></label><div class="two"><label>Price (৳)<input name="p" type="number" required min="50" max="50000"></label><label>Drawing (if no photo)<select name="e">${['📘','📗','📝','🧮','💡','💻','🧊','🎧','🪑','🧥','🎒','🏸','📱','🚲','📦'].map(x=>`<option>${x}</option>`).join('')}</select></label></div><div class="two"><label>Category<select name="c">${CATS.map(x=>`<option>${x}</option>`).join('')}</select></label><label>Condition<select name="d"><option>Like New</option><option selected>Good</option><option>Fair</option></select></label></div><label>Description<textarea name="x" rows="3" required maxlength="200" placeholder="Pickup place, details…"></textarea></label><label>Photo (optional)<input name="img" type="file" accept="image/*"></label><button class="btn w">Post listing</button></form>`)}
function checkout(){const l=G('cart').map(pr).filter(Boolean),t=l.reduce((a,p)=>a+p.p,0);
  P(`<h2>Checkout</h2><p class="hint">Simulated checkout: no real payment happens.</p>${l.map(p=>item(p)).join('')}<p class="tot">Total: ৳${t}</p><form id="co"><label>Pickup or delivery address<input name="a" required placeholder="e.g. Hall 3, Room 204"></label><label>Payment method<select name="m"><option>Cash on pickup</option><option>Card (demo)</option><option>Mobile banking (demo)</option></select></label><button class="btn w">Place order</button></form>`)}

/* ---------- Actions ---------- */
const A={
 close:()=>$('#dlg').close(),
 open:i=>detail(i),
 chip:i=>{$('#cat').value=i;draw()},
 in:()=>auth('in'),up:()=>auth('up'),sell,cartp,wishp,ordp,notep,profp,checkout,
 theme:()=>{const r=document.documentElement,cur=r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),n=cur==='dark'?'light':'dark';r.dataset.theme=n;S('th',n)},
 out:()=>{ss=null;S('s',null);nav();draw();toast('Logged out')},
 wish:i=>{if(!need())return;const w=G('wish');SD('wish',w.includes(+i)?w.filter(x=>x!==+i):[...w,+i]);toast(w.includes(+i)?'Removed from wishlist':'Saved to wishlist');nav();draw();reopen&&$('#dlg').open&&reopen()},
 cart:i=>{if(!need())return;const p=pr(i);if(p.se===ss)return toast('This is your own listing');if(G('cart').includes(+i))return toast('Already in your cart');SD('cart',[...G('cart'),+i]);toast('Added to cart');nav();reopen&&$('#dlg').open&&reopen()},
 rmcart:i=>{SD('cart',G('cart').filter(x=>x!==+i));nav();cartp()},
 del:i=>{PR=PR.filter(p=>p.id!==+i);S('p',PR);cats();draw();profp();toast('Listing deleted')}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&A[b.dataset.a]){e.stopPropagation();A[b.dataset.a](b.dataset.i)}else if(e.target===$('#dlg'))$('#dlg').close()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList.contains('card'))detail(e.target.dataset.i)});
['q','cat','cond','max','sort'].forEach(id=>$('#'+id).addEventListener('input',draw));

document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.elements,id=e.target.id;
 if(id==='af'){const em=f.e.value.trim().toLowerCase();
  if(mode==='up'){if(U.some(u=>u.e===em))return $('#er').textContent='That email is already registered. Try logging in.';
   U.push({n:esc(f.n.value.trim()),e:em,p:f.p.value,j:new Date().toISOString().slice(0,10)});S('u',U);ss=em;S('s',ss);note('Welcome to CampusSwap! Start by browsing or listing an item.')}
  else{const u=U.find(u=>u.e===em&&u.p===f.p.value);if(!u)return $('#er').textContent='Wrong email or password. Check them and try again.';ss=em;S('s',ss)}
  $('#dlg').close();nav();draw();toast('Welcome, '+me().n.split(' ')[0]+'!')}
 if(id==='sf'){shrink(f.img.files[0],img=>{PR.unshift({img,id:Date.now(),t:esc(f.t.value.trim()),p:+f.p.value,c:f.c.value,d:f.d.value,s:me().n,se:ss,e:f.e.value,x:esc(f.x.value.trim()),dt:new Date().toISOString().slice(0,10)});S('p',PR);
  note('Your listing “'+esc(f.t.value.trim())+'” is now live.');cats();$('#cat').value='All';$('#sort').value='n';nav();draw();$('#dlg').close();toast('Your item is now listed!')})}
 if(id==='co'){const l=G('cart').map(pr).filter(Boolean),o={id:'CS'+String(Date.now()).slice(-6),dt:new Date().toLocaleDateString(),items:l.map(p=>({t:p.t,e:p.e,p:p.p})),total:l.reduce((a,p)=>a+p.p,0),pay:f.m.value};
  SD('ord',[o,...G('ord')]);SD('cart',[]);note('Order '+o.id+' placed (৳'+o.total+'). The sellers will contact you to arrange pickup.');nav();$('#dlg').close();toast('Order placed!');setTimeout(ordp,300)}
});

const th=L('th',null);if(th)document.documentElement.dataset.theme=th;
cats();nav();draw();

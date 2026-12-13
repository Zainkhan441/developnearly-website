const SB="https://nuhzlzvnoqbjbydslklq.supabase.co",KEY="sb_publishable_FMYmoSDOcd2W7cgIWnsMeQ_b1XSZHvK",DEMO="four";
const BRANCHES=["DHA Phase 6 Raya","New branch"];
const ALL=MENU.flatMap(c=>c.items.map(i=>({...i,cat:c.cat})));
const byId=Object.fromEntries(ALL.map(i=>[i.id,i]));
let cart={};try{cart=JSON.parse(localStorage.getItem("four_cart")||"{}")}catch(e){}
let mode="checkout-none",kind="Delivery",branch=BRANCHES[0];
const fmt=n=>"Rs "+n.toLocaleString("en-PK");
const $=id=>document.getElementById(id);
function save(){try{localStorage.setItem("four_cart",JSON.stringify(cart))}catch(e){}}
function rpc(fn,args){return fetch(SB+"/rest/v1/rpc/"+fn,{method:"POST",headers:{apikey:KEY,Authorization:"Bearer "+KEY,"Content-Type":"application/json"},body:JSON.stringify(args)}).then(async r=>{const t=await r.text();if(!r.ok)throw new Error(t);return t?JSON.parse(t):null})}

document.querySelector(".stats div:nth-child(2) b").textContent=ALL.length;
$("branchTop").innerHTML=BRANCHES.map(b=>`<option>${b}</option>`).join("");
$("branchTop").onchange=e=>{branch=e.target.value;toast("Ordering from "+branch)};
$("chips").innerHTML=MENU.map((c,i)=>`<a class="chip${i?"":" on"}" href="#c${i}" data-i="${i}">${c.cat}</a>`).join("");

function card(i){const q=cart[i.id]||0;
 return `<div class="card reveal"><div class="ph"><img loading="lazy" src="${i.img}" alt="${i.n}">${i.tag?`<span class="tag ${i.tag}">${i.tag}</span>`:""}</div>
 <div class="bd"><h3>${i.n}</h3><p>${i.d}</p><div class="ft"><span class="price">${i.from?"<small>from</small>":""}${fmt(i.p)}</span>
 ${q?`<div class="qty"><button onclick="chg(${i.id},-1)">−</button><b>${q}</b><button onclick="chg(${i.id},1)">+</button></div>`:`<button class="add" onclick="chg(${i.id},1)">Add +</button>`}</div></div></div>`}
function render(){const q=($("q").value||"").toLowerCase().trim();
 $("menuList").innerHTML=MENU.map((c,ci)=>{const its=c.items.filter(i=>!q||(i.n+" "+i.d+" "+c.cat+" "+i.tag).toLowerCase().includes(q));
  return its.length?`<section class="cat" id="c${ci}"><h2 class="display">${c.cat}<small>${its.length} items</small></h2><div class="grid">${its.map(card).join("")}</div></section>`:""}).join("")||`<div class="empty">Nothing found, try another word</div>`;
 observe()}
function chg(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];save();render();upd();if(d>0)toast(byId[id].n+" added");if($("drawer").classList.contains("show")&&mode==="cart")drawCart()}
function totals(){let n=0,t=0;for(const[id,q]of Object.entries(cart)){if(!byId[id])continue;n+=q;t+=byId[id].p*q}return{n,t}}
function upd(){const{n,t}=totals();$("cartN").textContent=n;$("fcN").textContent=n+(n==1?" item":" items");$("fcT").textContent=fmt(t);$("floatCart").classList.toggle("show",n>0&&!$("drawer").classList.contains("show"))}
function openCart(){mode="cart";drawCart();$("drawer").classList.add("show");$("ov").classList.add("show");upd()}
function closeCart(){$("drawer").classList.remove("show");$("ov").classList.remove("show");upd()}
const DELIV=0;
function drawCart(){const{n,t}=totals();$("dTitle").textContent="Your order";
 if(!n){$("dBody").innerHTML=`<div class="empty"><div style="font-size:46px">🍔</div><p style="margin-top:10px">Your cart is empty</p></div>`;$("dFoot").innerHTML=`<button class="btn red" onclick="closeCart()" style="justify-content:center">Browse menu</button>`;return}
 $("dBody").innerHTML=Object.entries(cart).filter(([id])=>byId[id]).map(([id,q])=>{const i=byId[id];return `<div class="line"><img src="${i.img}" alt=""><div class="i"><b>${i.n}</b><span>${fmt(i.p)}</span></div><div class="qty"><button onclick="chg(${id},-1)">−</button><b>${q}</b><button onclick="chg(${id},1)">+</button></div></div>`}).join("");
 $("dFoot").innerHTML=`<div class="row"><span>Subtotal</span><span>${fmt(t)}</span></div><div class="row"><span>Delivery charges</span><span>As per area</span></div><div class="row t"><span>Total</span><span>${fmt(t+DELIV)}</span></div><button class="btn red" style="justify-content:center" onclick="checkout()">Checkout →</button>`}
function checkout(){mode="checkout";const{t}=totals();$("dTitle").textContent="Checkout";
 $("dBody").innerHTML=`<form class="co" id="co" onsubmit="place(event)">
 <div class="seg"><button type="button" class="${kind=="Delivery"?"on":""}" onclick="setKind('Delivery')">🛵 Delivery</button><button type="button" class="${kind=="Pickup"?"on":""}" onclick="setKind('Pickup')">🏃 Pickup</button></div>
 <label>Branch<select id="fb">${BRANCHES.map(b=>`<option ${b==branch?"selected":""}>${b}</option>`).join("")}</select></label>
 <label>Full name<input id="fn" required minlength="2" maxlength="60" placeholder="Ali Khan"></label>
 <label>Phone number<input id="fp" required minlength="5" maxlength="20" inputmode="tel" placeholder="03xx xxxxxxx"></label>
 ${kind=="Delivery"?`<label>Delivery address<textarea id="fa" required maxlength="200" rows="2" placeholder="House, street, block, area"></textarea></label>`:""}
 <label>Note for the kitchen<input id="fx" maxlength="200" placeholder="Extra spicy, no onion"></label>
 <label>Payment<select><option>Cash on delivery</option><option>Card or JazzCash (can be added)</option></select></label>
 <p style="font-size:12px;color:var(--mute)">This is a demo, no real order is sent to the restaurant yet</p></form>`;
 const tot=t+(kind=="Delivery"?DELIV:0);
 $("dFoot").innerHTML=`<div class="row t"><span>Total</span><span>${fmt(tot)}</span></div><button class="btn red" id="pb" style="justify-content:center" onclick="document.getElementById('co').requestSubmit()">Place order</button><button class="btn ghost" style="justify-content:center" onclick="openCart()">← Back to cart</button>`}
function setKind(k){kind=k;checkout()}
async function place(e){e.preventDefault();const{t}=totals();const items=Object.entries(cart).filter(([id])=>byId[id]).map(([id,q])=>({n:byId[id].n,q,p:byId[id].p}));
 const tot=t+(kind=="Delivery"?DELIV:0);$("pb").disabled=true;$("pb").textContent="Sending…";
 try{const id=await rpc("demo_place_order",{p_demo:DEMO,p_name:$("fn").value.trim(),p_phone:$("fp").value.trim(),p_address:kind=="Delivery"?$("fa").value.trim():"Pickup",p_branch:$("fb").value,p_note:$("fx").value.trim(),p_kind:kind,p_items:items,p_total:tot});
  cart={};save();render();upd();
  $("dTitle").textContent="Order placed";
  $("dBody").innerHTML=`<div class="done"><div class="ok">✓</div><h3 class="display">Order #${id}</h3><p>Your order just reached the FOUR kitchen screen<br>We will call you on your number to confirm</p><p style="margin-top:18px"><a class="btn red" href="kitchen.html" target="_blank">See it on the kitchen screen</a></p></div>`;
  $("dFoot").innerHTML=`<button class="btn ghost" style="justify-content:center" onclick="closeCart()">Back to menu</button>`;
 }catch(err){$("pb").disabled=false;$("pb").textContent="Place order";toast("Could not send, please try again")}}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),1600)}
function askBot(){const b=document.getElementById("dn-bot-btn");if(b)b.click();else toast("Assistant is loading")}
let io;function observe(){io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll(".reveal:not(.in)").forEach(el=>io.observe(el));if(window.secObs)document.querySelectorAll("section.cat").forEach(s=>secObs.observe(s))}
var secObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=e.target.id.slice(1);document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("on",c.dataset.i===i));const on=document.querySelector(".chip.on");on&&on.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}}),{rootMargin:"-140px 0px -70% 0px"});
render();upd();document.querySelectorAll("section.cat").forEach(s=>secObs.observe(s));

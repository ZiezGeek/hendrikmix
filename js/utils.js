/* Small helpers: formatting, pricing rules, toast message */
const $=s=>document.querySelector(s);
const zar=n=>new Intl.NumberFormat("en-ZA",{style:"currency",currency:"ZAR",maximumFractionDigits:0}).format(n);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=p=>p.qty||1, pick=p=>p.type==="each-pick";
const lot=p=>p.type==="each-all"?p.price*num(p):p.price;          /* price of the whole lot */
const lineTotal=(p,q)=>pick(p)?p.price*q:lot(p);
const ready=p=>!!(p&&p.text&&p.price>0&&p.status==="available");
const unit=p=>(p.type==="each-all"||pick(p))?zar(p.price)+" each":zar(p.price);
const terms=p=>({single:"Fixed price · 1 available","each-all":`Take all ${num(p)} only · ${zar(lot(p))} for the lot`,"each-pick":`Buy 1 or more · up to ${num(p)} available`,group:`Price for the whole group · take all ${num(p)}`,combo:`Fixed-price combination · take all ${num(p)}`})[p.type]||"";
const find=id=>LIST.find(p=>p.id===id);
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("show"),2200)}

/* Product photos: save them in images/products/ as pic1.jpg, pic2.jpg ... pic55.jpg.
   picN matches the number in the listing id (hmf-004 -> pic4.jpg). For any other name or type,
   set image:"images/products/xxx.png" in products.js */
const picNo=p=>parseInt(String(p.id).replace(/\D/g,""),10);
const imgTag=(p,alt)=>`<img src="${esc(p.image||"images/products/pic"+picNo(p)+".jpg")}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">`;

/* "How many?" chooser for pick-and-choose listings (what the customer has dialled in before adding) */
const want={};
const wantQty=id=>want[id]||1;
const pickRow=p=>pick(p)&&ready(p)?`<div class="pickrow"><span>How many?</span><div class="qty"><button data-pdec="${esc(p.id)}" aria-label="Fewer">−</button><b data-pq="${esc(p.id)}">${wantQty(p.id)}</b><button data-pinc="${esc(p.id)}" aria-label="More">+</button></div>${num(p)>1?`<button class="allbtn" data-pall="${esc(p.id)}">All ${num(p)}</button>`:""}</div>`:"";
function setWant(id,n){const p=find(id);want[id]=Math.max(1,Math.min(n,num(p)));document.querySelectorAll('[data-pq="'+id+'"]').forEach(e=>e.textContent=want[id])}

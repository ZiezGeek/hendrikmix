/* Cart: storage, drawer, totals, WhatsApp order text */
let cart={};
try{cart=JSON.parse(localStorage.getItem("hmf-cart-3")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("hmf-cart-3",JSON.stringify(cart))}catch(e){}};
function cleanCart(){Object.keys(cart).forEach(id=>{const p=find(id);if(!ready(p)||cart[id]<1)delete cart[id];else cart[id]=pick(p)?Math.min(cart[id],num(p)):1})}
const cartTotal=()=>Object.entries(cart).reduce((s,[id,q])=>s+lineTotal(find(id),q),0);
function renderCart(){
  cleanCart();save();const ids=Object.keys(cart);
  $("#cartCount").textContent=ids.length;
  $("#lines").innerHTML=ids.length?ids.map(id=>{const p=find(id),q=cart[id],L=p.text.split("|");
    return `<div class="line"><div><b>${esc(L.join(" / "))}</b><div class="meta">${esc(terms(p))}</div><button class="rm" data-rm="${esc(id)}">Remove</button></div>
    <div style="text-align:right">${pick(p)?`<div class="qty"><button data-dec="${esc(id)}" aria-label="Fewer">−</button><span>${q}</span><button data-inc="${esc(id)}" aria-label="More">+</button></div><div class="meta">${q} of ${num(p)} × ${zar(p.price)}</div>`:`<div class="meta">Whole lot</div>`}<b>${zar(lineTotal(p,q))}</b></div></div>`}).join(""):`<p class="ph" style="padding:1rem 0">Your cart is empty. Add listings from the marketplace.</p>`;
  $("#total").textContent=zar(cartTotal());$("#toCheckout").disabled=!ids.length;
  if(!ids.length)$("#form").classList.add("hide");
}
function add(id){
  const p=find(id);if(!ready(p)){toast("This listing cannot be ordered right now");return}
  if(!pick(p)&&cart[id]){toast("Already in your cart (whole lot)");return}
  if(pick(p)&&(cart[id]||0)>=num(p)){toast("Maximum quantity reached");return}
  const n=pick(p)?Math.min(wantQty(id),num(p)-(cart[id]||0)):1;
  cart[id]=(cart[id]||0)+n;setWant(id,1);renderCart();toast(pick(p)?`Added ${n} to cart`:"Added to cart");
}
function openCart(o){$("#drawer").classList.toggle("open",o);$("#shade").classList.toggle("open",o);$("#drawer").setAttribute("aria-hidden",!o)}
function orderText(){
  const lines=Object.entries(cart).map(([id,q])=>{const p=find(id),t=p.text.split("|").join(" / ");
    return `- ${t}\n  ${pick(p)?`${q} of ${num(p)} x ${zar(p.price)} each`:terms(p)} = ${zar(lineTotal(p,q))}`});
  return `New order, Hendrik Mix Farming\n\n${lines.join("\n")}\n\nTotal: ${zar(cartTotal())}\n\nName: ${$("#fName").value.trim()}\nPhone: ${$("#fPhone").value.trim()}\nEmail: ${$("#fEmail").value.trim()||"-"}\n${$("#fMode").value}\nNotes: ${$("#fNotes").value.trim()||"-"}`;
}
function validate(){
  cleanCart();renderCart();const m=$("#formMsg");let err="";
  if(!Object.keys(cart).length)err="Your cart has no orderable listings.";
  else if(!$("#fName").value.trim())err="Enter your full name.";
  else if(!/^[+\d][\d\s-]{8,}$/.test($("#fPhone").value.trim()))err="Enter a valid phone number.";
  m.textContent=err;m.classList.toggle("hide",!err);return !err;
}

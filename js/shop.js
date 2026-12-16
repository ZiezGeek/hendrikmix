/* Shop grid: filters, product cards, details popup */
let cat="All",sub="All",q="";
function visible(){return LIST.filter(p=>(cat==="All"||p.category===cat)&&(sub==="All"||p.subs.includes(sub))&&(!q||(p.text+" "+p.category+" "+p.subs.join(" ")).toLowerCase().includes(q)))}
function chip(k,v,label,n,on){return `<button class="chip" aria-pressed="${on}" data-${k}="${esc(v)}">${esc(label)}<small>${n}</small></button>`}
function renderChips(){
  $("#chips").innerHTML=chip("cat","All","All Products",LIST.length,cat==="All")+Object.keys(CATS).map(c=>chip("cat",c,c,LIST.filter(p=>p.category===c).length,cat===c)).join("");
  const subs=cat==="All"?[]:CATS[cat];
  $("#subs").innerHTML=subs.length?chip("sub","All","All "+cat,LIST.filter(p=>p.category===cat).length,sub==="All")+subs.map(s=>chip("sub",s,s,LIST.filter(p=>p.category===cat&&p.subs.includes(s)).length,sub===s)).join(""):"";
}
function card(p){
  const L=p.text.split("|"),ok=ready(p);
  return `<article class="card"><div class="img">${imgTag(p,L[0])}<span>Product Image Coming Soon</span></div>
  <div class="body"><h4>${esc(L[0])}</h4>${L.slice(1).map(x=>`<div class="meta">${esc(x)}</div>`).join("")}
  <div class="price">${unit(p)}</div><div class="terms">${esc(terms(p))}</div>${pickRow(p)}${p.note?`<div class="note">${esc(p.note)}</div>`:""}
  ${p.status!=="available"?`<span class="badge ${esc(p.status)}">${esc(p.status[0].toUpperCase()+p.status.slice(1))}</span>`:""}</div>
  <div class="acts"><button class="btn" data-add="${esc(p.id)}" ${ok?"":"disabled"}>Add to Cart</button><button class="btn alt" data-view="${esc(p.id)}">View Details</button></div></article>`;
}
function renderShop(){
  const v=visible();
  $("#cnt").textContent=v.length+" listing"+(v.length===1?"":"s");
  $("#shop").innerHTML=v.length?v.map(card).join(""):`<div class="empty">No listings here right now. Try another category or call us on 072 022 8028.</div>`;
}

function details(id){
  const p=find(id);if(!p)return;const L=p.text.split("|");
  $("#dlgBody").innerHTML=`<div class="img" style="margin:0 0 1rem">${imgTag(p,L[0])}<span>Product Image Coming Soon</span></div>
  <h4 style="font:700 1.8rem 'Barlow Condensed'">${esc(L[0])}</h4>${L.slice(1).map(x=>`<p class="meta">${esc(x)}</p>`).join("")}
  <p class="meta">${esc(p.category)}${p.subs.length?" · "+esc(p.subs.join(", ")):""}</p>
  <div class="price" style="margin-top:.5rem">${unit(p)}</div><div class="terms" style="margin:.3rem 0">${esc(terms(p))}</div>${pickRow(p)}${p.note?`<div class="note">${esc(p.note)}</div>`:""}
  <div class="acts" style="padding:1rem 0 0"><button class="btn" data-add="${esc(p.id)}" ${ready(p)?"":"disabled"}>Add to Cart</button><button class="btn alt" id="dlgClose">Close</button></div>`;
  $("#dlg").showModal();
}

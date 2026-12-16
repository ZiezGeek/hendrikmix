/* Click handlers and start-up */
document.addEventListener("click",e=>{
  const t=e.target.closest("button");if(!t)return;
  if(t.dataset.cat){cat=t.dataset.cat;sub="All";renderChips();renderShop()}
  else if(t.dataset.sub){sub=t.dataset.sub;renderChips();renderShop()}
  else if(t.dataset.add!==undefined)add(t.dataset.add);
  else if(t.dataset.view)details(t.dataset.view);
  else if(t.dataset.inc){const id=t.dataset.inc;if(cart[id]<num(find(id)))cart[id]++;renderCart()}
  else if(t.dataset.dec){cart[t.dataset.dec]--;renderCart()}
  else if(t.dataset.pinc)setWant(t.dataset.pinc,wantQty(t.dataset.pinc)+1);
  else if(t.dataset.pdec)setWant(t.dataset.pdec,wantQty(t.dataset.pdec)-1);
  else if(t.dataset.pall)setWant(t.dataset.pall,num(find(t.dataset.pall)));
  else if(t.dataset.rm){delete cart[t.dataset.rm];renderCart()}
  else if(t.id==="dlgClose")$("#dlg").close();
});
$("#q").addEventListener("input",e=>{q=e.target.value.trim().toLowerCase();renderShop()});
$("#cartBtn").onclick=()=>openCart(true);
$("#closeCart").onclick=$("#shade").onclick=()=>openCart(false);
$("#toCheckout").onclick=()=>{$("#form").classList.remove("hide");$("#fName").focus()};
$("#sendWa").onclick=()=>{if(validate())window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderText())}`,"_blank")};
document.addEventListener("keydown",e=>{if(e.key==="Escape")openCart(false)});
$("#yr").textContent=new Date().getFullYear();
renderChips();renderShop();renderCart();

/* ===================================================================
   HMF PRODUCT LIST - the only file you edit to update the shop
   -------------------------------------------------------------------
   P(id, category, [subcategories], "text", type, price, qty, {extras})

   text   Supplied wording. Use | to start a new line on the card.
   type   "single"    one animal/item, price is for that one
          "each-pick" price per animal, customer chooses how many (1 up to qty)  <- use for "7x", "16x" lots
          "each-all"  price per animal, customer must take ALL (price x qty)
          "group"     one price for the WHOLE group, take all
          "combo"     fixed-price combination, take all
   price  number in rand, no "R" or commas
   qty    animals/items in the listing (default 1)
   extras { status:"sold" | "reserved", image:"images/xxx.jpg", note:"..." }

   Only listings with status "available" and a price can be ordered.
   To mark something sold, add status:"sold" in its extras.
   Categories and subcategories are set in index.html (CATS).
   =================================================================== */
function P(id,category,subs,text,type,price,qty,extra){return Object.assign({id:id,category:category,subs:subs,text:text,type:type,price:price,qty:qty||1,status:"available",image:""},extra||{})}
var CHK="Price as supplied by the seller. Confirm the terms when ordering.";
var PRODUCTS=[
P("hmf-001","Cattle",["Bulls","Slaughter Cattle"],"1x Bull Perfect For Slaughter","single",11500),
P("hmf-002","Cattle",["Bulls","Slaughter Cattle"],"1x Slaughter Bull","single",16500),
P("hmf-003","Cattle",["Bulls","Slaughter Cattle"],"1x Slaughter Bull","single",16500),
P("hmf-004","Cattle",["Heifers"],"7x Pure White Brahman Heifers","each-pick",8500,7),
P("hmf-005","Cattle",["Bulls"],"6x Bonsmara Bulls","each-pick",7350,6),
P("hmf-006","Sheep & Rams",["Breeding Rams"],"1x Top Quality Breeding Ram|1 Year Old","single",6500),
P("hmf-007","Cattle",["Bulls","Breeding Cattle"],"6x Top Quality Breeding Boran Bulls","each-pick",32000,6),
P("hmf-008","Sheep & Rams",["Merino"],"5x Merino Rams|Weight About 45/50","group",14250,5,{note:CHK}),
P("hmf-009","Cattle",["Heifers","Breeding Cattle"],"1x Pure Pregnant Nguni Heifer","single",15500),
P("hmf-010","Cattle",["Heifers","Breeding Cattle"],"4x Breeding Heifers|3x Pure Bonsmara Heifers|1x Pure White Brahman Heifer","each-pick",9500,8),
P("hmf-011","Cattle",["Calves","Heifers","Bulls"],"15x Weaned Bonsmaras|8x Heifers|7x Bulls","each-pick",7000,15),
P("hmf-012","Cattle",["Heifers"],"2x Pure White Brahman Heifers","each-pick",6500,2),
P("hmf-013","Goats",["Boregoat","Goat Rams"],"2x Pure Boregoat Rams","each-pick",5000,2),
P("hmf-014","Cattle",["Bulls"],"1x Pure Bont Boran Bull 2 Years Six Months Old","single",35000),
P("hmf-015","Cattle",["Bulls"],"1x Pure Bont Boran Bull","single",34000),
P("hmf-016","Agricultural Equipment",["Ploughs"],"1x 3 Shear Plough","single",15000),
P("hmf-017","Agricultural Equipment",["Disc Implements"],"1x One Way Disc","single",14500),
P("hmf-018","Cattle",["Bulls"],"1x Top Quality Bont Boran Bull","single",30000),
P("hmf-019","Cattle",["Heifers"],"1x Brahman Heifer","single",19500),
P("hmf-020","Sheep & Rams",["Breeding Rams"],"1x Top Quality Breeding Ram","single",7000),
P("hmf-021","Cattle",["Bulls"],"1x Pure White Brahman Bull","single",45000),
P("hmf-022","Cattle",["Heifers"],"1x Pure Boran Heifer","single",23000),
P("hmf-023","Cattle",["Heifers"],"1x Pure Bont Boran Heifer","single",19000),
P("hmf-024","Sheep & Rams",["Breeding Rams","Mixed-Breed Rams"],"8x Top Quality Breeding Rams|6x Pure Boregoat Rams|2x Savannah Rams","each-pick",2350,16),
P("hmf-025","Cattle",["Bulls","Breeding Cattle"],"1x Top Quality Breeding Boran Bull","single",28000),
P("hmf-026","Cattle",["Bulls"],"1x Pure Bont Boran Bull","single",32500),
P("hmf-027","Cattle",["Heifers","Cattle Combos"],"3x Top Quality Boran Heifers Combo","combo",58500,3),
P("hmf-028","Goats",["Boregoat","Goat Rams"],"7x Pure Boregoat Rams","group",2250,7,{note:CHK}),
P("hmf-029","Cattle",["Bulls","Breeding Cattle"],"1x Top Quality Breeding Boran Bull","single",25000),
P("hmf-030","Cattle",["Bulls"],"1x Top Quality Botanic Boran Bull","single",25500),
P("hmf-031","Cattle",["Calves","Heifers","Bulls"],"7x Weaned Calves|3x Heifers|4x Bulls","each-pick",9500,7),
P("hmf-032","Cattle",["Calves","Heifers","Bulls"],"3x Weaned Calves|1x Heifer|2x Bulls","group",19500,3),
P("hmf-033","Cattle",["Heifers","Cattle Combos"],"2x Pure Nguni Heifers Combo","combo",24500,2),
P("hmf-034","Cattle",["Bulls"],"1x Pure Nguni Bull","single",7000),
P("hmf-035","Goats",["Boregoat","Goat Rams"],"7x Young Boregoat Rams","each-pick",1400,7),
P("hmf-036","Sheep & Rams",["Mixed-Breed Rams"],"21x Mixed Breed of Rams","each-pick",1850,21),
P("hmf-037","Goats",["Boregoat","Goat Ewes"],"5x Top Quality Long Frame Boregoat Ewes","each-pick",2500,5),
P("hmf-038","Cattle",["Heifers"],"22x Pure White Brahman Heifers","each-pick",16000,22),
P("hmf-039","Animal Feed",["Lucerne Bales"],"200x A Grade Lusern Bale","each-pick",130,200),
P("hmf-040","Sheep & Rams",[],"20x New Stock of Sheeps Arrived|Rams Only","each-pick",2700,20),
P("hmf-041","Cattle",["Heifers"],"2x Heifers","group",14500,2),
P("hmf-042","Cattle",["Heifers"],"2x Pure White Brahman Heifers","group",28000,2),
P("hmf-043","Cattle",["Heifers"],"1x Pure Boran Bont Heifer","single",13500),
P("hmf-044","Cattle",["Bulls"],"1x Bull","single",12500),
P("hmf-045","Cattle",["Heifers"],"2x Pure Simbra Heifers","group",21000,2,{note:CHK}),
P("hmf-046","Cattle",["Heifers","Calves","Cattle Combos"],"1x Bonsmara Heifer+ Heifer Calve","group",17000,2),
P("hmf-047","Goats",["Kalahari","Goat Rams"],"1x Top Quality Breeding Kalahari Ram","single",8000),
P("hmf-048","Sheep & Rams",["Merino","Ewes"],"12x Merino Sheeps Available|10x Ewes|2x Rams","each-pick",1450,12),
P("hmf-049","Cattle",["Heifers"],"3x Pure Bonsmara Heifers","group",45000,3),
P("hmf-050","Cattle",["Bulls","Breeding Cattle"],"1x Top Quality Breeding Pure White Brahman Bull","single",22000),
P("hmf-051","Cattle",["Bulls","Heifers","Breeding Cattle","Cattle Combos"],"2x Top Quality Breeding|1x Pure Boran Bull|1x Pure Red Brahman Heifer","group",28500,2),
P("hmf-052","Poultry & Birds",["Chickens"],"119x Lohman Brown Off Layers They're 18 Months Old","each-pick",100,119),
P("hmf-053","Poultry & Birds",["Other Birds"],"7x Guinea Flowers","each-pick",550,7),
P("hmf-054","Poultry & Birds",["Peacocks"],"2x Peacock Hens","each-pick",1800,2),
P("hmf-055","Rabbits",[],"3x Purebred NewZealand White Male Rabbits","each-pick",500,3),
P("hmf-056","Dogs",[],"5x Pure Pitbulls|Mixed Gender|Vaccinated and Dewormed","each-pick",2000,5)
];

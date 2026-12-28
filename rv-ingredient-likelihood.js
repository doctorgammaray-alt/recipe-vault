/* Deterministic ingredient/department estimates, independent of current stock or price. */
(function(g){
'use strict';
const tiers=['Not assessed','Low likelihood','Medium likelihood','High likelihood'];
const department={
 'Fresh produce':'Fresh produce / fruit and vegetables',
 'Frozen foods':'Frozen section','Meat & fish':'Meat / fish counter or chilled section','Dairy & eggs':'Refrigerated dairy / eggs','Chocolate & confectionery':'Chocolate, biscuits / baking aisle',
 'Nuts, seeds & spreads':'Nuts, dried fruit / spreads','Baking & pantry':'Baking ingredients / pantry','Bread & grains':'Bakery / dry grains and pasta',
 'Herbs & spices':'Herbs, seasoning / spice aisle','Cans, sauces & condiments':'Canned food / condiments','Drinks & juice':'Coffee / beverages',
 'Specialty & halal':'Specialty / international foods or baking aisle','Sports nutrition':'Sports nutrition / protein foods','Other / check specifics':'Ask staff',
 'Water':'Beverages / pantry','Prepared / homemade':'Prepare using base ingredients'
};
const base={
 'Fresh produce':[3,3,3,0], 'Frozen foods':[3,3,2,0], 'Meat & fish':[3,3,2,0], 'Dairy & eggs':[3,3,3,0],
 'Chocolate & confectionery':[3,3,3,2], 'Nuts, seeds & spreads':[3,3,2,3], 'Baking & pantry':[3,3,3,2],
 'Bread & grains':[3,3,3,2], 'Herbs & spices':[3,3,3,2], 'Cans, sauces & condiments':[3,3,3,1], 'Drinks & juice':[3,3,3,2],
 'Specialty & halal':[2,2,1,1], 'Sports nutrition':[1,1,0,2], 'Other / check specifics':[1,1,1,0], 'Water':[3,3,3,1]
};
const norm=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const C=g.RV_INGREDIENT_CATALOGUE||[];
const lookup=q=>{let n=norm(q);if(!n)return null;return C.find(x=>[x.name,...x.aliases,...x.local.split(',')].some(a=>norm(a)===n))||null};
const prep={
 'Baked brownies':'Bake brownies from a Recipe Vault recipe, or check the bakery for a suitable ready-made version.',
 'Chocolate peanut butter protein sauce':'Prepare the Recipe Vault sauce from its base ingredients; not a standard retail product.',
 'Protein caramel sauce':'Prepare the Recipe Vault sauce from its component recipe.',
 'Protein hazelnut spread':'Prepare the Recipe Vault spread from its component recipe.',
 'Thick chocolate sauce':'Prepare a chocolate sauce or check suitable ready-made sauces.',
 'Cooked chicken breast':'Buy raw chicken breast and cook it according to the recipe.',
 'Cooked halal turkey':'Buy suitably halal-certified turkey, then cook it.',
 'Cooked turkey':'Buy turkey and cook it, or check a suitable prepared product.',
 'Cooled coffee':'Buy coffee, brew and cool it.', 'Hot coffee (decaf)':'Buy decaffeinated coffee and brew it.',
 'Dark chocolate centers':'Use the recipe’s specified dark chocolate to prepare centers.',
 'Drained cucumber':'Buy cucumber and drain as instructed.','Egg whites':'Separate eggs, or check for pasteurised liquid egg whites.',
 'Egg yolks':'Separate eggs, or check for packaged yolks.','Ground oats':'Buy oats and grind them.',
 'Ice':'Freeze suitable drinking water or check bagged ice.','Lemon zest':'Buy lemons and grate the outer zest.',
 'Orange zest':'Buy oranges and grate the outer zest.','Melted chocolate':'Buy chocolate and melt gently.',
 'Milk or water':'Choose the recipe’s allowed milk or water.','Pickle juice':'Buy pickles in brine and use the juice.',
 'Plain sponge cake':'Bake a plain sponge cake or check bakery products.','Salt and pepper':'Buy salt and pepper separately.',
 'Whipped cream':'Buy whipping cream and whip it.','Ready-cooked rice':'Buy rice and cook it; ready-cooked packs may also be available.'
};
const specialty=/skyr|mascarpone|ricotta|halloumi|buttermilk|condensed milk|evaporated milk|milk powder|panko|orzo|rice cakes|basmati|tofu|sesame oil|tahini|pistachio cream|pistachios|roasted hazelnut|ground hazelnut|ground pistachio|biscoff|chocolate chips|chocolate kapljice|ladyfingers|puff pastry|bok choy|mango|berries|raspberries|blueberries|avocado|shrimp|cod|smoked salmon|turkey|decaf|corn tortillas|pesto|salsa|pitted cherries|dmBio cake mix|pearl|chipotle|gochujang|glutinous|golden syrup|xanthan|edamame|labneh|za.atar|ras el hanout|toffee aroma/i;
const veryRare=/chipotle|gochujang|glutinous rice flour|pearl sugar|xanthan gum|toffee aroma|unsweetened .*paste|frozen shelled edamame|golden syrup|ras el hanout|za.atar|rice paper|unsweetened pistachio|halal gelatin|halal turkey bacon|halal beef pepperoni/i;
const dmSuitable=/oats|cocoa powder|wheat flour|^flour$|brown sugar|sugar|coconut oil|olive oil|peanut butter|peanuts|hazelnuts|almonds|walnuts|pistachios|rice|dates|raisins|sesame|granola|cereal|cornflakes|baking powder|baking soda|dry yeast|dark chocolate|white chocolate|spelt|desiccated coconut|coconut milk|tahini|apple cider vinegar|honey|whey|wpc80|cake mix|liquid sweetener/i;
const dmExact=(ingredient)=> (g.RV_GROCERY_SOURCES||[]).filter(o=>o.country==='BA'&&o.store==='dm'&&(norm(o.category)===norm(ingredient.name)||norm(o.category)==='vanilla'&&/vanilla/i.test(ingredient.name)&&!/alcohol.free/.test(norm(ingredient.name))));
function assess(ingredient,store){
 if(!ingredient||ingredient.category==='Prepared / homemade')return null;
 let rank=0,reason='';
 const idx={hypermarket:0,gourmet:1,supermarket:2,dm:3}[store.profile];
 if(idx===undefined)return null;
 rank=base[ingredient.category]?.[idx]||0;
 if(store.profile==='dm'){
   if(dmSuitable.test(ingredient.name))rank=Math.max(rank,2);
   if(ingredient.category==='Dairy & eggs'&&!/milk powder/i.test(ingredient.name)||ingredient.category==='Fresh produce'||ingredient.category==='Frozen foods'||ingredient.category==='Meat & fish')rank=0;
   if(dmExact(ingredient).length)rank=3;
 }else if(specialty.test(ingredient.name)&&rank===3){rank=store.profile==='gourmet'?3:2;}
 if(veryRare.test(ingredient.name))rank=Math.min(rank,store.profile==='supermarket'?1:2);
 if(/halal|alcohol.free/i.test(ingredient.name)){rank=Math.min(rank,2);}
 if(/wpc80|whey/i.test(ingredient.name)&&store.profile==='dm'){rank=/wpc80/i.test(ingredient.name)?1:2;}
 if(!rank)return null;
 reason=dmExact(ingredient).length&&store.profile==='dm'?'A historical dm Bosnia catalogue observation exists for this ingredient category; confirm the exact variant and branch stock.':rank===3?'Typical item for this store’s department or category; exact item and shelf stock are not confirmed.':rank===2?'Plausible assortment, but brand, formulation or specialty variant may vary. Call or check a product listing first.':'Uncommon or unusually specific; contact the shop before making a trip.';
 if(/halal|alcohol.free/i.test(ingredient.name))reason+=' Verify the ingredient label or halal certificate; this estimate says nothing about certification or alcohol content.';
 return {...store,rank,likelihood:tiers[rank],department:department[ingredient.category]||'Ask staff',reason};
}
const isSarajevo=s=>/sarajevo|ilid[zž]a|otoka|marindvor|marijin dvor|lo[zž]ioni[cč]ka/i.test(s);
function places(ingredient,city,pref){
 const loc=norm(city);const ba=/bosnia|bosna|hercegovina|herzegovina|bih|^ba$/.test(loc)||isSarajevo(city);
 if(!ba||!ingredient)return [];
 return (g.RV_STORE_DIRECTORY||[]).filter(s=>s.country==='BA'&&(pref==='both'||(pref==='local'&&s.type==='local')||(pref==='online'&&s.type==='online'))&&(s.type==='online'||isSarajevo(city))).map(s=>assess(ingredient,s)).filter(Boolean).sort((a,b)=>b.rank-a.rank);
}
g.RV_LIKELIHOOD={lookup,places,assess,norm,prep,department,tiers,isSarajevo};
})(typeof window==='undefined'?globalThis:window);

/* Recipe Vault Smart Substitution Engine. Original, qualitative culinary rules.
   No medical/diet targets, automatic allergy assurances, or invented product nutrition.
   A replacement marked "adapt" or "rework" needs a recipe-specific review. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.RV_SUBS=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const ANY='*';
const dry=['powder','granules','dry'];
function rule(name,form,fit,uses,note,opts={}){return {name,form,fit,uses:uses==='*'?['*']:uses.split(' '),note,tags:opts.tags||[],avoid:opts.avoid||[],same:opts.same||[],label:opts.label||false}}
const R=rule;
const F=(id,label,aliases,role,rules)=>({id,label,aliases,role,rules});
const families=[
F('sugar','Granulated sugar',/^(?:white |granulated |caster |superfine )?sugar$|^brown sugar$|^powdered sugar$|^icing sugar$/i,'Sweetness, bulk, moisture, browning and sometimes structure.',[
 R('Caster sugar','granules','close','*','Similar sucrose; a finer crystal dissolves more quickly. Use the same weight only if replacing regular granulated or caster sugar.',{same:['brownie','cake','cookie','drink','custard','sauce','caramel','meringue','bread','frosting','savory','frozen','other'],tags:['similar','pantry']}),
 R('Granulated sugar','granules','close','*','Standard crystalline sugar. If replacing caster sugar, allow time for crystals to dissolve.',{same:['brownie','cake','cookie','drink','custard','sauce','caramel','meringue','bread','frosting','savory','frozen','other'],tags:['similar','pantry']}),
 R('Light brown sugar','granules','adapt','brownie cookie cake bread sauce savory drink','Molasses changes flavor, color, moisture and spreading. A different result from white sugar; use a recipe-specific adjustment.',{tags:['texture','flavor']}),
 R('Dark brown sugar','granules','adapt','brownie cookie cake bread sauce savory','Stronger molasses flavor and darker color; can change moisture and spread.',{tags:['texture','flavor']}),
 R('Confectioners’ sugar','powder','adapt','frosting drink sauce dessert other','Finely powdered sugar, often with starch. Useful in smooth frosting and cold sauces; not an interchangeable replacement in baked structure or caramel.',{tags:['texture']}),
 R('Coconut sugar','granules','adapt','brownie cookie cake sauce drink','Adds caramel-like flavor and darker color. Moisture and browning may differ.',{tags:['flavor']}),
 R('Baking sweetener blend (powdered, product labeled for baking)','powder','rework','brownie cookie cake frosting dessert drink sauce frozen','Choose a product designed for the particular recipe and follow its label. Replacing sweetness alone does not replace the bulk, moisture, browning or structure provided by sugar.',{tags:['sweetness','label'],label:true,avoid:['meringue','caramel','bread']}),
 R('Powdered stevia-based baking blend','powder','rework','brownie cookie cake dessert frosting drink','Pure stevia and baking blends are not the same ingredient. Choose a blend specifically labeled for baking; use a tested recipe for its bulk and flavor. Do not convert pure concentrate by weight.',{tags:['sweetness','label'],label:true,avoid:['meringue','caramel','bread']}),
 R('Powdered erythritol-based baking blend','powder','rework','brownie cookie cake dessert frosting drink','May recrystallize, cool the mouth or change browning and moisture. Use a tested recipe for the exact blend; check the product label.',{tags:['sweetness','label'],label:true,avoid:['meringue','caramel','bread']}),
 R('Powdered monk-fruit baking blend','powder','rework','brownie cookie cake dessert frosting drink','Products vary in carrier ingredients and concentration. Choose a blend intended for the recipe and follow its tested formulation, not a generic equal-weight swap.',{tags:['sweetness','label'],label:true,avoid:['meringue','caramel','bread']}),
 R('Baking sweetener blend (granulated, product labeled for baking)','granules','rework','brownie cookie cake frosting dessert drink sauce frozen','A granular blend may still behave differently from sugar. Use a tested recipe for that blend; the package sweetness equivalence is not automatically a baking ratio.',{tags:['sweetness','label'],label:true,avoid:['meringue','caramel','bread']}),
 R('Maple syrup','liquid','adapt','drink sauce frozen dessert pancake savory','Sweet liquid with a distinctive flavor. Adds water; check the recipe formulation rather than substituting directly in baked goods.',{tags:['flavor']}),
 R('Honey','liquid','adapt','drink sauce frozen dessert pancake savory','Adds flavor, water and stickiness; avoid treating it as equivalent to dry sugar.',{tags:['flavor']}),
 R('Sweetener for drinks (label directions)','powder','adapt','drink cold-sauce','Use a product explicitly suited to the beverage or cold sauce. Taste and labeling differ; it is not a direct baking substitute.',{tags:['sweetness','label'],label:true})
]),
F('liquid-sweetener','Liquid sweetener / syrup',/^(?:liquid sweetener|honey|maple syrup|golden syrup|date syrup|agave syrup|corn syrup)$/i,'Sweetness and liquid balance.',[
 R('Honey','liquid','adapt','drink cold-sauce sauce dessert pancake bread other','Distinct flavor and different water content; follow a recipe-specific adjustment.',{tags:['flavor']}),
 R('Maple syrup','liquid','adapt','drink cold-sauce sauce dessert pancake bread other','Runny syrup with maple flavor; can change batter hydration.',{tags:['flavor']}),
 R('Granulated sugar','granules','adapt','drink sauce dessert other','Dissolve where appropriate; removing a liquid syrup alters hydration.',{tags:['pantry']}),
 R('Powdered beverage sweetener (package directions)','powder','adapt','drink cold-sauce','Select a product suitable for the intended use. Label sweetness does not define a baking ratio.',{tags:['sweetness','label'],label:true})
]),
F('butter','Butter / solid baking fat',/^(?:unsalted |salted |melted |softened )?butter$/i,'Fat, flavor, moisture, aeration and structure.',[
 R('Unsalted butter','solid','close','*','Same type of butter; check whether the original recipe expects salted or unsalted.',{tags:['similar','pantry'],same:['brownie','cookie','cake','bread','crust','frosting','savory','sauce','caramel','dessert','other']}),
 R('Salted butter','solid','adapt','brownie cookie cake bread savory sauce crust dessert pancake','Similar fat, but salt level varies by brand; adjust seasonings by recipe.',{tags:['pantry']}),
 R('Block baking margarine (suitable for baking)','solid','adapt','brownie cookie cake bread crust frosting pancake','Select a block baking fat with suitable fat content, not a tub spread. May change aeration, flavor and melting.',{tags:['similar','plant','label'],label:true}),
 R('Plant-based baking block','solid','adapt','brownie cookie cake bread crust frosting pancake','Choose a baking block with appropriate fat content. Check the ingredients and tested conversion for the product.',{tags:['plant','dairy','label'],label:true}),
 R('Neutral cooking oil','liquid','rework','brownie cake pancake savory sauce','Liquid fat lacks butter’s water and solid-fat structure. Works only in formulations designed for oil; not suitable as an automatic creaming or pastry replacement.',{tags:['plant','dairy'],avoid:['cookie','crust','frosting','bread','caramel']}),
 R('Ghee','solid','adapt','savory sauce pancake','Clarified butter has much less water and a different flavor; not a direct replacement in baking. Contains dairy-derived fat.',{tags:['flavor']})
]),
F('oils','Cooking oils',/^(?:(?:sunflower|olive|coconut|sesame|vegetable|canola|rapeseed|frying|neutral|avocado) )?oil$/i,'Fat for tenderness, cooking, dressings and flavor.',[
 R('Neutral sunflower oil','liquid','close','brownie cake pancake savory sauce cold-sauce bread other','A mild cooking oil can be exchanged by like volume for another neutral cooking oil; check heat suitability. Does not reproduce toasted sesame flavor.',{tags:['similar','plant','dairy','pantry'],same:['brownie','cake','pancake','savory','sauce','cold-sauce','bread','other']}),
 R('Rapeseed / canola oil','liquid','close','brownie cake pancake savory sauce cold-sauce bread other','Mild neutral oil. For another comparable liquid neutral oil, like volume is a practical starting point; select an oil appropriate for the cooking method.',{tags:['similar','plant','dairy'],same:['brownie','cake','pancake','savory','sauce','cold-sauce','bread','other']}),
 R('Olive oil','liquid','adapt','savory cold-sauce sauce bread cake','Has a distinctive taste; choose a suitable cooking grade. In delicate baked goods it alters flavor.',{tags:['plant','dairy','flavor']}),
 R('Melted unsalted butter','liquid','adapt','brownie cake pancake savory sauce','Contains water and milk solids unlike oil. Use a recipe-specific fat conversion.',{tags:['flavor']}),
 R('Toasted sesame oil','liquid','adapt','savory cold-sauce sauce','Strong aromatic oil mainly for flavoring. Do not replace a full quantity of frying oil with it.',{tags:['flavor','plant','dairy']})
]),
F('milk','Milk and milk alternatives',/^(?:(?:whole|semi-skimmed|skimmed|low-fat|full-fat|plant|lactose-free) )?milk$|^milk or water$/i,'Liquid, proteins, lactose and sometimes fat.',[
 R('Lactose-free milk','liquid','close','*','Choose the same milk-fat category. Sweetness may differ slightly; use the same volume as ordinary milk when the recipe does not depend on a specific milk type.',{tags:['similar','label'],same:['brownie','cookie','cake','pancake','drink','bread','sauce','cold-sauce','custard','frosting','dessert','other'],label:true}),
 R('Unsweetened soy drink','liquid','adapt','brownie cake pancake drink sauce bread cold-sauce dessert other','A plain unsweetened drink can replace some milk uses; protein and flavor differ, particularly in custards and dairy-based sauces.',{tags:['plant','dairy','label'],label:true}),
 R('Unsweetened oat drink','liquid','adapt','brownie cake pancake drink bread sauce dessert other','Oat solids and consistency differ. Check the label and use the recipe as guidance; may be less suitable for set custards.',{tags:['plant','dairy','label'],label:true}),
 R('Plain milk powder, reconstituted as directed','powder','adapt','brownie cake pancake drink bread sauce dessert other','Reconstitute to milk using the product directions. Dry powder alone does not replace liquid milk.',{tags:['pantry','label'],label:true}),
 R('Plain yogurt thinned as needed','paste','adapt','pancake cake bread sauce cold-sauce','Adds acidity and thickness. Adjust hydration and leavening in a recipe-specific way.',{tags:['texture']}),
 R('Water','liquid','rework','drink sauce savory other','Water supplies liquid but not milk protein, body, flavor or browning. Suitable only where the recipe tolerates the missing solids.',{tags:['pantry','plant','dairy']})
]),
F('milkpowder','Milk powder',/^(?:skimmed |whole |full-fat |nonfat )?milk powder$/i,'Dry milk solids without added liquid.',[
 R('Milk powder of comparable type','powder','close','*','Check milk-fat type and product ingredients. A similar unsweetened milk powder can retain the dry solids.',{tags:['similar','label'],label:true}),
 R('Reconstituted milk','liquid','rework','drink sauce dessert','Adds water; must reformulate liquid balance.',{tags:['pantry']}),
 R('Soy milk powder (plain)','powder','rework','drink sauce dessert cake','Plant powder has different composition and dispersibility; follow label and recipe testing.',{tags:['plant','dairy','label'],label:true})
]),
F('whey','Whey as a baking ingredient',/^(?:(?:chocolate|vanilla|unflavoured|unflavored|plain|protein) )?whey(?: protein(?: isolate| concentrate)?)?$|^(?:unflavoured |unflavored )?wpc\s*\d*$|^wpi\s*\d*$/i,'Dry protein ingredient; water absorption, flavor and structure vary.',[
 R('Whey of comparable type and flavor','powder','close','*','Match concentrate/isolate, flavor and label. Different products absorb liquid differently, so follow the recipe and review consistency.',{tags:['similar','label'],label:true}),
 R('Unflavored whey used as a recipe ingredient','powder','adapt','brownie cake cookie pancake drink dessert sauce other','Flavor and sweetness may need adjustment. Match original powder type; do not infer equivalence between concentrates and isolates.',{tags:['similar','label'],label:true}),
 R('Recipe formulated with flour and milk ingredients','dry','rework','brownie cookie cake pancake bread','Use a separately tested formula; flour and whey are not interchangeable for baking.',{tags:['pantry']}),
 R('Plant-based baking protein ingredient (recipe formulated for it)','powder','rework','brownie cake cookie pancake drink sauce dessert','Plant protein powders can thicken or dry differently. Follow a recipe developed for the specific ingredient; check allergens and product label.',{tags:['plant','dairy','label'],label:true})
]),
F('flour','Wheat flour',/^(?:(?:all-purpose|plain|wheat|cake|bread|self-raising|self-rising|whole wheat) )?flour$/i,'Starch, gluten and bulk for structure.',[
 R('Plain all-purpose flour','powder','close','brownie cookie cake pancake sauce savory bread crust other','Closest common flour for recipes specifying ordinary flour. Only exchange like flour types; bread, cake and self-raising flours differ.',{tags:['similar','pantry']}),
 R('Cake flour','powder','adapt','cake brownie pancake','Lower-protein flour can give a softer crumb. Absorption and structure differ; not a bread-flour substitute.',{tags:['texture']}),
 R('Bread flour','powder','adapt','bread pizza savory','Higher-gluten flour can strengthen dough; may change hydration and tenderness.',{tags:['texture']}),
 R('Gluten-free baking flour blend (recipe/label specific)','powder','rework','brownie cookie cake pancake crust','Choose a recipe designed for the blend. Check ingredients and cross-contact; do not assume a one-for-one switch.',{tags:['gluten','label'],label:true}),
 R('Cornstarch','powder','adapt','sauce savory','Useful for thickening sauces, not for replacing the full flour structure of baked goods. Use sauce-specific instructions.',{tags:['texture','plant','gluten']}),
 R('Oat flour','powder','rework','pancake cookie cake brownie','Different structure and water absorption. A tested oat-flour formulation is needed; check label if gluten avoidance matters.',{tags:['plant','label'],label:true})
]),
F('riceflour','Rice flour / starch flour',/^(?:glutinous rice flour|rice flour|sweet rice flour|tapioca flour|semolina)$/i,'Recipe-specific starch structure and texture.',[
 R('The same specified flour type','powder','close','*','Glutinous rice flour, ordinary rice flour and semolina have different properties. Choose the same type for close results.',{tags:['similar','label'],label:true}),
 R('Recipe developed for a different flour','powder','rework','*','Select a separately tested formulation. Especially for mochi and semolina desserts, starch type is essential.',{tags:['label'],label:true})
]),
F('eggs','Whole eggs',/^(?:egg|eggs|whole egg|whole eggs)$/i,'Binding, emulsification, moisture, aeration and setting.',[
 R('Whole eggs of equivalent size','solid','close','*','Match the recipe’s egg size or weight; do not substitute yolks or whites by count.',{tags:['similar','pantry'],same:['brownie','cake','cookie','pancake','bread','custard','savory','sauce','frosting','dessert','other']}),
 R('Commercial egg replacer labeled for baking','powder','rework','brownie cookie cake pancake bread','Choose a product appropriate for the baking role. Follow its recipe/label directions; it cannot be assumed to reproduce the set or aeration of eggs.',{tags:['plant','egg','label'],label:true}),
 R('Unsweetened fruit purée','paste','rework','brownie cake pancake','Can supply moisture and some binding in a recipe designed for it, but cannot reproduce egg protein setting or whipped foam. Alters flavor and texture.',{tags:['plant','egg','texture']}),
 R('Ground flax mixture (recipe formulated for it)','paste','rework','cookie brownie pancake bread','A binding mixture works in some tested recipes; it does not set like egg or reproduce foam. Not for egg custard or mayonnaise.',{tags:['plant','egg']}),
 R('Tofu scramble (separate recipe)','solid','rework','savory','A different preparation when eggs are the main dish. Follow a tofu recipe rather than a replacement amount.',{tags:['plant','egg']})
]),
F('whites','Egg whites',/^egg whites?$/i,'Foam, binding and protein set.',[
 R('Liquid egg whites of the same type','liquid','adapt','meringue cake frosting dessert','Choose an appropriate product and follow the recipe’s whipping instructions. Pasteurized products vary in whipping behavior.',{tags:['similar','label'],label:true}),
 R('Aquafaba-based meringue recipe','liquid','rework','meringue frosting dessert','Aquafaba can form foam in specifically formulated recipes, but stability, sugar balance and baking behavior differ. Use a tested aquafaba recipe instead of converting directly.',{tags:['plant','egg','texture']})
]),
F('yolks','Egg yolks',/^egg yolks?$/i,'Emulsification, enrichment and custard setting.',[
 R('Egg yolk of comparable size','solid','close','custard cake cookie sauce frosting dessert other','Match the original yolk size or weight.',{tags:['similar'],same:['custard','cake','cookie','sauce','frosting','dessert','other']}),
 R('Separate egg-free custard or emulsion recipe','paste','rework','custard sauce dessert','Yolk provides protein setting and emulsification. Choose a tested starch-set or egg-free formulation instead of a direct swap.',{tags:['egg','plant']})
]),
F('cocoa','Cocoa powder',/^(?:(?:unsweetened|natural|dutch-process|dutch-processed) )?cocoa(?: powder)?$/i,'Chocolate flavor, dry solids, color and acidity.',[
 R('Unsweetened cocoa of the same processing type','powder','close','*','Match natural versus Dutch-process cocoa. Use like weight only when the type is known to be equivalent.',{tags:['similar','pantry']}),
 R('Dutch-process cocoa','powder','adapt','brownie cookie cake dessert drink sauce frosting','Different acidity affects leavening and color. Especially when baking soda is used, check a compatible formulation.',{tags:['flavor','texture']}),
 R('Natural unsweetened cocoa','powder','adapt','brownie cookie cake dessert drink sauce frosting','Natural cocoa acidity can affect the recipe; not a universal swap for alkalized cocoa.',{tags:['flavor']}),
 R('Carob powder','powder','rework','drink frosting dessert cake brownie','Different flavor, sweetness and composition from cocoa. Use a recipe formulated for carob.',{tags:['flavor','plant']}),
 R('Dark chocolate','solid','rework','brownie cake sauce dessert frosting drink','Chocolate adds cocoa butter and usually sugar; cannot replace cocoa powder directly.',{tags:['flavor']})
]),
F('darkchoc','Dark or unspecified chocolate',/^(?:dark |semi-sweet |bittersweet )?chocolate$|^melted chocolate$|^dark chocolate centers$/i,'Cocoa solids, cocoa butter, sweetness and setting.',[
 R('Dark chocolate of comparable cocoa percentage','solid','close','*','Match cocoa percentage and intended use (baking, melting or coating). Similar formulations can generally be exchanged by weight.',{tags:['similar','label'],same:['brownie','cake','cookie','drink','dessert','frosting','sauce','frozen','other'],label:true}),
 R('Milk chocolate','solid','adapt','brownie cookie dessert frosting drink cake','More milk solids and often more sugar; alters sweetness and setting. Ganache needs its own formulation.',{tags:['flavor']}),
 R('Dark chocolate chips','solid','adapt','cookie brownie cake dessert','Suitable as pieces; chips may not melt like couverture or bars.',{tags:['texture']}),
 R('Cocoa powder','powder','rework','brownie cake drink sauce dessert','Cocoa powder lacks much of chocolate’s fat and sweetness; use a tested formula, not a direct swap.',{tags:['flavor']})
]),
F('milkchoc','Milk chocolate',/^milk chocolate$/i,'Sweet chocolate, cocoa butter and milk solids.',[
 R('Milk chocolate of comparable cocoa percentage','solid','close','*','Match the product’s sweetness and melting behavior.',{tags:['similar','label'],label:true}),
 R('Dark chocolate','solid','adapt','brownie cookie cake dessert drink frosting','Less milk flavor and different sweetness, bitterness and setting; ganache balance changes.',{tags:['flavor']}),
 R('White chocolate','solid','adapt','cookie cake dessert','Different cocoa solids and sweetness; not suited to recipes requiring cocoa flavor.',{tags:['flavor']})
]),
F('whitechoc','White chocolate',/^white chocolate$/i,'Fat, sweetness and milk solids without dark cocoa solids.',[
 R('White chocolate with comparable cocoa butter','solid','close','*','Use comparable baking or melting chocolate; coatings may behave differently.',{tags:['similar','label'],label:true}),
 R('White chocolate chips','solid','adapt','cookie brownie cake dessert','Appropriate as pieces; not all chips melt smoothly.',{tags:['texture']}),
 R('Milk chocolate','solid','adapt','cookie brownie dessert','Changes color, cocoa flavor and setting.',{tags:['flavor']})
]),
F('chips','Chocolate chips and pieces',/^(?:(?:white|milk|dark) )?chocolate chips$/i,'Discrete chocolate pieces and texture.',[
 R('Chopped chocolate of matching type','solid','close','cookie brownie cake pancake dessert other','Chop a baking bar of similar type and sweetness. Use like weight for mix-ins; piece size changes texture.',{tags:['similar','pantry'],same:['cookie','brownie','cake','pancake','dessert','other']}),
 R('Chocolate chunks','solid','adapt','cookie brownie cake dessert','Larger pieces change melting pockets and distribution.',{tags:['texture']}),
 R('Cacao nibs','dry','adapt','cookie brownie dessert','Crunchy and bitter; they will not melt into sweet chocolate pockets.',{tags:['texture','flavor']}),
 R('Chopped nuts (if appropriate)','solid','adapt','cookie brownie cake dessert','Adds crunch instead of melted chocolate. Check allergens and the recipe’s flavor balance.',{tags:['texture']})
]),
F('vanilla','Vanilla flavorings',/^(?:(?:alcohol[- ]free|vanilla) )?(?:vanilla )?(?:aroma|extract|essence|paste|sugar)$|^alcohol-free vanilla aroma$/i,'Aroma; concentration and carrier vary.',[
 R('Alcohol-free vanilla aroma','liquid','adapt','*','Use the manufacturer’s stated concentration for the recipe. Verify alcohol-free ingredients rather than relying on the product name.',{tags:['label','flavor'],label:true}),
 R('Alcohol-free vanilla extract','liquid','adapt','*','Check that the product is explicitly alcohol-free and follow label equivalency; aroma and extract strengths differ.',{tags:['label','flavor'],label:true}),
 R('Vanilla sugar','powder','adapt','brownie cookie cake pancake drink dessert frosting custard other','Adds both vanilla flavor and sugar. Account for the added bulk/sweetness, according to the product label.',{tags:['pantry','flavor','label'],label:true}),
 R('Vanilla bean powder','powder','adapt','brownie cookie cake pancake drink dessert frosting custard other','Concentration and composition vary; use a food-grade product and the label directions.',{tags:['flavor','label'],label:true})
]),
F('cream','Cream',/^(?:(?:heavy|whipping|double|single|whipped|fresh) )?cream$/i,'Fat, body, emulsion and sometimes whipping.',[
 R('Cream of similar fat percentage','liquid','close','*','Match the fat percentage and whether the recipe requires whipping. A similar cream is the closest option.',{tags:['similar','label'],label:true}),
 R('Whipping cream','liquid','adapt','dessert frosting cake sauce drink','Use whipping-grade cream where aeration is required; fat and stabilizer content affect results.',{tags:['similar','label'],label:true}),
 R('Plain thick yogurt','paste','adapt','cold-sauce savory drink','Tangier and less suited to whipping or high-heat sauces; add gently in compatible recipes.',{tags:['texture']}),
 R('Plant cooking cream','liquid','adapt','sauce savory cold-sauce drink dessert','Choose a cooking-grade product or a whipping-grade product as appropriate; do not assume they are interchangeable.',{tags:['plant','dairy','label'],label:true}),
 R('Full-fat coconut milk','liquid','adapt','sauce savory drink dessert','Adds coconut flavor and variable fat; not a direct replacement for whipped dairy cream.',{tags:['plant','dairy','flavor']})
]),
F('yogurt','Cultured dairy: yogurt, skyr, labneh',/^(?:(?:plain|greek|thick|natural|full-fat|low-fat|strained) )?(?:yogurt|yoghurt|skyr|labneh|sour cream)$/i,'Moisture, mild acidity, cultured flavor and thickness.',[
 R('Plain thick Greek yogurt','paste','close','cold-sauce pancake cake drink dessert savory sauce other','Choose similar thickness and fat content. In a cold dressing or topping, like weight is usually practical; baking and heat behavior may differ.',{tags:['similar','texture'],same:['cold-sauce','drink']}),
 R('Plain skyr','paste','adapt','cold-sauce pancake cake drink dessert frosting savory other','Usually thick and tangy; adjust texture if needed. May behave differently under heat.',{tags:['texture']}),
 R('Plain yogurt','paste','adapt','cold-sauce pancake cake drink dessert savory sauce','Thinner consistency can change batters and dressings; use a compatible recipe.',{tags:['pantry']}),
 R('Sour cream','paste','adapt','cold-sauce cake pancake savory sauce dessert','Rich and tangy; fat and acidity affect baking and texture.',{tags:['flavor','texture']}),
 R('Plain unsweetened plant yogurt','paste','adapt','cold-sauce pancake cake drink dessert savory','Choose comparable consistency; composition varies. Check ingredients, allergens and label for baking behavior.',{tags:['plant','dairy','label'],label:true}),
 R('Labneh','paste','adapt','cold-sauce savory dessert','Dense strained yogurt; salt and thickness may differ.',{tags:['texture']})
]),
F('softcheese','Soft cheeses',/^(?:cream cheese|cottage cheese|ricotta|mascarpone|kajmak)$/i,'Dairy body, fat, water and sometimes set structure.',[
 R('Full-fat cream cheese','paste','adapt','cheesecake frosting cake cold-sauce dessert savory other','Close when original is cream cheese; do not assume spreadable and block versions set alike.',{tags:['similar','texture']}),
 R('Ricotta','paste','adapt','cake pancake savory dessert sauce','Curd structure and water content differ; drain if the chosen recipe calls for it. Cheesecake may need a separate formulation.',{tags:['texture']}),
 R('Blended cottage cheese','paste','rework','cold-sauce pancake savory drink dessert','Adds grainy curds and moisture; blending changes texture but not composition. Not a direct cheesecake conversion.',{tags:['texture']}),
 R('Mascarpone','paste','adapt','dessert frosting cake cold-sauce','Rich cheese with different water and fat content; not interchangeable in set cheesecakes.',{tags:['flavor','texture']}),
 R('Plant cream-cheese-style baking product','paste','rework','cheesecake frosting cold-sauce dessert','Use a recipe tested for that product. Check label and allergens.',{tags:['plant','dairy','label'],label:true})
]),
F('hardcheese','Cheeses for savory recipes',/^(?:(?:grated|shredded|unsalted melting) )?(?:cheddar|mozzarella|parmesan|feta|halloumi|cheese)$/i,'Savory flavor, salt, melt and structure.',[
 R('Cheese of the same style','solid','close','savory sauce bread other','Match the melt, salt and moisture characteristics (e.g. similar mozzarella or cheddar). Look for the appropriate label.',{tags:['similar','label'],label:true}),
 R('Mozzarella','solid','adapt','savory bread sauce','Mild, stretchy melt; not as salty or sharp as parmesan or feta.',{tags:['texture']}),
 R('Cheddar','solid','adapt','savory bread sauce','Sharper flavor and a different melting texture.',{tags:['flavor']}),
 R('Feta','solid','adapt','savory cold-sauce','Crumbly, salty cheese; not a stretchy melt replacement.',{tags:['flavor']}),
 R('Plant-based melting cheese alternative','solid','adapt','savory bread sauce','Choose one formulated for the desired melt. Check allergens and label.',{tags:['plant','dairy','label'],label:true})
]),
F('leavener','Baking powder',/^baking powder$/i,'Chemical leavening; matched to recipe and acidity.',[
 R('Fresh baking powder of the same type','powder','close','brownie cookie cake pancake bread dessert other','Replace with a fresh comparable baking powder and follow the recipe amount.',{tags:['similar','pantry'],same:['brownie','cookie','cake','pancake','bread','dessert','other']}),
 R('Recipe formulated with baking soda and acid','powder','rework','brownie cookie cake pancake bread','Baking soda is not a one-for-one baking powder replacement. A tested acid-balanced formulation is necessary.',{tags:['label']})
]),
F('soda','Baking soda',/^(?:baking soda|bicarbonate of soda|sodium bicarbonate)$/i,'Alkaline leavener that requires an appropriate acid.',[
 R('Food-grade baking soda','powder','close','*','Use the same specified food-grade baking soda; match the original amount.',{tags:['similar','pantry'],same:['brownie','cookie','cake','pancake','bread','dessert','other']}),
 R('Recipe formulated for baking powder','powder','rework','brownie cookie cake pancake bread','Changing leavener alters acid balance. Do not directly exchange equal amounts.',{tags:['label']})
]),
F('yeast','Yeast',/^(?:(?:dry|instant|active dry|fresh) )?yeast$/i,'Fermentation and dough rise.',[
 R('Yeast of the same type','granules','close','bread pizza dessert other','Match active dry versus instant and follow the recipe/label instructions.',{tags:['similar','label'],label:true}),
 R('Active dry yeast','granules','adapt','bread pizza dessert other','Activation and proofing can differ from instant yeast. Use package directions and a tested dough conversion.',{tags:['label'],label:true}),
 R('Fresh yeast','solid','adapt','bread pizza dessert other','Different moisture and activity; use recipe- or package-specific equivalence.',{tags:['label'],label:true})
]),
F('starch','Cornstarch and sauce starches',/^(?:cornstarch|corn starch|cornflour|potato starch|tapioca starch)$/i,'Thickening; starches differ in gel texture and heating.',[
 R('Potato starch','powder','adapt','sauce savory custard dessert','Thickens liquids differently and may dislike prolonged high heat; use sauce-specific guidance.',{tags:['texture','plant','gluten']}),
 R('Tapioca starch','powder','adapt','sauce dessert custard savory','Often yields a different, more elastic texture; use a tested formulation.',{tags:['texture','plant','gluten']}),
 R('Plain wheat flour','powder','adapt','sauce savory','Requires cooking and a different amount; not a direct exchange by weight.',{tags:['pantry']}),
 R('Cornstarch','powder','close','sauce custard dessert savory other','Use the same corn starch if that is the original ingredient. Do not confuse with cornmeal.',{tags:['similar','pantry']})
]),
F('gum','Xanthan gum and stabilizers',/^(?:xanthan gum|guar gum)$/i,'Small-quantity thickener and stabilizer.',[
 R('Xanthan gum of equivalent food grade','powder','close','*','Use food-grade xanthan gum where specifically called for, following the recipe amount.',{tags:['similar','label'],label:true}),
 R('Guar gum (formulation designed for it)','powder','rework','cold-sauce drink frozen sauce dessert','Gums hydrate differently; use a tested formula and product directions. Do not infer an equal dose.',{tags:['texture','label'],label:true}),
 R('Cooked starch-thickened recipe','powder','rework','sauce custard dessert savory','Starch needs heating; choose a cooked recipe formulated for starch instead of swapping small amounts.',{tags:['pantry','texture']})
]),
F('gelatin','Gelatin & setting agents',/^(?:halal |unflavoured |unflavored )?gelatin$/i,'Sets liquids when cooled; strength and type vary.',[
 R('Halal-certified gelatin of equivalent type','powder','close','dessert cheesecake custard cold-sauce frozen other','Check certification, bloom strength and manufacturer directions. Sheet and powder forms require specific conversions.',{tags:['similar','label'],label:true}),
 R('Agar-based dessert recipe','powder','rework','dessert cheesecake custard cold-sauce','Agar sets differently and typically requires heating. Use a recipe formulated for agar, not gelatin’s stated weight.',{tags:['plant','label','texture'],label:true}),
 R('Pectin-based recipe','powder','rework','dessert sauce','Pectin requires a specific fruit/sugar/acid system. Select a tested jam or gel formulation.',{tags:['plant','label'],label:true})
]),
F('condensed','Condensed milk / evaporated milk',/^(?:sweetened )?condensed milk$|^evaporated milk$/i,'Concentrated dairy solids and sometimes sugar.',[
 R('Same type of condensed or evaporated milk','liquid','close','*','Sweetened condensed milk and evaporated milk are different products. Match the specified type, sweetness and concentration.',{tags:['similar','label'],label:true}),
 R('Recipe formulated with milk and sugar','liquid','rework','dessert cake brownie drink frosting','Use a tested recipe that accounts for the different milk solids and water content.',{tags:['pantry']}),
 R('Plant-based condensed milk product','liquid','rework','dessert frosting cake','Match product type and use a recipe tested for it; check sweetness and label.',{tags:['plant','dairy','label'],label:true})
]),
F('coconutmilk','Coconut milk',/^coconut milk$/i,'Liquid and coconut fat; creamy flavor.',[
 R('Coconut milk of comparable fat level','liquid','close','*','Match canned cooking coconut milk versus a thin beverage.',{tags:['similar','plant','dairy','label'],label:true}),
 R('Plant cooking cream','liquid','adapt','savory sauce dessert drink','Check cooking suitability and thickness; different flavor.',{tags:['plant','dairy','label'],label:true}),
 R('Dairy cooking cream','liquid','adapt','savory sauce dessert','Changes flavor and fat composition; check heat behavior.',{tags:['texture']})
]),
F('nuts','Whole and chopped nuts',/^(?:(?:chopped|roasted|ground) )?(?:peanuts|hazelnuts|walnuts|almonds|pistachios|pecans|cashews)$/i,'Crunch, fat and distinctive flavor; allergen considerations.',[
 R('Chopped almonds','solid','adapt','cookie brownie cake dessert savory salad other','Similar crunchy mix-in, different flavor; tree nut allergen.',{tags:['texture']}),
 R('Chopped walnuts','solid','adapt','cookie brownie cake dessert savory salad other','Different flavor and fat; tree nut allergen.',{tags:['texture','flavor']}),
 R('Chopped hazelnuts','solid','adapt','cookie brownie cake dessert other','Distinct toasted flavor; tree nut allergen.',{tags:['flavor']}),
 R('Toasted pumpkin or sunflower seeds','solid','adapt','cookie brownie cake dessert savory salad other','Crunchy alternative but different flavor/fat. Check package ingredients and cross-contact if avoiding nuts.',{tags:['texture','plant','label'],label:true}),
 R('Chocolate chunks','solid','adapt','cookie brownie cake dessert','Different texture and sweetness; does not reproduce nut flavor.',{tags:['flavor']})
]),
F('nutspread','Nut butters and tahini',/^(?:(?:protein |chocolate )?(?:peanut|hazelnut|pistachio|almond|cashew) (?:butter|paste|spread|cream)|tahini|belqidor|chocolate (?:hazelnut )?spread)$/i,'Fat, paste consistency and often added sugar.',[
 R('Plain peanut butter','paste','adapt','brownie cookie cake drink sauce cold-sauce dessert frosting other','Strong peanut flavor; sweetness and oil separation vary. Contains peanuts.',{tags:['texture','flavor']}),
 R('Hazelnut or almond butter','paste','adapt','brownie cookie cake drink sauce dessert frosting','Different flavor and consistency; tree nut allergen.',{tags:['flavor']}),
 R('Sunflower seed butter','paste','adapt','brownie cookie cake drink sauce dessert','Seed paste has a different flavor and consistency; check product ingredients and cross-contact.',{tags:['plant','label'],label:true}),
 R('Tahini','paste','adapt','savory cold-sauce sauce dessert','Sesame flavor and bitterness may be pronounced. Contains sesame.',{tags:['flavor','plant']}),
 R('Chocolate hazelnut spread','paste','adapt','brownie cookie cake drink dessert frosting','Often sweetened and flavored; compare product label and adjust recipe-specific sweetness and liquid balance.',{tags:['flavor','label'],label:true})
]),
F('oats','Oats',/^(?:rolled |quick |ground )?oats$|^oatmeal$/i,'Dry grains, texture and water absorption.',[
 R('Rolled oats','dry','close','cookie pancake breakfast drink dessert other','Match rolled oats where called for; texture differs from instant oats.',{tags:['similar','pantry']}),
 R('Quick oats','dry','adapt','cookie pancake breakfast drink dessert other','Finer flakes soften faster and change texture.',{tags:['texture']}),
 R('Ground oat flour','powder','rework','cookie pancake cake drink','Loses flake structure and changes absorption. Use a recipe developed for oat flour.',{tags:['texture']}),
 R('Certified gluten-free oats (same form)','dry','adapt','cookie pancake breakfast drink dessert other','Check certification, allergy needs and same grind/flake size.',{tags:['gluten','label'],label:true})
]),
F('biscuits','Biscuits, crumbs and cookie bases',/^(?:(?:digestive|plain|chocolate|chocolate sandwich|biscoff|sandwich) )?(?:biscuits|cookies|crackers)$|^biscoff biscuits$|^ladyfingers$/i,'Crunch or crumb structure; sweetness and absorbency.',[
 R('Digestive biscuits','dry','adapt','crust cheesecake dessert cake other','Useful for crumb bases; sweetness and fat vary, so check the recipe’s binder.',{tags:['texture','pantry']}),
 R('Plain tea biscuits','dry','adapt','crust cheesecake dessert cake other','Milder flavor and different absorbency.',{tags:['texture']}),
 R('Graham-style crackers','dry','adapt','crust cheesecake dessert','Different crumb, sweetness and availability; adjust the base using a tested recipe.',{tags:['texture']}),
 R('Chocolate sandwich cookies','dry','adapt','crust cheesecake dessert cake','Filling and cocoa change fat, sweetness and color. Not equivalent to a plain biscuit.',{tags:['flavor']}),
 R('Recipe-specific sponge fingers','solid','rework','dessert cake','Tiramisu-style soaked sponge fingers absorb liquid differently from crumb biscuits.',{tags:['texture']})
]),
F('spread','Sweet cookie spreads',/^(?:biscoff spread|cookie spread|protein caramel sauce|thick chocolate sauce|chocolate peanut butter protein sauce|traditional salted caramel|salted caramel sauce|caramel sauce|caramel|toffee pieces)$/i,'Sweet flavor and recipe-specific moisture or setting.',[
 R('Same style of spread or sauce','paste','close','dessert cake brownie cookie frosting drink other','Match consistency and intended use; compare label and sweetness.',{tags:['similar','label'],label:true}),
 R('Chocolate spread','paste','adapt','dessert brownie cookie frosting drink','Changes flavor and potentially consistency; not a caramel substitute for sugar cooking.',{tags:['flavor']}),
 R('Caramel sauce','liquid','adapt','dessert frosting drink pancake cake','Topping sauces differ in thickness; a pourable sauce is not a dry filling or boiled confectionery substitute.',{tags:['flavor']})
]),
F('lemonjuice','Citrus juice and vinegar',/^(?:lemon juice|lime juice|orange juice|white vinegar|apple cider vinegar|vinegar|pickle juice)$/i,'Acidity, brightness and liquid; not interchangeable for preservation.',[
 R('Lemon juice','liquid','adapt','cold-sauce sauce savory drink cake dessert pancake','Provides citrus acidity; lime and vinegar have different tastes and acidity. Do not use as a preservation conversion.',{tags:['flavor','pantry']}),
 R('Lime juice','liquid','adapt','cold-sauce sauce savory drink dessert','Different citrus flavor; use appropriate recipe guidance.',{tags:['flavor']}),
 R('Mild vinegar','liquid','adapt','cold-sauce sauce savory','Sharp acidity and no citrus aroma; use dressing-specific guidance. Never infer a canning or preservation ratio.',{tags:['pantry','flavor']})
]),
F('zest','Citrus zest',/^(?:lemon|orange|lime) zest$/i,'Aromatic citrus oils, little liquid.',[
 R('Zest from another citrus fruit','fresh','adapt','cake cookie dessert drink savory sauce frosting','Changes aroma while retaining zest-like texture. Use clean fruit and avoid bitter pith.',{tags:['flavor']}),
 R('Food-grade citrus zest powder','powder','adapt','cake cookie dessert drink savory sauce frosting','Concentration and flavor vary; follow label guidance.',{tags:['label','flavor'],label:true}),
 R('Citrus juice','liquid','rework','drink cold-sauce sauce dessert','Adds acidity and water but not the same concentrated aroma; review liquid balance.',{tags:['flavor']})
]),
F('salt','Salt and salt seasoning',/^(?:sea |table |kosher |fine |coarse )?salt$|^salt and pepper$/i,'Seasoning; ionic effects in dough and setting.',[
 R('Fine sea salt','granules','close','*','Crystal size changes volume measures. Match weight for comparable plain salt and use the original recipe’s amount. Not a curing/preservation substitute.',{tags:['similar','pantry'],same:['brownie','cookie','cake','pancake','bread','savory','sauce','cold-sauce','dessert','other']}),
 R('Table salt','granules','close','*','Choose food-grade plain salt. Match by weight rather than spoon volume for different crystal sizes.',{tags:['similar','pantry'],same:['brownie','cookie','cake','pancake','bread','savory','sauce','cold-sauce','dessert','other']}),
 R('Herbs or citrus seasoning (flavor alternative)','fresh','adapt','savory cold-sauce sauce','Changes the flavor profile but does not reproduce salt chemistry. Not a substitute for curing or safety processes.',{tags:['flavor']})
]),
F('garlic','Garlic',/^(?:fresh )?garlic(?: powder)?$/i,'Savory aroma; fresh and dry forms differ.',[
 R('Fresh garlic','fresh','adapt','savory cold-sauce sauce bread','Fresh flavor and moisture differ from dried powder; adjust by taste in ordinary savory cooking.',{tags:['flavor','pantry']}),
 R('Garlic powder','powder','adapt','savory cold-sauce sauce bread','Concentrated dried flavor without fresh moisture. Use recipe- or label-specific guidance.',{tags:['pantry','flavor','label'],label:true}),
 R('Garlic granules','granules','adapt','savory cold-sauce sauce bread','Coarser dried garlic; hydrate where needed; concentration varies.',{tags:['flavor']}),
 R('Finely minced shallot','fresh','adapt','savory cold-sauce sauce','Different allium flavor; not equivalent to garlic.',{tags:['flavor']})
]),
F('onion','Onion',/^(?:(?:red|white|yellow|fresh) )?onion(?: powder)?$/i,'Aromatic sweetness, flavor and sometimes bulk.',[
 R('Yellow or white onion','fresh','close','savory sauce cold-sauce','Similar culinary role; flavor and moisture differ slightly.',{tags:['similar','pantry']}),
 R('Shallots','fresh','adapt','savory sauce cold-sauce','Milder onion-like flavor and different size.',{tags:['flavor']}),
 R('Onion powder','powder','adapt','savory sauce cold-sauce','Use only where onion is mainly a seasoning. Powder does not supply the volume of chopped onion.',{tags:['pantry','label'],label:true}),
 R('Spring onion','fresh','adapt','savory cold-sauce','Different fresh flavor; best in salads and toppings.',{tags:['flavor']})
]),
F('herbs','Herbs and herb mixtures',/^(?:fresh |dried |italian )?(?:herbs|dill|parsley|basil|oregano|chives|coriander|cilantro|za.?atar)$/i,'Fragrance, garnish and seasoning.',[
 R('Same herb in fresh form','fresh','adapt','savory sauce cold-sauce salad bread','Fresh and dried herbs differ in concentration. Use recipe guidance and taste.',{tags:['similar','flavor']}),
 R('Same herb in dried form','dry','adapt','savory sauce cold-sauce salad bread','A useful seasoning option, not a direct equal-volume swap for a fresh herb garnish.',{tags:['pantry','similar']}),
 R('Italian herb blend','dry','adapt','savory sauce bread','Changes the herb profile; read components and adjust seasoning.',{tags:['flavor','label'],label:true}),
 R('Parsley','fresh','adapt','savory cold-sauce salad','Mild herbal garnish; does not reproduce strong basil or dill flavor.',{tags:['flavor']})
]),
F('spices','Spices and spice blends',/^(?:smoked paprika|paprika|cayenne|pepper|black pepper|cinnamon|cumin|ginger|pul biber|chili flakes|dried mild chilies|chili seasoning|(?:shawarma|taco|cajun|tikka|fajita) (?:spice|seasoning)|curry powder|ras el hanout)$/i,'Specific aroma, warmth and heat; blends vary.',[
 R('Same spice, ground','powder','close','*','Match the named spice and heat level. Whole and ground spices differ in concentration; use the recipe and label.',{tags:['similar','pantry']}),
 R('Same spice, whole','solid','adapt','savory sauce drink dessert other','Whole spices may need crushing, steeping or removal; not a direct powder-volume conversion.',{tags:['texture']}),
 R('Recipe-appropriate spice blend','powder','adapt','savory sauce cold-sauce bread','Match cuisine and heat preference; check blend ingredients, salt and allergens.',{tags:['flavor','label'],label:true})
]),
F('mustard','Mustard',/^(?:dijon |yellow )?mustard$/i,'Pungency and emulsification in sauces.',[
 R('Dijon mustard','paste','adapt','cold-sauce sauce savory','Smooth and pungent; flavor and acidity differ from yellow mustard.',{tags:['flavor','texture']}),
 R('Yellow mustard','paste','adapt','cold-sauce sauce savory','Milder flavor and different acidity; useful in dressings.',{tags:['pantry','flavor']}),
 R('Mustard powder','powder','adapt','cold-sauce sauce savory','Needs liquid and seasoning; label/recipe directions determine the strength. Contains mustard.',{tags:['label'],label:true})
]),
F('mayo','Mayonnaise',/^mayonnaise$/i,'Emulsion, fat, body and acidity.',[
 R('Mayonnaise of comparable style','paste','close','cold-sauce savory sauce','Choose similar consistency and product ingredients.',{tags:['similar','label'],label:true}),
 R('Egg-free mayonnaise-style product','paste','adapt','cold-sauce savory','Choose a product labeled for the use and check ingredients.',{tags:['egg','plant','label'],label:true}),
 R('Plain thick yogurt','paste','adapt','cold-sauce savory','Tangier and behaves differently from an oil emulsion; use a dressing recipe developed for yogurt.',{tags:['texture']}),
 R('Hummus','paste','adapt','cold-sauce savory','Earthier flavor and different thickness; may contain sesame.',{tags:['plant','texture']})
]),
F('soy','Soy sauce and savory fermented sauces',/^(?:soy sauce|halal gochujang|gochujang|halal curry paste|curry paste|chipotle in adobo|hot sauce)$/i,'Savory seasoning, salt, heat and distinctive fermented flavors.',[
 R('Same sauce or paste style','paste','close','savory sauce cold-sauce','Match flavor, heat and concentration. Verify halal certification and ingredient label when relevant.',{tags:['similar','label'],label:true}),
 R('Tamari-style soy sauce','liquid','adapt','savory sauce cold-sauce','Different salt and flavor. Check gluten-free and halal labeling as needed; not a substitute for chili paste.',{tags:['flavor','gluten','label'],label:true}),
 R('Mild chili sauce','liquid','adapt','savory sauce cold-sauce','Changes heat, salt and flavor; not a direct replacement for savory fermented paste.',{tags:['flavor']}),
 R('Recipe-specific seasoning blend','powder','rework','savory sauce cold-sauce','Dry seasoning lacks the sauce’s moisture and fermentation; use a recipe designed for it.',{tags:['label'],label:true})
]),
F('tomato','Tomato products',/^(?:(?:tomato )?passata|crushed tomatoes|diced tomatoes|tomato sauce|tomato paste|ketchup|tomatoes|tomato|cherry tomatoes|sun-dried tomatoes|salsa)$/i,'Acidity, sweetness, water, tomato solids and sometimes seasoning.',[
 R('Passata','liquid','adapt','sauce savory','Smooth strained tomato; thicker or thinner than other tomato products. Adjust recipe consistency.',{tags:['texture','pantry']}),
 R('Crushed canned tomatoes','paste','adapt','sauce savory','Chunkier, different water content; simmer as appropriate.',{tags:['texture']}),
 R('Fresh chopped tomatoes','fresh','adapt','savory cold-sauce salad sauce','More varied moisture; useful where fresh texture is suitable.',{tags:['flavor']}),
 R('Tomato paste','paste','rework','sauce savory','Highly concentrated paste; use in a formula with suitable added liquid, not as an equal-amount substitute.',{tags:['texture']})
]),
F('stock','Stock and broth',/^(?:halal )?(?:(?:beef|chicken|vegetable) )?(?:stock|broth)$/i,'Savory liquid, salt and aroma.',[
 R('Stock of the same type','liquid','close','savory sauce soup other','Match strength and salt; verify halal status where requested.',{tags:['similar','label'],label:true}),
 R('Vegetable stock','liquid','adapt','savory sauce soup','Changes meaty flavors; use a compatible seasoning balance.',{tags:['plant','label'],label:true}),
 R('Stock powder or cube prepared as directed','powder','adapt','savory sauce soup','Reconstitute with water according to the label; dry powder alone does not replace liquid stock.',{tags:['pantry','label'],label:true})
]),
F('water','Water',/^(?:(?:cold|warm|boiling|sparkling|hot) )?water$/i,'Hydration, steam or dilution; temperature can be essential.',[
 R('Potable water at the stated temperature','liquid','close','*','Keep the original temperature when yeast, gelatin, chocolate or cooking method depends on it.',{tags:['similar','pantry'],same:['brownie','cookie','cake','pancake','bread','drink','savory','sauce','cold-sauce','dessert','other']}),
 R('Milk (compatible recipe only)','liquid','adapt','pancake cake drink bread dessert','Adds dairy solids and flavor; affects browning and texture.',{tags:['flavor']}),
 R('Suitable stock','liquid','adapt','savory sauce soup','Adds flavor and salt; unsuitable for recipes requiring plain water or specific temperature/chemistry.',{tags:['flavor','label'],label:true})
]),
F('ice','Ice',/^ice$/i,'Chills or thickens a blended drink.',[
 R('Ice made from potable water','solid','close','drink frozen other','Use the same ice shape/weight if blending.',{tags:['similar','pantry'],same:['drink','frozen','other']}),
 R('Frozen fruit pieces','solid','adapt','drink frozen','Adds fruit solids and sweetness; changes dilution and texture.',{tags:['texture','flavor']}),
 R('Cold water','liquid','adapt','drink','Chills less effectively and changes dilution; will not make the same frozen texture.',{tags:['pantry']})
]),
F('bread','Bread and buns',/^(?:(?:soft|white|soft white|thick|pide|brioche) )?(?:bread|buns?)$|^(?:bagels?|ciabatta|croissants?|flatbread|pita|somun|brioche|brioche buns)$/i,'Starch structure, chew and vehicle for fillings.',[
 R('Bread of similar shape and texture','solid','close','savory breakfast dessert bread other','Choose a loaf, roll or flatbread matching the recipe’s serving/soaking style.',{tags:['similar','pantry']}),
 R('Pita or flatbread','solid','adapt','savory breakfast bread other','Useful for fillings; does not absorb custard like soft sliced bread.',{tags:['texture']}),
 R('Brioche','solid','adapt','breakfast dessert savory','Richer and softer; adds sweetness and butter flavor.',{tags:['flavor']}),
 R('Gluten-free bread of similar style','solid','adapt','savory breakfast dessert bread other','Texture differs. Choose appropriately labeled bread; check the complete recipe if gluten avoidance is required.',{tags:['gluten','label'],label:true})
]),
F('wrap','Tortillas and wrappers',/^(?:(?:small|corn|flour) )?tortillas?$|^rice paper$/i,'Flexible wrapper; hydration and filling support.',[
 R('Flour tortilla','solid','adapt','savory breakfast other','Soft flexible wrap; contains wheat unless labeled otherwise.',{tags:['pantry','texture']}),
 R('Corn tortilla','solid','adapt','savory breakfast other','Smaller or more brittle; warm according to package.',{tags:['texture']}),
 R('Pita or flatbread','solid','adapt','savory breakfast other','Changes the assembly style and texture.',{tags:['texture']}),
 R('Rice paper wrapper','dry','rework','savory other','Requires a different hydrating and wrapping process, not a direct tortilla swap.',{tags:['gluten','label'],label:true})
]),
F('pastry','Pastry and dough sheets',/^(?:filo pastry|puff pastry|kadayıf pastry|phyllo pastry|plain sponge cake|ready-made gnocchi)$/i,'Recipe-specific dough or pastry structure.',[
 R('Same style of ready-made pastry','solid','close','dessert cake savory bread crust other','Match filo, puff, kadayıf or other specified type. Each behaves very differently; follow package directions.',{tags:['similar','label'],label:true}),
 R('Separate recipe for an alternative pastry','solid','rework','dessert savory crust other','Use a recipe formulated for another pastry type instead of assuming equal weights or cooking times.',{tags:['texture']})
]),
F('crumbs','Breadcrumbs and crisp coating',/^(?:breadcrumbs|panko|plain crackers|cornflakes|pretzels)$/i,'Crunch and binding or coating absorption.',[
 R('Plain dry breadcrumbs','dry','close','savory crust other','Choose a similar crumb grind; suitable where the recipe calls for ordinary breadcrumbs.',{tags:['similar','pantry']}),
 R('Panko','dry','adapt','savory crust other','Coarser and airier crumb changes coating texture.',{tags:['texture']}),
 R('Crushed plain crackers','dry','adapt','savory crust other','Salt and fat content vary; creates a different crumb.',{tags:['texture','pantry']}),
 R('Crushed cornflakes','dry','adapt','savory other','Crunchy coating but different sweetness and texture; check product label.',{tags:['texture','label'],label:true})
]),
F('rice','Rice',/^(?:(?:cold|ready-cooked|cold ready-cooked|short-grain|long-grain|basmati) )?rice$|^basmati$/i,'Starch, hydration and meal base.',[
 R('Rice of the same variety and preparation state','dry','close','savory rice dessert other','Match dry versus already cooked and the grain type. Cooked rice and dry rice are not interchangeable weights.',{tags:['similar','pantry']}),
 R('Basmati rice','dry','adapt','savory rice other','Long-grain texture; cooking liquid and time depend on the recipe.',{tags:['texture']}),
 R('Short-grain rice','dry','adapt','savory rice dessert other','More sticky texture, useful in certain puddings and bowls; not equivalent dry-rice hydration.',{tags:['texture']}),
 R('Cooked quinoa','solid','adapt','savory rice other','Different flavor and texture; use a cooked-grain meal recipe, not an equal dry quantity.',{tags:['plant']})
]),
F('pasta','Pasta, couscous and noodles',/^(?:(?:dry|quick-cooking|dry quick-cooking|ramen) )?(?:pasta|noodles|couscous)$|^(?:penne|orzo|fettuccine|lasagna sheets)$/i,'Starch form, shape and cooking time.',[
 R('Same pasta type','dry','close','savory sauce other','Match dry/fresh and shape; follow package and recipe cooking times.',{tags:['similar','pantry']}),
 R('Penne or other short pasta','dry','adapt','savory sauce other','Useful with chunky sauces; may not replace sheets or long noodles appropriately.',{tags:['texture']}),
 R('Long pasta or noodles','dry','adapt','savory sauce other','Different shape and cooking method; follow package.',{tags:['texture']}),
 R('Gluten-free pasta of similar shape','dry','adapt','savory sauce other','Cooking and starch behavior differ; verify product label.',{tags:['gluten','label'],label:true}),
 R('Couscous','dry','adapt','savory other','Different grain-style preparation; use a tested couscous method.',{tags:['texture']})
]),
F('meat','Beef cuts and mince',/^(?:(?:lean|minced|diced|sliced|thinly sliced|thin|raw) )*(?:beef)(?: mince| strips| steak| chuck| fillet)?$|^lean beef mince$/i,'Savory protein ingredient and meat-specific texture.',[
 R('Same beef cut or mince style','fresh','close','savory sauce other','Match mince versus cut, thickness and fat level. Follow a safe cooking method for the chosen cut.',{tags:['similar']}),
 R('Turkey mince','fresh','adapt','savory sauce other','Only suitable where a minced meat is appropriate; flavor, moisture and cooking requirements differ.',{tags:['texture']}),
 R('Chicken thigh or breast (compatible recipe)','fresh','rework','savory other','Use a poultry-specific cooking method; different cuts and doneness requirements.',{tags:['flavor']}),
 R('Firm tofu or cooked lentils (recipe designed for it)','solid','rework','savory sauce other','A plant-based version with a different structure and cooking method, not a direct meat weight conversion.',{tags:['plant']})
]),
F('poultry','Chicken and turkey',/^(?:(?:raw|diced|raw diced|cooked|minced|halal) )*(?:chicken|turkey)(?: breast| thigh| slices| sausage| bacon)?$/i,'Meat texture, moisture and cooking method.',[
 R('Same poultry cut and preparation state','fresh','close','savory sauce other','Match breast versus thigh, raw versus cooked and thickness. Use appropriate safe cooking guidance.',{tags:['similar']}),
 R('Chicken thigh','fresh','adapt','savory sauce other','Different fat and texture from breast; adapt cooking method.',{tags:['texture']}),
 R('Turkey breast','fresh','adapt','savory sauce other','Similar culinary role in some dishes but different size and cooking needs.',{tags:['flavor']}),
 R('Firm tofu (separate recipe)','solid','rework','savory sauce other','Use a tofu-specific recipe and cooking method instead of relying on meat cooking instructions.',{tags:['plant']})
]),
F('processedmeat','Processed meats',/^(?:halal )?(?:(?:beef|turkey) )?(?:pepperoni|sucuk|sausage|bacon|slices)$/i,'Seasoned meat topping or filling; product-specific ingredients.',[
 R('Comparable halal-certified product','solid','close','savory bread breakfast other','Check certification, ingredients and whether the product is ready-to-eat or requires cooking.',{tags:['similar','label'],label:true}),
 R('Cooked seasoned poultry (compatible filling)','solid','adapt','savory bread breakfast other','Different salt, fat and texture; follow the preparation method for that ingredient.',{tags:['flavor']}),
 R('Plant-based deli or sausage-style product','solid','adapt','savory bread breakfast other','Verify ingredients, certification and cooking instructions; flavor/melt differs.',{tags:['plant','label'],label:true})
]),
F('fish','Fish and seafood',/^(?:(?:canned drained|drained|smoked or cooked|smoked|cooked|peeled|raw) )?(?:salmon|tuna|white fish|cod|cod fillet|shrimp|sardines|mackerel)$/i,'Fish-specific flavor, texture, fat and preparation.',[
 R('Same species and preparation style','fresh','close','savory sauce cold-sauce other','Match fresh/canned/smoked and raw/cooked state; use safe cooking instructions for that seafood.',{tags:['similar']}),
 R('Comparable cooked fish fillet','solid','adapt','savory sauce other','Different fat and flakiness; adapt cooking to species and thickness.',{tags:['texture']}),
 R('Canned drained fish of similar style','solid','adapt','savory cold-sauce other','Useful in cold fillings or bowls; not an automatic swap for a raw fillet.',{tags:['pantry']}),
 R('Cooked legumes or tofu bowl (separate recipe)','solid','rework','savory cold-sauce other','Different flavor and texture; use a formulation built around legumes or tofu.',{tags:['plant']})
]),
F('beans','Legumes',/^(?:(?:canned drained|drained|dried|frozen shelled|frozen) )?(?:white beans|kidney beans|beans|chickpeas|edamame|peas|lentils)$/i,'Starchy or protein-rich legume texture; prepared state matters.',[
 R('Cooked beans of comparable style','solid','adapt','savory sauce cold-sauce soup salad other','Match canned/drained versus dried and cook according to package. Dried beans are not equal-weight replacements for cooked beans.',{tags:['plant','pantry']}),
 R('Cooked chickpeas','solid','adapt','savory sauce cold-sauce soup salad','Firm texture and nutty taste; not ideal when a specific bean purée is needed.',{tags:['plant','texture']}),
 R('Cooked lentils','solid','adapt','savory sauce soup salad','Smaller legumes and different texture; use recipe-specific timing.',{tags:['plant']})
]),
F('vegetables','Vegetables',/^(?:(?:frozen mixed|frozen|drained|diced|chopped|fresh|green|bell) )?(?:cucumber|broccoli|broccoli florets|carrot|carrots|peppers|spinach|mushrooms|lettuce|romaine|celery|bok choy|corn|green beans|vegetables|mixed vegetables|avocado)$/i,'Vegetable-specific flavor, moisture and texture.',[
 R('Same vegetable in a comparable cut','fresh','close','savory salad cold-sauce sauce other','Match fresh/frozen and cut; adjust cooking if the preparation differs.',{tags:['similar','plant']}),
 R('Frozen version of the same vegetable','solid','adapt','savory sauce soup other','May release more water and soften differently. Follow package cooking guidance.',{tags:['plant','pantry']}),
 R('A similar vegetable suited to the recipe','fresh','adapt','savory salad cold-sauce sauce','Select a compatible vegetable role: crunchy raw, leafy or cookable. Do not swap without checking moisture and cooking time.',{tags:['plant','texture']})
]),
F('potato','Potatoes',/^potatoes?$/i,'Starch, moisture and cooked texture.',[
 R('Potatoes of comparable cooking type','fresh','close','savory soup sauce other','Match waxy versus floury use; cooking time varies by cut.',{tags:['similar','plant','pantry']}),
 R('Sweet potato','fresh','adapt','savory soup sauce other','Sweeter flavor and different moisture/texture; use a compatible method.',{tags:['plant','flavor']}),
 R('Recipe designed for another root vegetable','fresh','rework','savory soup sauce','Different starch and cooking behavior; use a tested formulation.',{tags:['plant']})
]),
F('fruit','Fruit',/^(?:(?:ripe|frozen|already frozen|pitted|fresh) )?(?:banana|bananas|apple|apples|strawberries|raspberries|blueberries|berries|peach|peaches|pear|pears|cherries|mango|pineapple|orange|dates|raisins)$/i,'Fruit-specific flavor, moisture, sugar and structure.',[
 R('Same fruit in fresh form','fresh','adapt','drink dessert cake brownie cookie pancake frozen salad other','Match ripeness and preparation. Fresh fruit differs from frozen or dried fruit in water and texture.',{tags:['similar','plant']}),
 R('Frozen version of the same fruit','solid','adapt','drink dessert frozen cake pancake other','Changes texture and dilution; follow recipe instructions about thawing and draining.',{tags:['texture','plant']}),
 R('A fruit of similar texture (recipe compatible)','fresh','adapt','drink dessert cake pancake salad other','Soft fruits and firm fruits behave differently. Choose a similar fruit for the application and review moisture.',{tags:['flavor','plant']}),
 R('Fruit purée','paste','rework','cake pancake drink dessert','Adds different water and solids. Use a recipe specifically suited to purée; dried fruit cannot be directly converted.',{tags:['texture','plant']})
]),
F('jam','Jam and fruit preserves',/^strawberry jam$|^(?:fruit )?jam$/i,'Concentrated fruit, sweetness and spreadability.',[
 R('Jam of another fruit','paste','adapt','dessert cake pancake cookie bread frosting other','Choose a similar consistency; sweetness and flavor differ.',{tags:['flavor','texture']}),
 R('Fruit compote','paste','adapt','dessert pancake cake drink other','Looser and more perishable than jam; use as an immediate topping, not a shelf-life equivalent.',{tags:['texture']}),
 R('Fresh fruit topping','fresh','adapt','dessert pancake cake other','Different water content and texture; not a jam-set filling replacement.',{tags:['flavor']})
]),
F('coconut','Coconut solids',/^(?:desiccated coconut|coconut flakes|ground coconut)$/i,'Dry texture, coconut fat and absorbency.',[
 R('Unsweetened shredded coconut','dry','close','cake cookie dessert brownie other','Match grind and sweetness; finer flakes change texture.',{tags:['similar','label'],label:true}),
 R('Coconut flakes','dry','adapt','cake cookie dessert brownie','Larger texture; may need chopping.',{tags:['texture']}),
 R('Ground nuts (compatible recipe)','dry','rework','cake cookie dessert','Different fat and absorption; check allergens and use a tested formulation.',{tags:['texture']})
]),
F('coffee','Coffee flavors',/^(?:cooled coffee|decaf instant coffee|hot coffee|coffee)(?: \(decaf\))?$/i,'Coffee flavor in beverages and desserts.',[
 R('Decaf brewed coffee','liquid','adapt','drink dessert cake brownie sauce other','Match brewed strength and temperature for the recipe.',{tags:['similar','flavor']}),
 R('Decaf instant coffee','powder','adapt','drink dessert cake brownie sauce other','Dissolve where appropriate; follow label preparation and the recipe’s liquid balance.',{tags:['label','flavor'],label:true}),
 R('Coffee-flavored recipe ingredient','liquid','rework','dessert drink frosting','Concentration varies; choose a food-grade product and follow label directions.',{tags:['label'],label:true})
]),
F('snacks','Cereal, granola and crisp snacks',/^(?:granola|cereal|rice cakes|popcorn kernels)$/i,'Crunch, dry grains and preparation-specific texture.',[
 R('Same cereal or crisp ingredient','dry','close','dessert breakfast drink other','Match preparation and sweetness; compare labels.',{tags:['similar','label'],label:true}),
 R('Plain crisp cereal','dry','adapt','dessert breakfast other','Different texture and flavor; works only in suitable mix-ins or toppings.',{tags:['texture']}),
 R('Rolled oats','dry','rework','breakfast dessert other','Oats are not a crisp cereal; use a recipe built for oats.',{tags:['pantry','texture']})
]),
F('garnish','Decorations and dessert extras',/^(?:rainbow sprinkles|halal red food colouring|halal or gelatin-free marshmallows|baked brownies|vanilla ice cream)$/i,'Visual, topping or recipe-specific texture.',[
 R('Equivalent decoration or topping','solid','adapt','dessert cake brownie cookie frozen frosting other','Match intended use, color or texture; check certification, ingredients and allergens.',{tags:['similar','label'],label:true}),
 R('Omit a purely optional garnish','none','adapt','dessert cake brownie cookie frozen frosting other','Only omit if the original recipe explicitly marks the item optional and it is not structurally essential.',{tags:['label']})
])
];
// Specific ingredient families override broad matches.
families.unshift(
F('pickles','Pickled cucumbers',/^(?:pickles|pickled cucumbers|gherkins)$/i,'Acidity, salt and crunch.',[
 R('Dill gherkins','solid','close','*','Choose similar cut and acidity for a sandwich, salad or topping.',{tags:['similar','pantry']}),
 R('Fresh cucumber with dressing','fresh','adapt','savory salad cold-sauce other','Adds crunch but not the same acidity or salt. Adjust dressing to taste; not a preservation substitution.',{tags:['texture']}),
 R('Pickled red onion','solid','adapt','savory salad cold-sauce other','Similar tang with onion flavor and different crunch.',{tags:['flavor']})
]),
F('cake-mix','Packaged cake mix',/^(?:dmbio )?cake mix$/i,'A formulated mixture of flour, sweetener and leavening.',[
 R('Comparable packaged cake mix','powder','adapt','*','Compare flavor, ingredient list and preparation directions. Different mixes need different amounts of liquid and eggs.',{tags:['similar','label'],label:true}),
 R('Scratch cake or brownie recipe','powder','rework','brownie cake cookie dessert','Use a complete recipe made from separate ingredients; plain cocoa or flour cannot replace the entire mix.',{tags:['pantry']})
]),
F('sesame','Sesame seeds',/^sesame seeds?$/i,'Crunch and nutty flavor.',[
 R('Poppy seeds','dry','adapt','savory bread cake salad other','Provides a different crunch and flavor. Not a replacement for sesame paste.',{tags:['texture']}),
 R('Sunflower kernels','dry','adapt','savory salad bread other','Larger seeds; chop if needed. Check allergy and cross-contact information.',{tags:['texture','plant']})
]),
F('pesto','Pesto',/^pesto$/i,'Herb, oil and nut or seed emulsion.',[
 R('Basil pesto of comparable consistency','paste','close','*','Compare cheese, nut, oil and salt ingredients; verify labels.',{tags:['similar','label'],label:true}),
 R('Herb and olive oil sauce','paste','adapt','savory sauce cold-sauce bread other','Different texture and richness; use a prepared herb sauce recipe.',{tags:['plant','flavor']}),
 R('Red pesto','paste','adapt','savory sauce bread other','Sun-dried tomato flavor and different acidity.',{tags:['flavor']})
]),
F('olive','Olives',/^olives?$/i,'Salty, brined fruit flavor.',[
 R('Green or black olives, pitted','solid','adapt','*','Flavor, firmness and salt differ. Match pitted versus whole.',{tags:['similar']}),
 R('Capers','solid','adapt','savory salad sauce other','More concentrated briny seasoning; use to taste, not an equal mass.',{tags:['flavor']})
]),
F('hummus','Hummus',/^hummus$/i,'Legume-based creamy spread.',[
 R('White bean dip','paste','adapt','*','Mild creamy spread; adjust seasoning and thickness with a tested dip recipe.',{tags:['plant','texture']}),
 R('Baba ganoush','paste','adapt','savory cold-sauce salad other','Eggplant-based spread, usually smokier and different in body; check label.',{tags:['flavor','label'],label:true})
]),
F('buttermilk','Buttermilk',/^buttermilk$/i,'Acidity, moisture and dairy solids.',[
 R('Plain cultured buttermilk of similar type','liquid','close','*','Compare plain versus cultured and fat level; acidity affects leavening.',{tags:['similar','label'],label:true}),
 R('Plain yogurt thinned to buttermilk consistency','liquid','adapt','cake pancake brownie bread cookie other','Thickness and acidity vary. Choose a batter recipe suited to cultured dairy.',{tags:['texture']}),
 R('Cultured kefir','liquid','adapt','cake pancake bread other','Acidity and thickness differ; review leavening.',{tags:['flavor']})
]),
F('toffee-aroma','Toffee aroma',/^toffee aroma$/i,'Concentrated flavor, not structure.',[
 R('Food-grade caramel flavoring','liquid','adapt','*','Concentration differs. Use the product directions, especially if adding before heating.',{tags:['flavor','label'],label:true}),
 R('Food-grade powdered caramel flavoring','powder','adapt','*','Choose a flavoring labeled for the intended use; use its directions.',{tags:['flavor','label'],label:true})
]),
F('fruit-juice','Fruit juice',/^(?:cherry|apple|pineapple|cranberry|grape) juice$/i,'Fruit aroma, acidity and water.',[
 R('Comparable unsweetened fruit juice','liquid','adapt','*','Different acidity and flavor; check liquid balance and suitability in baking.',{tags:['flavor','label'],label:true}),
 R('Food-grade fruit flavoring','liquid','rework','cake dessert drink other','Concentrated flavor does not supply the juice volume. Use a tested formulation.',{tags:['flavor','label'],label:true})
]),
F('tofu','Tofu',/^(?:firm|extra-firm|silken|soft)?\s*tofu$/i,'Moisture, curd texture and protein set.',[
 R('Extra-firm tofu','solid','adapt','savory sauce salad other','Firmer texture. Drain as the recipe specifies; silken tofu is different.',{tags:['plant','texture']}),
 R('Tempeh','solid','adapt','savory salad other','Firmer fermented soybean ingredient; use a tempeh-specific method.',{tags:['plant','flavor']})
]),
F('potatoes-specific','Potatoes',/^potato(?:es)?$/i,'Starch, moisture and cooked texture.',[
 R('Comparable waxy or floury potato variety','fresh','close','*','Match the intended mash, roast, fry or salad use; cook appropriately.',{tags:['similar','pantry']}),
 R('Sweet potato','fresh','adapt','savory soup sauce other','Sweeter and different in starch and moisture. Choose an appropriate preparation.',{tags:['plant','flavor']})
]),
F('berries-specific','Berries',/^(?:(?:fresh|frozen) )?(?:berries|strawberries|raspberries|blueberries)$/i,'Juiciness, fruit flavor and color.',[
 R('Raspberries','fresh','adapt','*','Tart, soft berries; be mindful of seeds and release of juice.',{tags:['flavor','plant']}),
 R('Blueberries','fresh','adapt','*','More intact fruit in many bakes; moisture varies.',{tags:['texture','plant']}),
 R('Strawberries','fresh','adapt','*','Cut to recipe-appropriate size; may release more juice.',{tags:['flavor','plant']}),
 R('Frozen mixed berries','solid','adapt','*','A different moisture balance. Follow recipe instructions about thawing or draining.',{tags:['texture','plant']})
]),
F('banana-specific','Bananas',/^(?:ripe |frozen |already frozen )?bananas?$/i,'Moisture, sweetness, starch and fruit body.',[
 R('Ripe mashed banana','paste','close','*','Match ripeness and preparation. Where pieces are required, use pieces instead of mash.',{tags:['similar']}),
 R('Unsweetened applesauce','paste','rework','cake brownie pancake drink dessert bread other','Different moisture, starch and flavor; use a recipe developed for applesauce.',{tags:['texture','plant']}),
 R('Mango purée','paste','adapt','drink frozen dessert other','Different flavor and water content; suitable for some blended desserts.',{tags:['texture','flavor']})
]),
F('apple-specific','Apples and pears',/^(?:fresh |ripe )?(?:apples?|pears?)$/i,'Firm fruit pieces and fruit moisture.',[
 R('Pear','fresh','adapt','*','Softer and juicier when ripe; match the intended firmness.',{tags:['flavor']}),
 R('Apple','fresh','adapt','*','Choose a variety suited to baking or eating raw; adjust for juiciness.',{tags:['texture']}),
 R('Cooked fruit compote','paste','rework','cake pancake dessert drink other','More moisture and softer texture; not a direct swap for diced fruit.',{tags:['texture']})
]),
F('cucumber-specific','Cucumber',/^(?:fresh|chopped|diced)?\s*cucumber$/i,'Cool, watery crunch.',[
 R('Celery','fresh','adapt','salad savory cold-sauce bread other','Crunchier and more aromatic, less watery.',{tags:['texture']}),
 R('Radish','fresh','adapt','salad savory cold-sauce bread other','Peppery flavor and firmer texture.',{tags:['flavor']})
]),
F('carrot-specific','Carrots',/^(?:fresh |chopped |diced |grated )?carrots?$/i,'Sweet, firm root vegetable.',[
 R('Parsnip','fresh','adapt','savory soup sauce cake other','Earthier and often sweeter; review moisture and method.',{tags:['flavor']}),
 R('Grated courgette','fresh','rework','cake bread savory other','Contains more water; use a tested recipe, particularly for cake.',{tags:['texture']}),
 R('Bell pepper','fresh','adapt','savory salad cold-sauce other','Different flavor but suitable as some raw or cooked vegetable pieces.',{tags:['texture']})
]),
F('spinach-specific','Spinach',/^(?:fresh |frozen )?spinach$/i,'Leafy vegetable texture and moisture.',[
 R('Swiss chard leaves','fresh','adapt','savory soup sauce bread other','Remove tough stems; cooking and flavor differ.',{tags:['plant','flavor']}),
 R('Frozen chopped spinach','solid','adapt','savory sauce bread cake other','Thaw or cook as directed and review excess water.',{tags:['texture']}),
 R('Kale leaves','fresh','adapt','savory soup sauce salad other','Firmer and stronger; prepare according to the recipe.',{tags:['texture']})
])
);
// Extend only roles where the original catalogue uses them, without promising direct conversions.
function extend(id,names,contexts){let f=families.find(f=>f.id===id);for(let r of f.rules)if(names.test(r.name))r.uses=[...new Set([...r.uses,...contexts.split(' ')])]}
extend('yogurt',/Greek yogurt|Plain skyr|Plain yogurt|Sour cream|plant yogurt/,'brownie cookie frozen bread');
extend('softcheese',/cream cheese|Ricotta|Mascarpone|cottage cheese/i,'brownie cookie bread');
extend('biscuits',/Digestive|Plain tea|Chocolate sandwich|Graham/,'brownie cookie cold-sauce');
extend('oats',/Rolled oats|Quick oats|gluten-free oats/,'brownie savory');
extend('flour',/Plain all-purpose|Oat flour|Gluten-free baking/,'dessert cheesecake');
extend('starch',/Cornstarch|Potato starch|Tapioca starch/,'cake brownie cookie bread');
extend('yolks',/comparable size/,'brownie bread meringue');
extend('lemonjuice',/Lime juice/,'cake brownie meringue');
extend('zest',/Zest from|zest powder/,'brownie');
extend('hardcheese',/Cheese of the same style|Mozzarella|Cheddar|Feta/,'cake dessert');
extend('crumbs',/breadcrumbs|Panko|Crushed plain crackers|Crushed cornflakes/i,'cookie dessert');
extend('nuts',/./,'cold-sauce');
extend('coconut',/Unsweetened shredded|Coconut flakes/,'cold-sauce');
extend('nutspread',/./,'savory');
extend('tomato',/./,'bread pizza');
extend('wrap',/./,'bread cold-sauce dessert');
extend('liquid-sweetener',/Honey|Maple syrup/,'frozen savory');
extend('fruit',/Same fruit|Frozen version/,'bread savory cold-sauce meringue');
extend('snacks',/Same cereal|Plain crisp/,'cake savory');
extend('garnish',/Equivalent decoration/,'cold-sauce');
extend('leavener',/Fresh baking powder/,'savory');
extend('yeast',/Yeast of the same type/,'savory');
extend('chips',/./,'bread');
extend('fish',/same|salmon/i,'bread');
extend('meat',/Same beef/,'bread');
extend('whites',/Liquid egg whites/,'cold-sauce');

families.find(f=>f.id==='liquid-sweetener').rules.push(R('Recipe formulated for a different syrup','liquid','rework','brownie cookie cake','Syrups change moisture, spread and browning. Use a tested formulation for the chosen syrup.',{tags:['texture']}));
families.find(f=>f.id==='oils').rules.push(R('Comparable cooking oil for the same method','liquid','adapt','dessert cookie frozen','Match the original oil’s melting behavior and suitability for heating. Coconut oil hardens differently from liquid oils; use an appropriate tested recipe.',{tags:['similar','label'],label:true}));
families.find(f=>f.id==='spread').rules.push(R('Prepared caramel topping of comparable style','liquid','adapt','caramel','Only for a finished sauce used as a topping; never substitute prepared sauce for sugar being cooked into caramel.',{tags:['similar','label'],label:true}));
families.find(f=>f.id==='yogurt').rules.push(R('Plain cultured dairy of comparable thickness','paste','rework','caramel','Use a tested sauce formula; cultured dairy may curdle on heating and is not a direct caramel chemistry substitution.',{tags:['texture']}));
families.find(f=>f.id==='starch').rules.push(R('Recipe designed around the specified starch','powder','rework','meringue','Starch may stabilize a particular foam. Use a tested meringue formula rather than converting starches.',{tags:['texture']}));
// Family matches are ordered; specialized roles come before broad matches.
function clean(s){return String(s||'').trim().toLowerCase().normalize('NFKC').replace(/[’‘]/g,"'").replace(/\s*\([^)]*\)\s*$/g,'').replace(/\s+for (?:caramel|custard|topping|sauce|curd|meringue|syrup|drizzle|frosting|batter|filling)\s*$/,'').replace(/\s+/g,' ').trim()}
function familyFor(s){let k=clean(s);return families.find(f=>f.aliases.test(k))||null}
function classify(recipe,ingredient){
 let label=String(ingredient||'').toLowerCase(),n=String(recipe?.name||'').toLowerCase(),c=String(recipe?.category||'').toLowerCase(),mix=n+' '+c;
 if(/\b(?:meringue)\b/.test(label))return 'meringue';
 if(/\b(?:caramel|syrup)\b/.test(label)&&/sugar|butter|salt/.test(label))return 'caramel';
 if(/\b(?:crust|cookie base)\b/.test(label))return 'crust';
 if(/\b(?:frosting|icing|ganache|drizzle)\b/.test(label))return 'frosting';
 if(/\b(?:custard|curd)\b/.test(label))return 'custard';
 if(/\b(?:pastry|dough)\b/.test(label))return 'bread';
 if(/meringue|pavlova/.test(n)&&/egg white|sugar|starch|lemon juice|vinegar/.test(label))return 'meringue';
 if(/^(?:traditional |salted |protein |homemade )*(?:caramel sauce|caramel syrup|toffee sauce|salted caramel sauce)\b/.test(n)&&!/brownie|cookie|cake|cheesecake/.test(n))return 'caramel';
 if(/smoothie|shake|drink/.test(n))return 'drink';
 if(/tortilla bites/.test(n))return 'dessert';
 if(/cheesecake/.test(mix))return 'cheesecake';
 if(/brownie|brookie|blondie/.test(mix))return 'brownie';
 if(/cookie|biscuit bar/.test(mix))return 'cookie';
 if(/pancake|waffle|cr[eê]pe/.test(n))return 'pancake';
 if(/ice cream|sorbet|frozen dessert/.test(n))return 'frozen';
 if(/custard|flan|cr[eê]me br[uû]l[eé]e/.test(n))return 'custard';
 if(/smoothie|shake|drink|coffee/.test(mix))return 'drink';
 if(/pizza/.test(n))return 'pizza';
 if(/banana bread/.test(n))return 'cake';
 if(/bread|doughnut|brioche|focaccia|bun|roll/.test(n)&&!/bread pudding|sandwich|toast|wrap/.test(n))return 'bread';
 if(/frosting|icing/.test(n))return 'frosting';
 if(/sauce|dressing|dip|spread|ranch|tzatziki/.test(mix))return /tomato|gravy|hot sauce|cooked|béchamel|bechamel/.test(n)?'sauce':'cold-sauce';
 if(/cake|muffin|sponge|cupcake/.test(mix))return 'cake';
 if(/salad/.test(n))return 'salad';
 if(/soup/.test(n))return 'soup';
 if(/dessert|mousse|pudding|tiramisu|trifle|panna cotta/.test(mix))return 'dessert';
 if(/sandwich|breakfast|lunch|dinner|meal|rice|pasta|salad|soup/.test(mix))return 'savory';
 return 'other'
}
const contexts={brownie:'Brownies and blondies',cookie:'Cookies and bars',cake:'Cakes and muffins',cheesecake:'Cheesecake',pancake:'Pancakes and waffles',bread:'Bread and dough',pizza:'Pizza',crust:'Crust / crumb base',frosting:'Frosting, ganache or drizzle',meringue:'Meringue / whipped foam',caramel:'Caramel / cooked sugar',custard:'Custard or curd',drink:'Drinks and smoothies',frozen:'Frozen desserts',dessert:'Other desserts',sauce:'Cooked sauce', 'cold-sauce':'Cold sauce / dip',salad:'Salad',soup:'Soup',savory:'Savory meals',breakfast:'Breakfast',rice:'Rice dishes',other:'General cooking'};
const contextAdvice={
 brownie:'Brownies rely on fat, sugar, dry solids and egg structure for fudginess, crust and set. Review batter consistency and baking instructions.',
 cookie:'Cookie spread and chew depend on fat state, sugar crystal type, dough chilling and flour structure.',
 cake:'Cake aeration, emulsion, flour structure and leavening affect rise and crumb.',
 cheesecake:'A set cheesecake depends on water, fat, protein and setting agents; select a formulation for any changed base.',
 pancake:'Batter flow and leavening affect thickness, texture and cooking.',
 bread:'Yeast fermentation, gluten and hydration depend on the dough formula. Use compatible ingredients.',
 crust:'A crumb base or pastry relies on fat binding, moisture and chilling.',
 frosting:'Consistency, sugar crystal size, fat emulsion and temperature affect spreading or whipping.',
 meringue:'Foam and sugar chemistry are structural. Use a tested meringue recipe; do not directly replace ingredients that support foam.',
 caramel:'Caramel depends on sugar chemistry and heating. Do not directly interchange sweeteners, or alter the cooking process without a tested formulation.',
 custard:'Setting relies on protein, starch and/or controlled heating. Use a tested custard formulation when replacing structural ingredients.',
 drink:'Match flavor, sweetness, dissolving behavior and liquid consistency.',
 frozen:'Water, sugar and fat influence freezing and ice-crystal texture.',
 sauce:'A cooked sauce may depend on emulsification, heating, acidity and thickening.',
 'cold-sauce':'A cold sauce needs the right emulsion, thickness and flavor; dry ingredients may require hydration.',
 dessert:'Check texture, moisture, setting and flavor for this specific dessert.',
 savory:'Match the ingredient’s role, cooking method, flavor and texture. Raw and cooked ingredients are not interchangeable.',
 other:'Review the ingredient’s exact role and the recipe method before changing it.'
};
contextAdvice.pancake='Batter flow and leavening affect thickness, texture and cooking.';
const formLabels={powder:'Powder',granules:'Granulated',dry:'Dry / flakes',liquid:'Liquid',paste:'Paste / purée',solid:'Solid / pieces',fresh:'Fresh',none:'Omit / optional only'};
const goalLabels={similar:'Closest culinary result',sweetness:'Sweetness alternative (check product label)',texture:'Change texture',flavor:'Different flavor',plant:'Plant-based candidate',dairy:'No dairy ingredients expected',egg:'No egg ingredients expected',gluten:'Gluten-free candidate (check label)',pantry:'Everyday ingredient'};
function fits(r,c){if(r.avoid.includes(c))return false;let broad=c==='cheesecake'||c==='frosting'||c==='custard'||c==='crust'?['dessert']:c==='salad'||c==='soup'||c==='rice'||c==='pizza'||c==='breakfast'?['savory']:c==='cold-sauce'?['sauce']:[];return r.uses.includes('*')||r.uses.includes(c)||broad.some(x=>r.uses.includes(x))}
function sameAllowed(f,r,orig,context){if(!r.same.includes(context))return false;let old=clean(orig);
 if(f.id==='sugar')return /^(?:white |granulated |caster |superfine )?sugar$/.test(old)&&/caster|granulated/.test(r.name.toLowerCase());
 if(f.id==='oils')return /^(?:sunflower|vegetable|neutral|canola|rapeseed)?\s*oil$/.test(old);
 if(f.id==='butter')return /^unsalted butter$|^butter$/.test(old)&&/unsalted/.test(r.name.toLowerCase());
 if(f.id==='milk')return /^(?:whole |semi-skimmed |skimmed |full-fat |low-fat )?milk$/.test(old);
 if(f.id==='darkchoc')return false;
 if(f.id==='yogurt')return false;
 if(f.id==='salt')return /^salt$|^table salt$|^sea salt$|^fine salt$/.test(old);
 return true
}
function rank({ingredient,recipe,context,form='any',goal='similar',pantry=[],pantryOnly=false}={}){
 let f=familyFor(ingredient),c=context&&context!=='auto'?context:classify(recipe,ingredient);
 if(!f)return {family:null,context:c,results:[],allCount:0,total:0,advice:contextAdvice[c]||contextAdvice.other};
 let available=new Set(pantry.map(clean));let results=f.rules.map((r,index)=>({...r,index})).filter(r=>fits(r,c));
 let allCount=results.filter(r=>clean(r.name)!==clean(ingredient)).length;
 results=results.filter(r=>form==='any'||(form==='dry-any'?dry.includes(r.form):r.form===form));
 if(goal&&goal!=='similar'&&goal!=='pantry')results=results.filter(r=>r.tags.includes(goal));
 if(pantryOnly)results=results.filter(r=>available.has(clean(r.name)));
 results=results.filter(r=>clean(r.name)!==clean(ingredient)).filter(r=>!(r.form==='none'&&!/optional/i.test(ingredient))).map(r=>{
 let match=available.has(clean(r.name)),same=sameAllowed(f,r,ingredient,c);
 let exact=clean(r.name)===clean(ingredient);
 let score=({close:30,adapt:20,rework:10}[r.fit]||0)+(r.tags.includes(goal)?8:0)+(match?7:0)-(exact?40:0);
 let fit=r.fit;if(f.id==='sugar'&&r.fit==='close'&&!same)fit='adapt';
 return {...r,fit,score,pantry:match,same,exact}
 }).sort((a,b)=>b.score-a.score||a.index-b.index);
 return {family:f,context:c,results,allCount,total:f.rules.length,advice:contextAdvice[c]||contextAdvice.other};
}
return {families,clean,familyFor,classify,rank,contexts,formLabels,goalLabels,contextAdvice};
});

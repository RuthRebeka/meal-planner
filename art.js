/* =====================================================================
   ILLUSTRATION REGISTRY: the one place to add or swap artwork.

   To add a picture:
   1. Put a transparent PNG (square, about 512x512, art centred) in images/art/
   2. Set that entry's `file` below, e.g.  onion: {file:"onion.png", ...}
   Nothing else needs to change. Entries with file:null show a tidy
   placeholder until their art exists.

   `aliases` lists other names that should use the same picture. Names are
   normalised first (lower case, plurals and words such as "diced",
   "chopped", "yellow", "fresh" are removed), so "diced yellow onions"
   already matches "onion". Only add aliases for genuinely different words.
   ===================================================================== */
const ART = {
  base: "images/art/",

  /* grocery and ingredient pictures, keyed by the normalised main name */
  ingredients: {
    "green onion": { file: "ing-green-onion.png", aliases: ["scallion", "spring onion"], keepWords: true },
    onion:      { file: "ing-onion.png", aliases: ["onion powder", "dried minced onion", "onion salt"] },
    "red onion": { file: "ing-red-onion.png", aliases: ["purple onion"], keepWords: true },
    garlic:     { file: "ing-garlic.png", aliases: ["garlic clove", "garlic powder", "granulated garlic", "garlic salt"] },
    tomato:     { file: "ing-tomato.png", aliases: ["roma tomato"] },
    "cherry tomato": { file: "ing-cherry-tomato.png", aliases: ["grape tomato"], keepWords: true },
    "canned tomato": { file: "ing-canned-tomato.png", aliases: ["crushed tomato", "diced tomato", "san marzano tomato", "san marzano", "whole peeled tomato", "peeled tomato", "stewed tomato", "fire roasted tomato", "tomato puree", "tomato sauce", "passata", "can of tomato", "tinned tomato"], keepWords: true },
    potato:     { file: "ing-potato.png", aliases: ["russet potato"] },
    "red potato": { file: "ing-red-potato.png", aliases: ["new potato", "baby red potato"], keepWords: true },
    "yukon gold potato": { file: "ing-yukon-potato.png", aliases: ["yukon potato", "gold potato", "baby gold potato"], keepWords: true },
    "sweet potato": { file: "ing-sweet-potato.png", aliases: ["yam"], keepWords: true },
    zucchini:   { file: "ing-zucchini.png", aliases: ["courgette"] },
    "yellow squash": { file: "ing-yellow-squash.png", aliases: ["squash", "summer squash", "crookneck squash"], keepWords: true },
    orange:     { file: "ing-orange.png", aliases: ["navel orange", "orange zest", "orange juice", "mandarin"] },
    strawberry: { file: "ing-strawberry.png", aliases: [] },
    blueberry:  { file: "ing-blueberry.png", aliases: [] },
    walnut:     { file: "ing-walnut.png", aliases: ["walnut half", "walnut piece"] },
    "black olive": { file: "ing-black-olive.png", aliases: ["olive", "ripe olive"] },
    "green olive": { file: "ing-green-olive.png", aliases: ["castelvetrano olive", "manzanilla olive"], keepWords: true },
    "kalamata olive": { file: "ing-kalamata-olive.png", aliases: ["greek olive"] },
    caper:      { file: "ing-capers.png", aliases: [] },
    carrot:     { file: null, aliases: [] },
    celery:     { file: null, aliases: [] },
    "red pepper flakes": { file: "ing-red-pepper-flakes.png", aliases: ["crushed red pepper", "red pepper flake", "chili flakes"], keepWords: true },
    "bell pepper": { file: "ing-red-pepper.png", aliases: ["capsicum", "sweet pepper", "green pepper", "red pepper", "yellow pepper", "orange pepper", "roasted red pepper"], keepWords: true },
    chipotle:   { file: "ing-chili-powder.png", aliases: ["chipotle pepper", "chipotle in adobo"] },
    jalapeno:   { file: "ing-chili-powder.png", aliases: ["jalapeno pepper"] },
    pickle:     { file: "ing-pickle.png", aliases: ["dill pickle", "pickle chip", "pickle spear", "gherkin"] },
    broccoli:   { file: "ing-broccoli.png", aliases: ["broccoli floret"] },
    mushroom:   { file: "ing-mushroom.png", aliases: ["cremini", "button mushroom", "portobello"] },
    spinach:    { file: null, aliases: ["baby spinach"] },
    lettuce:    { file: "ing-romaine.png", aliases: ["romaine", "iceberg", "salad greens"] },
    cucumber:   { file: "ing-cucumber.png", aliases: [] },
    lemon:      { file: "ing-lemon.png", aliases: ["lemon juice"] },
    lime:       { file: "ing-lime.png", aliases: ["lime juice"] },
    apple:      { file: "ing-apple.png", aliases: ["granny smith", "honeycrisp", "gala apple", "fuji apple"] },
    corn:       { file: "ing-corn.png", aliases: ["sweet corn", "corn kernel", "corn on the cob", "ear of corn", "corn cob"] },
    cabbage:    { file: "ing-cabbage.png", aliases: ["green cabbage", "napa cabbage", "coleslaw mix", "slaw mix", "savoy cabbage"] },
    banana:     { file: null, aliases: [] },
    pea:        { file: "ing-peas.png", aliases: ["green pea", "frozen pea"] },
    bean:       { file: null, aliases: ["kidney bean", "green bean", "white bean"] },
    "black bean": { file: "ing-black-bean.png", aliases: ["turtle bean"] },
    "pinto bean": { file: "ing-pinto-bean.png", aliases: ["pinto", "refried bean"] },
    "black eyed pea": { file: "ing-black-eyed-pea.png", aliases: ["blackeyed pea", "cowpea"] },
    basil:      { file: "ing-basil.png", aliases: ["fresh basil", "basil leaves", "dried basil"] },
    dill:       { file: "ing-dill.png", aliases: ["dill weed", "fresh dill"] },
    parsley:    { file: "ing-parsley.png", aliases: [] },
    cilantro:   { file: "ing-cilantro.png", aliases: ["coriander"] },
    thyme:      { file: "ing-thyme.png", aliases: ["thyme sprig", "fresh thyme", "dried thyme"] },
    rosemary:   { file: "ing-rosemary.png", aliases: ["fresh rosemary", "rosemary sprig", "dried rosemary"] },
    sage:       { file: "ing-sage.png", aliases: ["rubbed sage"] },
    tarragon:   { file: "ing-tarragon.png", aliases: ["french tarragon"] },
    "bay leaf": { file: "ing-bay-leaf.png", aliases: ["bay leaves", "bay"] },
    oregano:    { file: "ing-oregano.png", aliases: ["mexican oregano"] },
    "ancho chile": { file: "ing-ancho-chile.png", aliases: ["ancho", "ancho chili", "ancho pepper"] },
    "guajillo chile": { file: "ing-guajillo-chile.png", aliases: ["guajillo", "guajillo chili", "guajillo chilies", "guajillo pepper"] },
    chicken:    { file: "ing-chicken.png", aliases: ["chicken breast", "chicken thigh", "chicken drumstick", "chicken tender"] },
    "ground beef": { file: "ing-ground-beef.png", aliases: ["hamburger meat", "ground chuck", "lean ground beef", "ground round"], keepWords: true },
    "ground pork": { file: "ing-ground-pork.png", aliases: ["minced pork"], keepWords: true },
    beef:       { file: "ing-beef.png", aliases: ["steak", "chuck roast", "beef roast", "stew meat"] },
    pork:       { file: "ing-pork-chop.png", aliases: ["pork chop", "pork loin", "boneless pork chop", "pork cutlet", "pork tenderloin"] },
    ham:        { file: "ing-ham.png", aliases: ["deli ham", "sliced ham", "sliced deli ham", "ham steak"] },
    bacon:      { file: "ing-bacon.png", aliases: ["bacon bits", "bacon strips", "thick cut bacon"] },
    sausage:    { file: null, aliases: ["italian sausage", "kielbasa"] },
    meatball:   { file: "ing-frozen-meatball.png", aliases: [] },
    lasagna:    { file: "ing-frozen-lasagna.png", aliases: ["lasagne"] },
    pizza:      { file: "ing-frozen-pizza.png", aliases: [] },
    "mac and cheese": { file: "ing-boxed-mac-cheese.png", aliases: ["macaroni and cheese", "kraft dinner"] },
    shrimp:     { file: null, aliases: ["prawn"] },
    salmon:     { file: "ing-salmon.png", aliases: ["salmon fillet", "salmon fillets"] },
    trout:      { file: "ing-trout.png", aliases: ["rainbow trout", "trout fillet"] },
    anchovy:    { file: "ing-anchovy.png", aliases: ["anchovy fillet", "anchovies", "anchovy fillets"] },
    fish:       { file: null, aliases: ["fish fillet", "cod", "tilapia"] },
    egg:        { file: "ing-egg.png", aliases: ["egg yolk", "egg white"] },
    milk:       { file: "ing-milk.png", aliases: ["buttermilk", "whole milk", "skim milk"] },
    butter:     { file: "ing-butter.png", aliases: ["unsalted butter", "salted butter", "stick butter", "garlic and herb butter", "garlic herb butter", "roasted garlic and herb butter"] },
    "peanut butter": { file: null, aliases: [] },
    cheese:     { file: "ing-grated-cheese.png", aliases: ["provolone", "grated cheese", "shredded cheese", "monterey jack", "pepper jack", "white cheese"] },
    "mexican cheese": { file: "ing-mexican-cheese.png", aliases: ["mexican blend cheese", "mexican blend", "colby jack", "cheddar jack", "taco cheese", "fiesta blend", "shredded cheese blend", "colby"] },
    "shredded cheddar": { file: "ing-shredded-cheddar.png", aliases: ["shredded cheddar cheese", "shredded sharp cheddar", "shredded white cheddar", "shredded white cheddar cheese", "shredded mild cheddar"], keepWords: true },
    "cream cheese": { file: "ing-cream-cheese.png", aliases: ["philadelphia"], keepWords: true },
    "smoked gouda": { file: "ing-smoked-gouda.png", aliases: ["gouda", "gouda cheese", "smoked gouda cheese"], keepWords: true },
    cheddar:    { file: "ing-cheddar.png", aliases: ["cheddar cheese", "sharp cheddar", "american or cheddar cheese"] },
    mozzarella: { file: "ing-mozzarella.png", aliases: ["mozzarella cheese", "fresh mozzarella"] },
    parmesan:   { file: "ing-parmesan.png", aliases: ["parmesan cheese", "parmesean", "parmesean cheese", "parmigiano", "parmigiano reggiano"] },
    feta:       { file: "ing-feta.png", aliases: ["feta cheese", "crumbled feta"] },
    "swiss cheese": { file: "ing-swiss-cheese.png", aliases: ["swiss", "emmental", "gruyere"] },
    "oaxaca cheese": { file: "ing-oaxaca-cheese.png", aliases: ["oaxaca", "oaxaca or mozzarella cheese", "quesillo", "queso oaxaca"] },
    cream:      { file: "ing-heavy-cream.png", aliases: ["heavy cream", "whipping cream", "heavy whipping cream", "half and half"] },
    "sour cream": { file: "ing-sour-cream.png", aliases: ["crème fraîche", "creme fraiche", "creme fraische", "mexican crema", "crema"] },
    yogurt:     { file: "ing-yogurt.png", aliases: ["greek yogurt"] },
    bun:        { file: "ing-brioche-bun.png", aliases: ["brioche bun", "brioche", "hamburger bun", "burger bun", "slider bun", "roll", "dinner roll", "hawaiian roll", "hawaiian bread roll", "potato roll"] },
    bread:      { file: "ing-sandwich-bread.png", aliases: ["sandwich bread", "white bread", "wheat bread", "loaf"] },
    baguette:   { file: "ing-baguette.png", aliases: ["french bread", "french roll", "crusty bread"] },
    pita:       { file: null, aliases: ["pita bread"] },
    naan:       { file: "ing-naan.png", aliases: ["naan bread", "garlic naan", "flatbread"] },
    tortilla:   { file: "ing-flour-tortilla.png", aliases: ["flour tortilla", "taco shell", "wrap", "burrito tortilla"] },
    pierogi:    { file: "ing-frozen-pierogi.png", aliases: ["pierogy", "pierogie", "perogy", "perogie", "pirogi"] },
    msg:        { file: "ing-msg.png", aliases: ["monosodium glutamate", "accent seasoning", "ajinomoto"] },
    "corn tortilla": { file: "ing-corn-tortilla.png", aliases: ["street taco tortilla", "tostada"] },
    spaghetti:  { file: "ing-spaghetti.png", aliases: ["spaghetti noodle", "thin spaghetti", "angel hair"] },
    pasta:      { file: "ing-penne.png", aliases: ["penne", "macaroni", "noodle", "rigatoni", "ziti", "rotini", "elbow macaroni", "farfalle", "bowtie pasta"] },
    linguine:   { file: "ing-linguine.png", aliases: ["linguini", "linguine noodle"] },
    gemelli:    { file: "ing-gemelli.png", aliases: [] },
    fettuccine: { file: "ing-fettuccine.png", aliases: ["fettuccini", "tagliatelle", "fettuccine noodle"] },
    rice:       { file: "ing-rice.png", aliases: ["white rice", "long grain rice", "basmati rice", "jasmine rice", "cooked rice"] },
    flour:      { file: "ing-flour.png", aliases: ["all-purpose flour", "all purpose flour", "ap flour"] },
    breadcrumb: { file: "ing-breadcrumbs.png", aliases: ["bread crumb", "panko", "panko breadcrumb", "italian breadcrumb"] },
    cornstarch: { file: "ing-cornstarch.png", aliases: ["corn starch", "cornflour"] },
    "baking soda": { file: "ing-baking-soda.png", aliases: ["bicarbonate of soda", "bicarb"] },
    "baking powder": { file: "ing-baking-powder.png", aliases: [] },
    grit:       { file: "ing-grits.png", aliases: ["quick grit", "stone ground grit", "corn grit", "hominy grit", "instant grit", "polenta"] },
    "dumpling wrapper": { file: "ing-dumpling-wrapper.png", aliases: ["wonton wrapper", "gyoza wrapper", "potsticker wrapper", "dumpling skin", "egg roll wrapper"] },
    sugar:      { file: "ing-sugar.png", aliases: ["granulated sugar", "white sugar", "cane sugar"] },
    "brown sugar": { file: "ing-brown-sugar.png", aliases: ["light brown sugar", "dark brown sugar"] },
    honey:      { file: "ing-honey.png", aliases: [] },
    salt:       { file: "ing-salt.png", aliases: ["kosher salt", "sea salt", "table salt"] },
    peppercorn: { file: "ing-peppercorn.png", aliases: ["black peppercorn", "whole peppercorn", "cracked pepper", "cracked black pepper"] },
    turmeric:   { file: "ing-turmeric.png", aliases: ["turmeric root", "turmeric powder"] },
    clove:      { file: "ing-clove.png", aliases: ["whole clove", "ground clove"] },
    "sesame seed": { file: "ing-sesame-seed.png", aliases: ["toasted sesame seed", "white sesame seed", "black sesame seed"] },
    pepper:     { file: "ing-pepper.png", aliases: ["black pepper", "ground pepper", "salt and pepper"] },
    oil:        { file: "ing-vegetable-oil.png", aliases: ["vegetable oil", "canola oil", "sunflower oil", "cooking oil", "cooking spray", "frying oil", "chili oil", "chili crisp"] },
    "olive oil": { file: "ing-olive-oil.png", aliases: ["extra virgin olive oil", "evoo"] },
    broth:      { file: "ing-chicken-broth.png", aliases: ["stock", "bouillon", "bullion"] },
    "chicken broth": { file: "ing-chicken-broth.png", aliases: ["chicken stock", "chicken bouillon", "chicken bullion", "chicken bouillon cube", "chicken base"], keepWords: true },
    "beef broth": { file: "ing-beef-broth.png", aliases: ["beef stock", "beef bouillon", "beef bullion", "beef bouillon cube", "beef base", "better than bouillon beef"], keepWords: true },
    "vegetable broth": { file: "ing-vegetable-broth.png", aliases: ["vegetable stock", "veggie broth", "vegetable bullion", "vegetable bouillon", "vegetable bouillon cube", "veggie bullion", "veggie bouillon", "mirepoix broth concentrate", "mirepoix broth", "mushroom broth concentrate", "mushroom broth"], keepWords: true },
    chives:     { file: "ing-chives.png", aliases: ["chive", "fresh chives"] },
    ginger:     { file: "ing-ginger.png", aliases: ["ginger paste", "fresh ginger", "ground ginger", "ginger root"] },
    "bbq sauce": { file: "ing-bbq-sauce.png", aliases: ["barbecue sauce", "barbeque sauce"] },
    "soy sauce": { file: "ing-soy-sauce.png", aliases: ["dark soy sauce", "light soy sauce", "tamari", "shoyu", "coconut aminos"] },
    "fish sauce": { file: "ing-fish-sauce.png", aliases: [] },
    "oyster sauce": { file: "ing-oyster-sauce.png", aliases: [] },
    salsa:      { file: "ing-salsa.png", aliases: ["pico de gallo", "salsa verde", "chunky salsa", "pico"] },
    ranch:      { file: "ing-ranch.png", aliases: ["ranch dressing", "ranch seasoning", "ranch mix", "hidden valley ranch"] },
    "blue cheese dressing": { file: "ing-blue-cheese-dressing.png", aliases: ["bleu cheese dressing", "blue cheese", "bleu cheese", "gorgonzola"] },
    "caesar dressing": { file: "ing-caesar-dressing.png", aliases: ["caesar"] },
    "italian dressing": { file: "ing-italian-dressing.png", aliases: ["italian dressing mix", "zesty italian", "vinaigrette", "salad dressing"] },
    sauce:      { file: null, aliases: ["marinara", "pasta sauce", "tomato sauce", "gravy", "alfredo sauce", "hot sauce", "ketchup"] },
    mustard:    { file: "ing-mustard.png", aliases: ["yellow mustard", "dijon mustard", "dijon", "spicy brown mustard"] },
    mayonnaise: { file: "ing-mayo.png", aliases: ["mayo", "mayonaise"] },
    paprika:    { file: "ing-paprika.png", aliases: ["smoked paprika", "sweet paprika", "hungarian paprika"] },
    cumin:      { file: "ing-cumin.png", aliases: ["ground cumin", "cumin seed"] },
    cinnamon:   { file: "ing-cinnamon.png", aliases: ["ground cinnamon", "cinnamon stick"] },
    cayenne:    { file: "ing-cayenne.png", aliases: ["cayenne pepper", "ground cayenne"] },
    "chili powder": { file: "ing-chili-powder.png", aliases: ["chile powder", "ancho chili powder", "chili", "chile", "chilies", "chiles", "chili pepper", "chile pepper", "dried chili", "fresno chili", "fresno chile", "thai chili", "bird's eye chili", "serrano", "habanero", "poblano", "arbol chile", "chile de arbol", "cayenne chili"] },
    vinegar:    { file: "ing-white-vinegar.png", aliases: ["white vinegar", "distilled white vinegar", "distilled vinegar"] },
    "rice vinegar": { file: "ing-rice-vinegar.png", aliases: ["rice wine vinegar", "seasoned rice vinegar"], keepWords: true },
    "apple cider vinegar": { file: "ing-apple-cider-vinegar.png", aliases: ["cider vinegar", "acv"], keepWords: true },
    worcestershire: { file: "ing-worcestershire.png", aliases: ["worcestershire sauce"] },
    "red wine vinegar": { file: "ing-red-wine.png", aliases: ["red vinegar"], keepWords: true },
    "white wine vinegar": { file: "ing-white-wine.png", aliases: ["champagne vinegar"], keepWords: true },
    "wine vinegar": { file: "ing-white-vinegar.png", keepWords: true },
    mirin:      { file: "ing-mirin.png", aliases: ["aji mirin", "sweet rice wine"] },
    "red wine": { file: "ing-red-wine.png", aliases: ["red cooking wine", "dry red wine", "port", "port wine", "burgundy", "merlot", "cabernet", "pinot noir", "red table wine"], keepWords: true },
    "white wine": { file: "ing-white-wine.png", aliases: ["white cooking wine", "dry white wine", "cooking wine", "rice wine", "sake", "chardonnay", "pinot grigio", "sauvignon blanc", "vermouth", "dry vermouth", "white table wine"], keepWords: true },
    marsala:    { file: "ing-marsala.png", aliases: ["marsala wine", "dry marsala wine", "sweet marsala", "shaoxing wine", "shaoxing", "shao hsing wine", "chinese cooking wine", "sherry", "dry sherry", "cooking sherry", "madeira"] },
    fries:      { file: "ing-fries.png", aliases: ["french fries", "frozen fries", "frozen french fries", "steak fries"] },
    mussel:     { file: "ing-mussel.png", aliases: ["frozen mussels", "mussels"] },
    "garam masala": { file: "ing-garam-masala.png", aliases: [] },
    "poppy seed": { file: "ing-poppy-seed.png", aliases: [] },
    shallot:    { file: "ing-shallot.png", aliases: ["french shallot", "shallots"] },
    "butternut squash": { file: "ing-butternut-squash.png", aliases: ["butternut"], keepWords: true },
    "coconut milk": { file: "ing-coconut-milk.png", aliases: ["coconut cream", "light coconut milk", "canned coconut milk"], keepWords: true },
    water:      { file: "ing-water.png", aliases: ["bottled water", "spring water", "sparkling water", "seltzer", "club soda"] },
    "tonic water": { file: "ing-tonic-water.png", aliases: ["tonic"], keepWords: true },
    "italian seasoning": { file: "ing-italian-seasoning.png", aliases: ["italian herbs", "italian herb seasoning", "herbes de provence"], keepWords: true },
    "old bay":  { file: "ing-old-bay.png", aliases: ["old bay seasoning", "chesapeake seasoning", "chesapeake bay seasoning", "seafood seasoning", "crab boil seasoning"], keepWords: true },
    spice:      { file: null, aliases: ["seasoning", "celery salt"] }
  },

  /* grocery aisle pictures, keyed by the saved section name */
  categories: {
    "Meat & Seafood": { file: null },
    "Produce":        { file: null },
    "Dairy & Eggs":   { file: null },
    "Bakery":         { file: null },
    "Pantry":         { file: null },
    "Spices":         { file: null },
    "Frozen":         { file: null },
    "Other":          { file: null }
  },

  /* bottom navigation pictures, keyed by tab name */
  nav: {
    week:    { file: "nav-week-calendar.png" },   /* calendar (Ruth's art) */
    recipes: { file: "nav-recipes-cookbook.png" },   /* cookbook (Ruth's art) */
    shop:    { file: "nav-shop-grocery-bag.png" },   /* grocery bag (Ruth's art) */
    pantry:  { file: "nav-pantry-cabinet.png" }    /* pantry cabinet (Ruth's art) */
  },

  /* kitchen utensils and extras, for future use */
  utensils: {},

  /* words dropped before matching, so "diced yellow onions" -> "onion" */
  drop: ("fresh frozen canned dried ground minced diced chopped sliced shredded grated crushed cubed peeled " +
    "large small medium extra boneless skinless lean low sodium reduced fat unsalted salted whole organic " +
    "yellow white red green sweet baby ripe thick thin cooked uncooked plain optional about of and or for to taste " +
    "tbsp tsp cup cups oz lb lbs can cans package packages bag bags").split(" ")
};

/* ---------- lookup (no need to edit below) ---------- */
(function () {
  const singular = w => w.length > 3 && /ies$/.test(w) ? w.replace(/ies$/, "y")
    : /(oes|ches|shes|sses|xes)$/.test(w) ? w.replace(/es$/, "")
    : w.length > 3 && /s$/.test(w) && !/(ss|us)$/.test(w) ? w.slice(0, -1) : w;
  const words = s => String(s || "").toLowerCase().replace(/\(.*?\)/g, " ").replace(/[^a-z\s]/g, " ").split(/\s+/).filter(Boolean).map(singular);
  const dropSet = new Set(ART.drop.map(singular));
  const normalize = s => words(s).filter(w => !dropSet.has(w)).join(" ");

  const index = new Map();      /* normalised phrase -> key */
  const add = (phrase, key) => { const n = normalize(phrase); if (n && !index.has(n)) index.set(n, key); };
  for (const [key, v] of Object.entries(ART.ingredients)) {
    /* keepWords entries only join the plain index when no words get dropped, so "crushed red pepper" never becomes plain "pepper" */
    const ok = ph => !v.keepWords || normalize(ph) === words(ph).join(" ");
    [key, ...(v.aliases || [])].forEach(a => { if (ok(a)) add(a, key); });
  }
  const keys = [...index.keys()].sort((a, b) => b.length - a.length);

  /* Returns the registry key for an ingredient name, or "" if there is none. */
  /* Entries marked keepWords match before words like "red" are dropped, so "red onion" gets its own picture. */
  const keepPhrases = [];
  for (const [key, v] of Object.entries(ART.ingredients)) if (v.keepWords)
    [key, ...(v.aliases || [])].forEach(p => keepPhrases.push([" " + words(p).join(" ") + " ", key]));
  keepPhrases.sort((a, b) => b[0].length - a[0].length);  /* longest first, so "butternut squash" beats plain "squash" */
  ART.keyFor = function (name) {
    const raw = " " + words(name).join(" ") + " ";
    for (const [p, key] of keepPhrases) if (raw.includes(p)) return key;
    const n = normalize(name);
    if (!n) return "";
    if (index.has(n)) return index.get(n);
    /* a known phrase appears inside the name ("garlic clove, crushed" -> garlic) */
    const padded = " " + n + " ";
    for (const k of keys) if (padded.includes(" " + k + " ")) return index.get(k);
    /* last word is a known word ("roasted red pepper" -> pepper) */
    const last = n.split(" ").pop();
    return index.get(last) || "";
  };
  ART.normalize = normalize;
  /* Pantry matching keeps words that name a different item ("red onion" is not "onion", "sweet potato" is not "potato"). */
  const KEEP = new Set(["red", "green", "sweet"]);
  ART.pantryKeyStrict = s => words(s).filter(w => KEEP.has(w) || !dropSet.has(w)).join(" ");
  /* Pantry matching also ignores words for the form or cut of an item, so "garlic cloves" is "garlic",
     "boneless chicken breasts" is "chicken" and "all-purpose flour" is "flour". */
  const FORM = new Set(("clove head bulb stalk rib sprig bunch leaf leave piece chunk wedge stick floret spear kernel " +
    "breast thigh fillet filet tender cutlet loin pinch dash handful jar bottle box packet container carton loaf " +
    "virgin all purpose kosher").split(" ").map(singular));
  ART.pantryKey = s => { const k = words(s).filter(w => KEEP.has(w) || !(dropSet.has(w) || FORM.has(w))).join(" "); return k || ART.pantryKeyStrict(s); };

  const url = file => file && /^[A-Za-z0-9._-]+$/.test(file) ? ART.base + file : "";
  /* Picture URL, or "" when the art has not been added yet. */
  ART.ingredientSrc = name => { const k = ART.keyFor(name); return k ? url(ART.ingredients[k].file) : ""; };
  ART.categorySrc = sec => url((ART.categories[sec] || {}).file);
  ART.navSrc = tab => url((ART.nav[tab] || {}).file);
})();

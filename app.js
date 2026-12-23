'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ORIGINAL='User-agent: OAI-SearchBot\nDisallow: /\n\nUser-agent: Googlebot\nDisallow:\n\nUser-agent: *\nDisallow:';
const KITTY_ROBOTS='User-agent: *\nDisallow:';
const DATA={
 kitty:{host:'kittyhaben.at',brand:'kittyhaben',label:'KATZEN-MARKTPLATZ',title:'Kleine Katzen. Große Gefühle.',intro:'Finde Schnurrmaschinen, Straßenprofis und flauschige Mitbewohner mit sehr viel Persönlichkeit.',hero:'assets/kitten-1.webp',categories:[
 {path:'/katzen/kitten',title:'Kitten',desc:'Die Kleinsten mit den größten Plänen.',filter:i=>i.age==='kitten'},
 {path:'/katzen/erwachsen',title:'Erwachsene Katzen',desc:'Ausgewachsen, aber garantiert nicht erwachsen.',filter:i=>i.age==='adult'},
 {path:'/katzen/senioren',title:'Senioren',desc:'Erfahrung, Charme und hervorragende Schlafkompetenz.',filter:i=>i.age==='senior'},
 {path:'/katzen/schmusekatzen',title:'Schmusekatzen',desc:'Menschenfreundlich, kuschelig und gerne mittendrin.',filter:i=>i.friendly},
 {path:'/katzen/eigenstaendig',title:'Eigenständig',desc:'Unabhängige Charaktere, die gerne selbst entscheiden, wann gekuschelt wird.',filter:i=>!i.friendly},
 {path:'/katzen/rabauken',title:'Rabauken',desc:'Echte Straßenprofis und kleine Chaoten. Sie brauchen Geduld, Freiraum und Menschen mit Katzenerfahrung.',filter:i=>!!i.rascal}
 ],items:[
 {path:'/anzeigen/flauschi',name:'Flauschi von Flausch',image:'assets/kitten-1.webp',price:'€ 0 · nur gegen viel Liebe',teaser:'12 Wochen · Baden',age:'kitten',friendly:true,desc:'Flauschi besitzt eine außergewöhnliche Fähigkeit: Sie kann jedes Handtuch in eine Thronanlage verwandeln. Lieblingsbeschäftigung: Menschen hypnotisieren.'},
 {path:'/anzeigen/sir-miau',name:'Sir Miauington',image:'assets/kitten-2.webp',price:'€ 0 · Leckerli erwünscht',teaser:'10 Wochen · Wien',age:'kitten',friendly:true,desc:'Der kleine Herr trägt immer Smoking. Er hält tägliche Audienzen am Futternapf ab und erwartet ein Mindestmaß an höfischem Protokoll.'},
 {path:'/anzeigen/pixel',name:'Pixel der Kleine',image:'assets/kitten-3.webp',price:'€ 0 · an gute Pfoten',teaser:'11 Wochen · Mödling',age:'kitten',friendly:true,desc:'Pixel ist ein kleiner Kuschelprofi mit großem Schnurrmotor. Am liebsten rollt er sich auf einem Schoß zusammen und schaltet sofort in den Energiesparmodus.'},
 {path:'/anzeigen/waffel',name:'Waffel',image:'assets/kitten-4-v2.webp',price:'€ 0 · Schnurrgarantie',teaser:'4 Monate · St. Pölten',age:'kitten',friendly:true,desc:'Waffel ist so weich wie ein Wolkenkissen und schnurrt laut genug, um einen kleinen Traktor zu ersetzen.'},
 {path:'/anzeigen/lady-fluffy',name:'Lady Fluffy',image:'assets/kitten-5.webp',price:'€ 0 · Butler gesucht',teaser:'3 Jahre · Salzburg',age:'adult',friendly:false,desc:'Eine elegante Dame, die ihre Wohnungsbesichtigung selbst moderiert. Kuscheln ausschließlich nach schriftlicher Einladung.'},
 {path:'/anzeigen/cheddar',name:'Cheddar',image:'assets/kitten-6.webp',price:'€ 0 · inklusive Nickerchen',teaser:'5 Jahre · Wiener Neustadt',age:'adult',friendly:true,desc:'Cheddar ist ein gemütlicher Spezialist für Sofas, Sonnenstrahlen und spontane Mittagsschläfchen.'},
 {path:'/anzeigen/professor',name:'Professor Schnurrbart',image:'assets/kitten-7.webp',price:'€ 0 · Weisheit gratis',teaser:'12 Jahre · Graz',age:'senior',friendly:true,desc:'Ein pensionierter Experte für angewandte Gemütlichkeit. Seine Vorlesungen finden vorzugsweise auf Ihrem Schoß statt.'},
 {path:'/anzeigen/kalle-krawall',name:'Kalle Krawall',image:'assets/kitten-8.webp',price:'€ 0 · Respekt vorausgesetzt',teaser:'4 Jahre · Wien · Straßenprofi',age:'adult',friendly:false,rascal:true,desc:'Ein ehemaliger Hinterhofkönig. Kalle hat einen eigenen Kopf und diskutiert das Sofa-Revier grundsätzlich auf Augenhöhe. Braucht Zeit, Rückzugsmöglichkeiten und katzenerfahrene Menschen.'},
 {path:'/anzeigen/nox',name:'Nox Nachtschicht',image:'assets/kitten-9.webp',price:'€ 0 · Nachtruhe verhandelbar',teaser:'3 Jahre · Linz · Freigeist',age:'adult',friendly:false,rascal:true,desc:'Früher Patrouillendienst in den Gassen, heute sucht Nox ein ruhiges Zuhause mit Freiraum. Menschen beobachtet er zunächst aus sicherer Entfernung – Vertrauen muss man sich verdienen.'},
 {path:'/anzeigen/zora',name:'Zora Zunder',image:'assets/kitten-10.webp',price:'€ 0 · keine Langweiler',teaser:'2 Jahre · Krems · Wirbelwind',age:'adult',friendly:false,rascal:true,desc:'Eine temperamentvolle ehemalige Streunerin, die Türen, Kartons und Regale als Herausforderungen interpretiert. Sie möchte selbst entscheiden, wann Nähe angenehm ist.'},
 {path:'/anzeigen/don-kratz',name:'Don Kratz',image:'assets/kitten-11.webp',price:'€ 0 · mit Lebenserfahrung',teaser:'10 Jahre · Eisenstadt · Ex-Straßenboss',age:'senior',friendly:false,rascal:true,desc:'Der alte Don hat schon jede Gasse gesehen. Er bevorzugt ruhige Menschen und ein Plätzchen, an dem ihn niemand ungefragt anfasst. Mit Geduld kann aus dem rauen Kater ein treuer Mitbewohner werden.'},
 {path:'/anzeigen/krawalli',name:'Krawalli',image:'assets/kitten-12.webp',price:'€ 0 · Chaos inklusive',teaser:'5 Monate · Amstetten · Wildfang',age:'kitten',friendly:false,rascal:true,desc:'Ein furchtloses ehemaliges Straßenkitten mit eingebautem Turbo. Krawalli braucht Spiel, Beschäftigung und konsequent liebevolle Betreuung. Der Vorhang ist vorgewarnt.'},
 {path:'/anzeigen/billie-brawler',name:'Billie Brawler',image:'assets/kitten-13.webp',price:'€ 0 · Kartons auf eigene Gefahr',teaser:'5 Monate · Klagenfurt · Britisch Kurzhaar',age:'kitten',friendly:false,rascal:true,desc:'Billie ist ein kleiner Plüschtiger mit dem Blick eines Schwergewichtsboxers. Er fordert jeden Karton zum Duell heraus und erklärt auch Papierkugeln zu persönlichen Erzfeinden. Spielzeit ist Pflicht, Kuscheln reine Verhandlungssache.'}

 ]},
 meow:{host:'meowzon.com',brand:'MeowZon',label:'DINGE, DIE KEINE KATZE BRAUCHT',title:'Für Katzen mit Ansprüchen.',intro:'Außergewöhnliche Objekte für außergewöhnliche Katzen. Weil ein gewöhnlicher Karton offensichtlich nicht genügt.',hero:'assets/product-1.webp',categories:[
 {path:'/angebote',title:'Spezielle Angebote',desc:'Vollkommen überflüssig. Jetzt etwas weniger teuer.',filter:i=>!!i.oldPrice},
 {path:'/wohnen',title:'Wohnen & Luxus',desc:'Paläste, Architektur und Interieur für die wahren Hausherren.',filter:i=>i.category==='living'},
 {path:'/technik',title:'Technik & Gadgets',desc:'Die digitale Transformation des Katzenlebens.',filter:i=>i.category==='tech'},
 {path:'/mode',title:'Katzenmode',desc:'Für den großen Auftritt beim Abendessen.',filter:i=>i.category==='fashion'},
 {path:'/nahrung',title:'Nahrung',desc:'Gourmetküche für Stubentiger mit vollkommen überzogenen Ansprüchen.',filter:i=>i.category==='food'},
 {path:'/katzenposter',title:'Katzenposter',desc:'Eine Galerie der großen, völlig unnötigen Katzenkunst.',gallery:true}
 ],posters:[
 {title:'Die Meowna Lisa',style:'Renaissance · frei nach Leonardo da Vinci',image:'assets/poster-1.webp'},
 {title:'Goldene Pfoten',style:'Wiener Jugendstil',image:'assets/poster-5.webp'},
 {title:'Ein Nachmittag im Garten',style:'Impressionismus',image:'assets/poster-6.webp'},
 {title:'Der Schrei des Katers',style:'Expressionismus',image:'assets/poster-7.webp'},
 {title:'Portrait eines würdevollen Katers',style:'Barock · Klassische Ölmalerei',image:'assets/poster-8.webp'},
 {title:'Eine Katze unter Kirschblüten',style:'Japanischer Ukiyo-e-Holzschnitt',image:'assets/poster-9.webp'},
 {title:'Bauhaus? Miauhaus!',style:'Geometrische Moderne',image:'assets/poster-2.webp'},
 {title:'Mondkatze',style:'Fantasie & Surrealismus',image:'assets/poster-3.webp'},
 {title:'Cosmic Kitty',style:'Kosmische Illustration',image:'assets/poster-4.webp'}
 ],items:[
 {path:'/produkte/versailles',name:'Kratzbaum Versailles',image:'assets/product-1.webp',price:'€ 2.499',teaser:'Vergoldetes Katzendesign',category:'living',desc:'Ein majestätischer Kletterpalast mit Samtliege und goldener Ornamentik. Ihr Stubentiger regiert künftig absolutistisch.'},
 {path:'/produkte/karton',name:'Designer-Karton Nº 01',image:'assets/product-2.webp',price:'€ 799',teaser:'Limitierte Edition · Handgefaltet',category:'living',desc:'Reduzierte Architektur aus exquisiter Wellpappe. Der Karton ist selbstverständlich leer, um dem Minimalismus gerecht zu werden.'},
 {path:'/produkte/translator',name:'Miau-Übersetzer Pro',image:'assets/product-3.webp',price:'€ 399',oldPrice:'€ 499',teaser:'Premium-Technologie',category:'tech',desc:'Übersetzt jedes Miau in eine präzise Forderung: Futter, Aufmerksamkeit oder beides. Apple-kompatible Arroganz nicht inkludiert.'},
 {path:'/produkte/thron',name:'Royal Flush Katzenklo',image:'assets/product-4.webp',price:'€ 1.299',teaser:'24-Karat-Luxus für das stille Örtchen',category:'living',desc:'Ein vergoldeter Thron für das tägliche Geschäft. Die revolutionäre Nicht-Akzeptanz-Technologie sorgt dafür, dass Ihre Katze weiterhin den Teppich bevorzugt.'},
 {path:'/produkte/feder',name:'Federmatic Ultra 3000',image:'assets/product-5.webp',price:'€ 149',oldPrice:'€ 219',teaser:'Fernsteuerbare Luxusfeder',category:'tech',desc:'Eine elektronische Feder, die per Fernbedienung gesteuert wird. Die Katze ignoriert sie zuverlässig und jagt lieber Ihre Schnürsenkel.'},
 {path:'/produkte/smoking',name:'Miautuxedo Black Tie',image:'assets/product-6.webp',price:'€ 189',oldPrice:'€ 249',teaser:'Haute Couture · maßgeschneidert',category:'fashion',desc:'Smoking für den Besuch in der Oper oder am Futternapf. Die Katze wird das Kleidungsstück vermutlich nicht als Ausdruck ihrer Individualität verstehen.'},
 {path:'/produkte/sprudler',name:'Diamant-Trinkbrunnen Diva',image:'assets/product-7.webp',price:'€ 899',teaser:'Luxussprudel · Glamour Edition',category:'living',desc:'Kristallklarer Wasserfluss mit schimmernder Verzierung. Pfützen bleiben dennoch die bevorzugte Trinkquelle.'},
 {path:'/produkte/krone',name:'Krönchen Majestät',image:'assets/product-8.webp',price:'€ 599',teaser:'Krönungsornat · Mini-Edition',category:'fashion',desc:'Ein handverziertes Luxusobjekt für den kätzischen Monarchen. Bleibt am besten als Dekoration im Regal, denn die Katze weiß auch ohne Krone, wer hier regiert.'},
 {path:'/produkte/lachs-pralines',name:'Lachs-Pralinés Royale',image:'assets/product-9.webp',price:'€ 89',teaser:'Vier Bissen · Luxus-Geschenkbox',category:'food',desc:'Fiktive Lachs-Leckerlis im eleganten Schmuckkästchen. Jede Praliné kostet mehr als das gesamte Abendessen ihrer Menschen. Die Katze bevorzugt wahrscheinlich trotzdem die Verpackung.'},
 {path:'/produkte/knusperperlen',name:'Caviar de Miau',image:'assets/product-10.webp',price:'€ 129',oldPrice:'€ 159',teaser:'Knusperperlen · Porzellandose',category:'food',desc:'Fiktive Gourmet-Knusperperlen in einer edlen goldverzierten Dose. Mit winzigem Servierlöffel, den Ihre Katze vom Tisch werfen kann.'},
 {path:'/produkte/fisch-mousse',name:'Miauppuccino',image:'assets/product-11.webp',price:'€ 49',teaser:'Fisch-Mousse · Barista Edition',category:'food',desc:'Ein fiktives Fisch-Mousse-Dessert in einer kleinen Espressotasse. Ohne echten Kaffee, ohne Koffein, aber mit sehr viel Lifestyle. Auch für Katzen, die lieber aus dem Wasserhahn trinken.'}

 ]}
};
const pages={};
for(const [site,d] of Object.entries(DATA)){
 pages[site]={'/':{title:d.title,links:d.items.map(i=>i.path),items:d.items}};
 for(const cat of d.categories){const items=cat.gallery?[]:d.items.filter(cat.filter);pages[site][cat.path]={title:cat.title,desc:cat.desc,category:cat,items,links:items.map(i=>i.path)}}
 for(let i=0;i<d.items.length;i++){const it=d.items[i];pages[site][it.path]={title:it.name,links:['/',d.items[(i+1)%d.items.length].path],item:it}}
}
const state={tab:'theory',paths:{kitty:'/',meow:'/'},inspection:false,inspectType:'html',robots:ORIGINAL,prediction:null,bot:'OAI-SearchBot',step:0,frames:[],playing:false,timer:null,crawlMode:"manual",includeSubpages:false,experimentUnlocked:false};
function load(key){try{return localStorage.getItem('cat-crawl-'+key)}catch{return null}}
function save(key,value){try{value===null?localStorage.removeItem('cat-crawl-'+key):localStorage.setItem('cat-crawl-'+key,value)}catch{}}
state.prediction=null;
state.investigationChecks=[false,false,false,false];
try{const saved=JSON.parse(load('investigation-checklist-v2'));if(Array.isArray(saved))state.investigationChecks=state.investigationChecks.map((_,i)=>saved[i]===true)}catch{}
function initInvestigationChecklist(){
 const inputs=Array.from(document.querySelectorAll('[data-investigation-check]'));const progress=$('#checklist-progress');
 const update=()=>{if(progress)progress.textContent=state.investigationChecks.filter(Boolean).length+' / '+state.investigationChecks.length+' erledigt'};
 inputs.forEach(input=>{const i=Number(input.dataset.investigationCheck);input.checked=state.investigationChecks[i]===true;input.addEventListener('change',()=>{state.investigationChecks[i]=input.checked;save('investigation-checklist-v2',JSON.stringify(state.investigationChecks));update()})});update();
}
const siteURL=(site,path='/')=>'https://'+DATA[site].host+path;
const assetSrc=path=>path;
function card(site,it){
 const details=site==='kitty'?'<span class="pet-tag '+(it.rascal?'rascal-tag':'')+'">'+(it.rascal?'⚡ Rabauke':it.friendly?'♡ Menschenfreundlich':'Eigenständig')+'</span>':it.oldPrice?'<span class="offer-tag">ANGEBOT</span>':'';
 return '<a class="site-card" href="'+it.path+'" data-path="'+it.path+'"><div class="card-photo"><img src="'+assetSrc(it.image)+'" alt="'+escapeHTML(it.name)+'">'+details+'</div><div class="site-card-text"><h3>'+escapeHTML(it.name)+'</h3><p>'+escapeHTML(it.teaser)+'</p><strong>'+(it.oldPrice?'<del>'+escapeHTML(it.oldPrice)+'</del> ':'')+escapeHTML(it.price)+'</strong></div></a>'
}
function siteBody(site,path){
 const d=DATA[site],p=pages[site][path];
 const nav=[{path:'/',title:site==='kitty'?'Alle Katzen':'Alle Produkte'},...d.categories];
 const header='<header class="site-header"><a class="site-brand" href="/" data-path="/">'+escapeHTML(d.brand)+'</a>'+(site==='meow'?'<form id="shop-search"><input class="searchbox" name="q" placeholder="Was darf’s für Ihre Katze sein?" aria-label="Produkte suchen"></form>':'<div class="kitty-header-tag">Finde deine bessere Hälfte. Mit Fell.</div>')+'<nav aria-label="Kategorien">'+nav.map(n=>'<a href="'+n.path+'" data-path="'+n.path+'"'+(path===n.path?' aria-current="page"':'')+'>'+escapeHTML(n.title)+'</a>').join('')+'</nav></header>';
 const footer='<footer class="site-footer">'+(site==='kitty'?'© kittyhaben · Fiktive Kleinanzeigen':'© MeowZon · Fiktiver Shop')+'</footer>';
 if(p.item){const it=p.item;return header+'<section class="detail-page"><img src="'+assetSrc(it.image)+'" alt="'+escapeHTML(it.name)+'"><div><a href="/" data-path="/">← Alle '+(site==='kitty'?'Katzen':'Produkte')+'</a><h1>'+escapeHTML(it.name)+'</h1><p>'+escapeHTML(it.teaser)+(site==='kitty'?' · '+(it.rascal?'Rabauke · Katzenerfahrung erwünscht':it.friendly?'Menschenfreundlich':'Eigenständig'):'')+'</p><p>'+escapeHTML(it.desc)+'</p><strong>'+(it.oldPrice?'<del>'+escapeHTML(it.oldPrice)+'</del> ':'')+escapeHTML(it.price)+'</strong><button class="detail-cta" data-fake-action>'+ (site==='kitty'?'Kontakt aufnehmen':'In den Warenkorb')+'</button><p class="related"><a href="'+p.links[1]+'" data-path="'+p.links[1]+'">Weiter entdecken →</a></p><p id="fake-message" hidden>Nur eine fiktive Website – hier wird nichts bestellt oder übermittelt.</p></div></section>'+footer}
 if(p.category?.gallery)return header+'<section class="category-intro"><h1>'+escapeHTML(p.title)+'</h1><p>'+escapeHTML(p.desc)+'</p></section><section class="site-section"><div class="poster-gallery">'+d.posters.map(it=>'<figure><img src="'+assetSrc(it.image)+'" alt="'+escapeHTML(it.title)+'"><figcaption>'+escapeHTML(it.title)+'<small>'+escapeHTML(it.style)+'</small></figcaption></figure>').join('')+'</div></section>'+footer;
 const hero=path==='/'?'<section class="site-hero"><div><span class="site-label">'+escapeHTML(d.label)+'</span><h1>'+escapeHTML(d.title)+'</h1><p>'+escapeHTML(d.intro)+'</p></div><img src="'+assetSrc(d.hero)+'" alt="'+(site==='kitty'?'Süßes Katzenbaby':'Luxuriöser Kratzbaum')+'"></section>':'<section class="category-intro"><h1>'+escapeHTML(p.title)+'</h1><p>'+escapeHTML(p.desc)+'</p></section>';
 return header+hero+'<section class="site-section"><div class="listing-title"><h2>'+(path==='/'?(site==='kitty'?'Frisch geschnurrt!':'Die Kollektion'):escapeHTML(p.title))+'</h2><span>'+p.items.length+' '+(site==='kitty'?'Katzen':'Produkte')+'</span></div><div class="site-cards">'+p.items.map(i=>card(site,i)).join('')+'</div><p id="search-message" hidden>Keine passenden Produkte gefunden.</p></section>'+footer
}
function htmlSource(site,path){
 const d=DATA[site],p=pages[site][path],brand=escapeHTML(d.brand);
 const description=escapeHTML(p.item?p.item.desc:p.desc||d.intro);
 const nav=['/',...d.categories.map(c=>c.path)];
 const lines=['<!doctype html>','<html lang="de">','<head>',
 '  <meta charset="utf-8">',
 '  <meta name="viewport" content="width=device-width, initial-scale=1">',
 '  <title>'+escapeHTML(p.title)+' | '+brand+'</title>',
 '  <meta name="description" content="'+description+'">',
 ...(site==='kitty'&&path==='/'?['  <meta name="googlebot" content="noindex">']:[]),
 '  <link rel="canonical" href="'+siteURL(site,path)+'">',
 '  <link rel="stylesheet" href="/assets/site.css">',
 '</head>','<body>',
 '  <header class="site-header">',
 '    <div class="brand">'+brand+'</div>',
 '    <nav aria-label="Hauptnavigation">',
 ...nav.map(x=>'      <a href="'+x+'"'+(x===path?' aria-current="page"':'')+'>'+escapeHTML(x==='/'?'Startseite':pages[site][x].title)+'</a>'),
 '    </nav>','  </header>','  <main id="content">',
 '    <section class="page-intro">',
 '      <h1>'+escapeHTML(p.title)+'</h1>',
 '      <p>'+description+'</p>',
 ...(path==='/'?['      <img src="/'+d.hero+'" alt="'+(site==='kitty'?'Katzenporträt':'Luxuriöser Kratzbaum')+'" width="720" height="480">']:[]),
 '    </section>'];
 if(p.item){
  const it=p.item;
  lines.push('    <article class="detail">','      <figure>',
   '        <img src="/'+it.image+'" alt="'+escapeHTML(it.name)+'" width="640" height="480">',
   '        <figcaption>'+escapeHTML(it.teaser)+'</figcaption>','      </figure>',
   '      <div class="details">','        <h2>Details</h2>','        <p>'+escapeHTML(it.desc)+'</p>',
   '        <dl>','          <dt>'+ (site==='kitty'?'Schutzgebühr':'Preis')+'</dt>',
   '          <dd>'+escapeHTML(it.price)+'</dd>','          <dt>'+ (site==='kitty'?'Charakter':'Kategorie')+'</dt>',
   '          <dd>'+escapeHTML(site==='kitty'?(it.rascal?'Eigenständig · Katzenerfahrung erwünscht':it.friendly?'Menschenfreundlich':'Eigenständig'):it.category)+'</dd>',
   '        </dl>','        <button type="button">'+(site==='kitty'?'Kontakt aufnehmen':'In den Warenkorb')+'</button>',
   '      </div>','    </article>','    <aside aria-label="Weitere Seiten">',
   ...p.links.map(x=>'      <a href="'+x+'">'+escapeHTML(pages[site][x].title)+'</a>'),'    </aside>');
 }else if(p.category?.gallery){
  lines.push('    <section class="poster-gallery" aria-label="Katzenposter">',
    ...d.posters.flatMap(it=>['      <figure>','        <img src="/'+it.image+'" alt="'+escapeHTML(it.title)+'" loading="lazy">','        <figcaption>'+escapeHTML(it.title)+' · '+escapeHTML(it.style)+'</figcaption>','      </figure>']),'    </section>');
 }else{
  lines.push('    <section class="catalog" aria-label="'+(site==='kitty'?'Katzenanzeigen':'Produkte')+'">',
    ...p.items.flatMap(it=>['      <article class="listing">','        <a href="'+it.path+'">',
    '          <img src="/'+it.image+'" alt="'+escapeHTML(it.name)+'" width="400" height="300" loading="lazy">',
    '          <h2>'+escapeHTML(it.name)+'</h2>','        </a>','        <p>'+escapeHTML(it.teaser)+'</p>',
    '        <p class="price">'+escapeHTML(it.price)+'</p>','      </article>']),'    </section>');
 }
 lines.push('  </main>','  <footer class="site-footer">','    <p>&copy; '+brand+'</p>','  </footer>','</body>','</html>');
 return lines.join('\n');
}
function extractLinks(site,path){const src=htmlSource(site,path);return [...new Set([...src.matchAll(/<a\s+href="([^"]+)"/g)].map(m=>m[1]))].filter(x=>pages[site][x])}
function robotsFor(site){return site==='kitty'?KITTY_ROBOTS:state.robots}
function renderCode(id,src,highlight=[]){const el=$(id);if(!el)return;el.innerHTML=String(src||'').split('\n').map((line,i)=>'<span class="line '+(highlight.includes(i+1)?'hot':'')+'"><i>'+(i+1)+'</i><span>'+escapeHTML(line)+'</span></span>').join('');el.scrollTop=0;const hot=el.querySelector('.hot');if(hot)el.scrollTop=Math.max(0,hot.offsetTop-el.offsetTop-45)}
// Participant clients read presentation control; authenticated presenters write through RPC.
const PHASE_URL='https://usnyckggmvnsninjoiwl.supabase.co/rest/v1/presentation_control?id=eq.1&select=phase,crawl_unlocked';
const PHASE_KEY='sb_publishable_zCDUwcofKu2FOKusw4BLGw_ZGx-4F8a';
const TAB_PHASE={theory:1,kitty:2,meow:2,predict:2,crawl:2,detail:3,indexing:3};
const localPreview=location.protocol==='file:'&&!new URLSearchParams(location.search).has('live');
// The presenter is a separate, authenticated view, entered only via the exact hash.
const isPresenterHash=()=>location.hash==='#presenter';
const presenterMode=isPresenterHash();
let currentPhase=localPreview?3:1,phaseConnected=false,phasePending=!localPreview,firstPhaseResponse=true,phaseTimer=null,crawlUnlocked=false;
const canOpen=(tab,phase=currentPhase)=>Boolean(TAB_PHASE[tab])&&phase>=TAB_PHASE[tab]&&(tab!=='crawl'||phase===3||crawlUnlocked);
function applyPhaseUI(){
 const labels={1:'Phase 1 · Theorie',2:'Phase 2 · Untersuchung & Hypothese'+(canOpen('crawl')?' · Crawl freigegeben':' · Crawl gesperrt'),3:'Selbstlernmodus · Alle Tabs freigegeben'};
 const status=localPreview?'Lokale Vorschau · Alle Tabs freigegeben':phasePending?'Freigabestatus wird geladen …':phaseConnected?labels[currentPhase]:'Keine Verbindung · '+labels[currentPhase]+' (letzter bekannter Stand)';
 const badge=$('#phase-status');if(badge&&badge.textContent!==status)badge.textContent=status;
 if(badge)badge.dataset.phase=String(currentPhase);
 $$('[data-tab],[data-go]').forEach(b=>{const target=b.dataset.tab||b.dataset.go,locked=!canOpen(target);b.disabled=locked;b.setAttribute('aria-disabled',String(locked));b.classList.toggle('phase-locked',locked);if(locked)b.title=target==='crawl'&&currentPhase===2?'Wird vom Presenter separat freigegeben':'Wird in Phase '+TAB_PHASE[target]+' freigegeben';else b.removeAttribute('title')});
}
function applyPhase(phase){
 const changed=phase!==currentPhase;currentPhase=phase;
 if(!canOpen(state.tab)){route(canOpen('predict')?'predict':'theory',undefined,true)}
 else if(changed)applyPhaseUI();
}
function decodePhase(rows){
 const phase=Array.isArray(rows)&&rows.length===1?rows[0].phase:null;
 if(!Number.isInteger(phase)||phase<1||phase>3)throw new Error('Invalid presentation phase');
 return phase;
}
let initialHash=location.hash;
async function syncPhase(){
 if(localPreview||presenterMode||isPresenterHash())return;
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),5000);
 try{
  const response=await fetch(PHASE_URL,{headers:{apikey:PHASE_KEY,Accept:'application/json'},cache:'no-store',signal:controller.signal});
  if(!response.ok)throw new Error('Phase API '+response.status);
  const rows=await response.json();const phase=decodePhase(rows);
  crawlUnlocked=rows[0].crawl_unlocked===true;
  if(isPresenterHash())return; // do not overwrite a newly requested presenter URL
  phaseConnected=true;phasePending=false;applyPhase(phase);
  // A direct link is restored on first load, but only when the server permits it.
  if(firstPhaseResponse&&initialHash&&canOpen(initialHash.slice(1).split('/')[0])){firstPhaseResponse=false;history.replaceState(null,'',initialHash);fromHash();route(state.tab,state.paths[state.tab],true)}
  else firstPhaseResponse=false;
 }catch(error){phaseConnected=false;phasePending=false;crawlUnlocked=false;if(!canOpen(state.tab))route(canOpen('predict')?'predict':'theory',undefined,true)}
 finally{clearTimeout(timeout);if(!isPresenterHash()&&!presenterMode){applyPhaseUI();phaseTimer=setTimeout(syncPhase,document.hidden?5000:1000)}}
}
let trail=[],trailIndex=-1;
function route(tab,path,replace=false){if(presenterMode||isPresenterHash())return;if(!canOpen(tab)){tab='theory';path=undefined}stop();state.tab=tab;if(['kitty','meow'].includes(tab)&&pages[tab][path])state.paths[tab]=path;const hash='#'+tab+(['kitty','meow'].includes(tab)?state.paths[tab]:'');if(trail[trailIndex]!==hash){if(replace&&trailIndex>=0)trail[trailIndex]=hash;else{trail=trail.slice(0,trailIndex+1);trail.push(hash);trailIndex=trail.length-1}}history.replaceState(null,'',hash);render();window.scrollTo(0,0)}
function virtualHistory(delta){const next=trailIndex+delta;if(next<0||next>=trail.length)return;stop();trailIndex=next;history.replaceState(null,'',trail[next]);fromHash();if(!canOpen(state.tab)||!canOpen(location.hash.slice(1).split('/')[0])){route('theory',undefined,true);return}render();window.scrollTo(0,0)}
function fromHash(){const [tab,...rest]=location.hash.slice(1).split('/');if(canOpen(tab)){state.tab=tab;if(pages[tab]?.['/'+rest.join('/')])state.paths[tab]='/'+rest.join('/')}else state.tab='theory'}
window.addEventListener('hashchange',()=>{
 // Reload only on crossing between the lab and presenter views. This clears
 // tokens, response cards and timers when leaving the presenter.
 if(isPresenterHash()!==presenterMode){
  clearTimeout(phaseTimer);clearTimeout(pollTimer);clearTimeout(presenterTimer);
  pollEpoch++;presenterEpoch++;presenterToken=null;presenterState=null;
  stop();location.reload();return;
 }
 if(presenterMode)return;
 stop();fromHash();route(state.tab,state.paths[state.tab]);
});
function render(){const t=state.tab;$$('[data-tab]').forEach(b=>{b.setAttribute('aria-selected',b.dataset.tab===t);b.tabIndex=b.dataset.tab===t?0:-1});$('#view').className=t+'-view';$('#url').textContent=DATA[t]?siteURL(t,state.paths[t]):'catcrawl.lab/'+t;$('#inspect-toggle').hidden=!DATA[t];$('#inspect-toggle').setAttribute('aria-expanded',state.inspection);$('#back').disabled=trailIndex<=0;$('#forward').disabled=trailIndex>=trail.length-1;if(DATA[t])renderSite();else{$('#view').replaceChildren($('#'+t+'-template').content.cloneNode(true));if(t==='theory')initInvestigationChecklist();if(t==='predict')initPrediction();if(t==='crawl')initCrawl();if(t==='indexing')initIndexing()}applyPhaseUI()}
function renderSite(){const site=state.tab,path=state.paths[site];$('#view').innerHTML='<div class="website-shell '+(state.inspection?'inspect-open':'')+'"><article class="website '+site+'">'+siteBody(site,path)+'</article>'+(state.inspection?'<aside class="inspector"><div class="inspect-head">⌘ DEVELOPER TOOLS <button id="close-inspect" aria-label="Inspect schließen">×</button></div><div class="inspect-tabs">'+[['html','HTML Source'],['robots','robots.txt'],['http','HTTP'],['links','Internal links']].map(([key,title])=>'<button data-inspect="'+key+'" class="'+(state.inspectType===key?'active':'')+'">'+title+'</button>').join('')+'</div><div class="hint" id="inspect-hint"></div><pre id="inspect-code"></pre><div id="inspect-links" class="linklist" hidden></div></aside>':'')+'</div>';if(state.inspection)renderInspector();const search=$('#shop-search');if(search){const input=search.querySelector('input');function filter(){const q=input.value.trim().toLowerCase();const cards=$$('.site-card');if(state.paths.meow!=='/'&&q){route('meow','/');$('#shop-search input').value=q;$('#shop-search input').dispatchEvent(new Event('input'));return}let found=0;cards.forEach(c=>{const show=c.textContent.toLowerCase().includes(q);c.hidden=!show;found+=show});if($('#search-message'))$('#search-message').hidden=found>0}search.addEventListener('submit',e=>{e.preventDefault();filter()});input.addEventListener('input',()=>{if(state.paths.meow==='/'&&$('.site-card'))filter()})}}
function renderInspector(){const s=state.tab,p=state.paths[s],type=state.inspectType;$$('[data-inspect]').forEach(b=>b.classList.toggle('active',b.dataset.inspect===type));$('#inspect-code').hidden=type==='links';$('#inspect-links').hidden=type!=='links';const descriptions={html:'Realitätsnaher, generierter HTML-Quellcode des virtuellen Dokuments, inklusive Metadaten, Navigation und Inhaltslinks. Keine echte externe Website.',robots:'Virtuelle robots.txt-Datei auf Host-Ebene.',http:'Simulierte Antwort des Servers auf einen menschlichen Browser-Abruf. Ein robots-Verbot ist kein HTTP-Fehler.',links:'Aus dem HTML extrahierte interne Links (ohne doppelte URLs).'};$('#inspect-hint').textContent=descriptions[type];if(type==='html')renderCode('#inspect-code',htmlSource(s,p));if(type==='robots')renderCode('#inspect-code',robotsFor(s));if(type==='http')renderCode('#inspect-code','GET '+p+' HTTP/1.1\nHost: '+DATA[s].host+'\nUser-Agent: Mozilla/5.0 (Demo-Browser)\nAccept: text/html,application/xhtml+xml\n\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8\nContent-Length: '+new TextEncoder().encode(htmlSource(s,p)).length+'\nCache-Control: max-age=300\n\n[HTML-Body siehe HTML Source]');if(type==='links')$('#inspect-links').innerHTML=extractLinks(s,p).map(x=>'<a href="'+x+'" data-path="'+x+'">'+escapeHTML(siteURL(s,x))+'</a>').join('')}
function initPrediction(){initNativePoll()}
// Simplified REP parser: exact product token or wildcard selection, path rules,
// longest matching pattern wins; Allow wins ties. No network/cache errors simulated.
function ruleDecision(raw,bot,path){const groups=[];let g=null,hasRules=false;raw.split(/\r?\n/).forEach((line,i)=>{const txt=line.split('#')[0].trim();const m=txt.match(/^([\w-]+)\s*:\s*(.*)$/);if(!m)return;const key=m[1].toLowerCase(),val=m[2].trim();if(key==='user-agent'){if(!g||hasRules){g={agents:[],rules:[]};groups.push(g);hasRules=false}g.agents.push({name:val.toLowerCase(),line:i+1})}else if(g&&(key==='allow'||key==='disallow')){hasRules=true;if(val)g.rules.push({allow:key==='allow',path:val,line:i+1})}});const token=bot.toLowerCase();let selected=groups.filter(g=>g.agents.some(a=>a.name===token));if(!selected.length)selected=groups.filter(g=>g.agents.some(a=>a.name==='*'));const getRegex=s=>new RegExp('^'+s.replace(/[.+?^{}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*'));const candidates=selected.flatMap(g=>g.rules).filter(r=>getRegex(r.path).test(path)).sort((a,b)=>b.path.replace(/[\*$]/g,'').length-a.path.replace(/[\*$]/g,'').length||Number(b.allow)-Number(a.allow));const match=candidates[0];return {allowed:!match||match.allow,highlight:[...selected.flatMap(g=>g.agents.filter(a=>a.name===token||a.name==='*').map(a=>a.line)),...(match?[match.line]:[])],rule:match?((match.allow?'Allow: ':'Disallow: ')+match.path):'Keine passende Disallow-Regel'}}
function buildFrames(bot,includeSubpages=state.includeSubpages){const q=[{site:'kitty',path:'/'},{site:'meow',path:'/'}],seen=new Set(q.map(x=>x.site+x.path)),map={},cache={},logs=[],frames=[];let reads=0,blocks=0,noindexes=0;const indexExcluded=[];const key=x=>x.site+x.path;const all=[...q];for(const x of q)map[key(x)]='wait';
function add(phase,title,desc,cur=null,source='',hot=[],kind='',heading='RESPONSE / SOURCE',log=''){if(log)logs.push({text:log,kind});frames.push({phase,title,desc,cur:cur?{...cur}:null,source,hot,kind,heading,queue:q.map(x=>({...x})),map:{...map},all:all.map(x=>({...x})),logs:logs.map(x=>({...x})),reads,blocks,noindexes,indexExcluded:[...indexExcluded]})}
add('READY','Bot bereit','Zwei bekannte Start-URLs liegen in der Queue. '+(includeSubpages?'Entdeckte interne Links werden verfolgt.':'Im Demo-Modus werden nur die Startseiten abgerufen.'),null,'// crawl queue\nhttps://kittyhaben.at/\nhttps://meowzon.com/',[], '', 'SEED URLS','Zwei Seed-URLs entdeckt');
while(q.length){const cur=q[0],id=key(cur),site=cur.site,url=siteURL(site,cur.path);add('DEQUEUE','Nächste URL auswählen','Der Bot verarbeitet die erste Adresse in der Warteschlange.',cur,'// URL aus Warteschlange\n'+url+'\n// Noch kein HTTP-Request gesendet',[],'','NEXT URL','QUEUE: '+url);
if(!cache[site]){cache[site]=true;add('ROBOTS','robots.txt abrufen','Vor dem ersten HTML-Abruf auf diesem Host lädt der Bot die Regeln.',cur,robotsFor(site),[],'','GET /robots.txt · 200 OK','GET '+siteURL(site,'/robots.txt')+' → 200')}
const decision=ruleDecision(robotsFor(site),bot,cur.path);add('CHECK',decision.allowed?'Abruf erlaubt':'Abruf nicht erlaubt',bot+': '+decision.rule+(decision.allowed?'. HTML darf abgerufen werden.':'. Der Bot soll diese URL nicht abrufen.'),cur,robotsFor(site),decision.highlight,decision.allowed?'allow':'deny','ROBOTS.TXT · REGELPRÜFUNG',(decision.allowed?'ALLOW ':'DISALLOW ')+url);
if(!decision.allowed){q.shift();map[id]='blocked';blocks++;add('SKIP','HTML übersprungen','Es gibt keinen HTML-Request für diese URL. Unbekannte Links auf dieser Seite werden nicht entdeckt.',cur,'// GET '+url+'\n// nicht gesendet',[], 'deny','NO HTML REQUEST','SKIP '+url);continue}
map[id]='read';reads++;const html=htmlSource(site,cur.path);add('FETCH','HTML empfangen','Der Server liefert in der Simulation HTTP 200 OK. Der Bot kann den HTML-Inhalt lesen.',cur,html,[html.split('\n').findIndex(l=>l.includes('<h1>'))+1],'allow','GET HTML · 200 OK','GET '+url+' → 200');if(bot==='Googlebot'&&html.includes('<meta name="googlebot" content="noindex">')){noindexes++;indexExcluded.push(url);add('NOINDEX','Indexierung ausgeschlossen','HTML wurde erfolgreich gelesen. Der Meta-Tag noindex weist Google an, diese Seite nicht zu indexieren. Links können weiterhin entdeckt werden.',cur,html,[html.split('\n').findIndex(l=>l.includes('name="googlebot" content="noindex"'))+1],'noindex','HTML · GOOGLEBOT NOINDEX','NOINDEX '+url)}const links=extractLinks(site,cur.path),newLinks=[];for(const path of links){const next={site,path};if(!seen.has(key(next))){newLinks.push(path);if(includeSubpages){seen.add(key(next));q.push(next);all.push(next);map[key(next)]='wait'}}}q.shift();const highlighted=html.split('\n').map((line,i)=>line.includes('<a href=')?i+1:null).filter(Boolean);add('DISCOVER',newLinks.length?'Neue Links entdeckt':'Links bereits bekannt',includeSubpages?(newLinks.length?newLinks.length+' neue URL(s) in die Queue gelegt.':'Keine neuen internen URLs. Doppelte Adressen werden nicht erneut eingeplant.'):(newLinks.length+' weitere URL(s) erkannt. Im Demo-Modus werden diese Links nicht in die Warteschlange aufgenommen.'),cur,html,highlighted,'','HTML · LINKEXTRAKTION',includeSubpages?'LINKS: '+newLinks.length+' neu':'LINKS: '+newLinks.length+' erkannt · DEMO');
}
add('DONE','Crawl abgeschlossen',reads+' HTML-Seiten gelesen, '+blocks+' URL(s) durch robots.txt nicht abgerufen. '+(includeSubpages?'Nicht entdeckte Seiten sind keine übersprungenen URLs.':'Unterseiten wurden bewusst nicht eingeplant und zählen nicht als übersprungen.'),null,'// queue empty\n// '+reads+' fetched · '+blocks+' skipped',[],'allow','SUMMARY','DONE');return frames}
const crawlSpeeds={slow:2400,fast:650};
function drawCrawlMode(){
 $$('[data-crawl-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.crawlMode===state.crawlMode)));
 const button=$('#play');if(button){button.hidden=state.crawlMode==='manual';button.textContent=state.playing?'Ⅱ Pause':'▶ Abspielen'}
}
function stop(){state.playing=false;clearInterval(state.timer);state.timer=null;drawCrawlMode()}
function changeStep(n){state.step=Math.max(0,Math.min(state.frames.length-1,n));renderFrame();if(state.step===state.frames.length-1)stop()}
function play(){if(state.crawlMode==='manual')return;if(state.playing){stop();return}if(state.step>=state.frames.length-1)changeStep(0);state.playing=true;drawCrawlMode();state.timer=setInterval(()=>changeStep(state.step+1),crawlSpeeds[state.crawlMode])}
function setCrawlMode(mode,autoStart=false){if(mode!=='manual'&&!Object.hasOwn(crawlSpeeds,mode))return;stop();state.crawlMode=mode;drawCrawlMode();if(autoStart&&mode!=='manual')play()}
function newRun(){stop();state.frames=buildFrames(state.bot);state.step=0;const scope=$('#crawl-scope');if(scope)scope.textContent=state.includeSubpages?'Vollständiger Crawl · erreichbare interne Links':'Demo · nur Startseiten';renderFrame()}
function initCrawl(){if(!state.frames.length)state.frames=buildFrames(state.bot);$('#bot').value=state.bot;$('#crawl-subpages').checked=state.includeSubpages;$('#crawl-scope').textContent=state.includeSubpages?'Vollständiger Crawl · erreichbare interne Links':'Demo · nur Startseiten';$('#crawl-subpages').onchange=e=>{state.includeSubpages=e.target.checked;newRun()};$('#robots-editor').value=state.robots;$('#bot').onchange=e=>{state.bot=e.target.value;newRun()};$$('[data-crawl-mode]').forEach(b=>b.onclick=()=>setCrawlMode(b.dataset.crawlMode,true));$('#play').onclick=play;$('#next').onclick=()=>{setCrawlMode('manual');changeStep(state.step+1)};$('#prev').onclick=()=>{setCrawlMode('manual');changeStep(state.step-1)};$('#end-sim').onclick=()=>{setCrawlMode('manual');changeStep(state.frames.length-1)};$('#reset-sim').onclick=newRun;$('#apply-fix').onclick=()=>{state.robots=$('#robots-editor').value;newRun();$('#fix-status').textContent='Regeln gespeichert. Neuer Crawl bereit. Prüfe, wie sich die Entscheidungen ändern.'};$('#restore').onclick=()=>{state.robots=ORIGINAL;$('#robots-editor').value=ORIGINAL;newRun();$('#fix-status').textContent='Originalregeln wiederhergestellt.'};drawCrawlMode();renderFrame()}
function crawlBlockNotice(f){
 const denied=f.kind==='deny'&&f.cur;
 const blocked=f.all.filter(u=>f.map[u.site+u.path]==='blocked');
 const target=denied?f.cur:blocked.at(-1);
 if(!target)return null;
 const rule=ruleDecision(robotsFor(target.site),state.bot,target.path).rule;
 return {current:Boolean(denied),title:denied?'ABRUF BLOCKIERT':(f.blocks===1?'1 URL blockiert':f.blocks+' URLs blockiert'),url:siteURL(target.site,target.path),reason:'robots.txt · '+rule+' – Der Crawler darf das HTML nicht abrufen. Es wird keine HTML-Anfrage gesendet.'};
}
function drawCrawlBlock(f){
 const info=crawlBlockNotice(f),alert=$('#crawl-block-alert');
 $('.crawl').classList.toggle('is-denied',Boolean(info?.current));
 $('#block-stat').classList.toggle('has-block',Boolean(info));
 alert.hidden=!info;
 if(!info)return;
 for(const [id,value] of [['#crawl-block-title',info.title],['#crawl-block-url',info.url],['#crawl-block-reason',info.reason]])if($(id).textContent!==value)$(id).textContent=value;
}
function renderFrame(){const f=state.frames[state.step];if(!f||!$('#queue'))return;drawCrawlBlock(f);$('#stat-queue').textContent=f.queue.length;$('#stat-read').textContent=f.reads;$('#stat-block').textContent=f.blocks;$('#step-number').textContent='STEP '+String(state.step+1).padStart(2,'0')+' / '+String(state.frames.length).padStart(2,'0');$('#progress').style.width=((state.step/(state.frames.length-1))*100)+'%';$('#queue-count').textContent=f.queue.length+' URLS';$('#queue').innerHTML=f.queue.length?f.queue.map((u,i)=>'<div class="queue-item '+(i===0&&f.phase!=='READY'?'current':'')+'">'+escapeHTML(siteURL(u.site,u.path))+'</div>').join(''):'<div class="empty">Keine offenen URLs.</div>';$('#map').innerHTML=Object.keys(DATA).map(s=>'<div class="map-domain">'+escapeHTML(DATA[s].host)+'</div>'+f.all.filter(u=>u.site===s).map(u=>{const status=f.map[u.site+u.path];return '<div class="map-node '+status+'">'+({read:'✓',blocked:'×',wait:'○'}[status])+' '+escapeHTML(u.path)+'</div>'}).join('')).join('');$('#phase').textContent=f.phase;$('#operation').className='operation '+f.kind;$('#operation').innerHTML='<span class="op-icon" aria-hidden="true">'+({READY:'▣',DEQUEUE:'→',ROBOTS:'▤',CHECK:'◇',FETCH:'⇣',DISCOVER:'⊕',SKIP:'⊘',NOINDEX:'!',DONE:'✓'}[f.phase])+'</span><h2>'+escapeHTML(f.title)+'</h2><p>'+escapeHTML(f.desc)+'</p>'+(f.cur?'<div class="op-url">'+escapeHTML(siteURL(f.cur.site,f.cur.path))+'</div>':'');$('#code-heading').textContent=f.heading;renderCode('#code',f.source,f.hot);$('#log').innerHTML=f.logs.map((l,i)=>'<div class="log-entry '+l.kind+'"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+escapeHTML(l.text)+'</span></div>').join('');$('#log').scrollTop=$('#log').scrollHeight;$('#prev').disabled=state.step===0;$('#next').disabled=state.step===state.frames.length-1;$('#next').textContent=state.step===0?'Starten →':'Weiter →';const indexNotice=$('#crawl-index-notice');indexNotice.hidden=!f.noindexes;indexNotice.textContent=f.noindexes?'INDEXIERUNG AUSGESCHLOSSEN · '+f.noindexes+' URL(s) mit noindex. HTML erfolgreich gelesen. Letzte URL: '+f.indexExcluded.at(-1):'';const result=$('#result');result.hidden=f.phase!=='DONE';$('#crawl-conclusion').hidden=result.hidden;if(!result.hidden)state.experimentUnlocked=true;$('#fix-panel').hidden=!state.experimentUnlocked;if(!result.hidden){let readable=Object.keys(DATA).filter(s=>f.all.some(u=>u.site===s&&u.path==='/'&&f.map[u.site+u.path]==='read'));let actual=readable.length===2?'both':readable.length===0?'none':readable[0]==='kitty'?'a':'b';let currentOriginal=state.robots===ORIGINAL;let feedback=state.prediction&&state.bot==='OAI-SearchBot'&&currentOriginal?'<p>'+ (state.prediction===actual?'✓ Deine ursprüngliche Vorhersage war richtig.':'Deine ursprüngliche Vorhersage war nicht richtig. Schau dir die robots.txt-Regeln noch einmal an.')+'</p>':'';result.innerHTML='<h2>'+escapeHTML(state.bot)+' · '+f.reads+' Seiten gelesen</h2><p>'+readable.map(s=>escapeHTML(DATA[s].brand)).join(' + ')+(readable.length?' erreichbar':'Keine Startseite erlaubt')+'. '+f.blocks+' URL(s) durch robots.txt übersprungen. '+(state.includeSubpages?'':'Demo: Unterseiten bewusst nicht eingeplant.')+'</p>'+feedback+(state.bot==='Googlebot'?'<p><strong>Google-Indexierung:</strong> '+f.noindexes+' gelesene URL(s) mit noindex ausgeschlossen; '+(f.reads-f.noindexes)+' gelesene URL(s) ohne diese Sperre. Das ist keine Garantie für die Indexierung.</p>':'')+'<p>Jetzt: anderen Crawler auswählen oder MeowZons robots.txt im Fix-Bereich verändern und erneut crawlen.</p>'}}
// Independent Google indexing exercise. This is intentionally not the real Google index.
const INDEX_DOCS=[['kitty','/'],['kitty',DATA.kitty.items[0].path],['meow','/'],...([0,2,3,1,4].map(n=>['meow',DATA.meow.items[n].path]))].map(([site,path],i)=>{
 const page=pages[site][path],item=page.item;return {id:'D'+(i+1),site,path,url:siteURL(site,path),title:page.title,text:item?item.teaser+' · '+item.desc:DATA[site].intro}
});
function indexTokens(text){return [...new Set(text.toLocaleLowerCase('de').match(/[\p{L}\p{N}]+/gu)||[])]}
function makeMiniIndex(docs){const postings=new Map();for(const d of docs){if(d.blocked||d.noindex)continue;for(const term of indexTokens(d.title+' '+d.text)){if(!postings.has(term))postings.set(term,[]);postings.get(term).push(d.id)}}return postings}
function miniSearch(docs,postings,query){const terms=indexTokens(query);const candidates=new Set(terms.flatMap(t=>postings.get(t)||[]));return docs.filter(d=>candidates.has(d.id)).map(d=>{const title=indexTokens(d.title),body=indexTokens(d.text);const score=terms.reduce((n,t)=>n+(title.includes(t)?2:0)+(body.includes(t)?1:0),0);return {...d,score}}).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id))}
function initIndexing(){
 let docs=[],postings=null,selected=INDEX_DOCS[0].id;
 const readDocs=()=>INDEX_DOCS.map(d=>({...d,blocked:d.site==='meow'&&d.path==='/produkte/translator'&&$('#idx-block').checked,noindex:htmlSource(d.site,d.path).includes('<meta name="googlebot" content="noindex">')||(d.site==='meow'&&d.path==='/produkte/karton'&&$('#idx-noindex').checked)}));
 const drawDocs=()=>{$('#idx-docs').innerHTML=docs.map(d=>{const status=!postings?'WARTET':d.blocked?'GESPERRT':d.noindex?'NOINDEX':'INDEXIERT';return '<button class="index-document" type="button" data-index-doc="'+d.id+'" aria-pressed="'+(selected===d.id)+'"><span>'+d.id+' · '+escapeHTML(d.title)+'</span><span class="doc-status '+(!postings?'':d.blocked||d.noindex?'bad':'good')+'">'+status+'</span><small>'+escapeHTML(d.url)+'</small></button>'}).join('');$$('[data-index-doc]').forEach(b=>b.onclick=()=>{selected=b.dataset.indexDoc;drawDocs();drawSource()})};
 const drawSource=()=>{const d=docs.find(x=>x.id===selected);if(!d)return;const source=d.blocked?'robots.txt\nUser-agent: Googlebot\nDisallow: '+new URL(d.url).pathname+'\n\n[HTML wird nicht abgerufen]':'HTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8\n\n'+htmlSource(d.site,d.path).replace('</head>',(d.noindex&&d.site==='meow'?'  <meta name="googlebot" content="noindex">\n':'')+'</head>');const reason=d.blocked?'Googlebot darf den Inhalt in diesem Beispiel nicht abrufen.':d.noindex?'Googlebot kann den Inhalt abrufen, Google nimmt ihn wegen noindex nicht in den Beispielindex auf.':'Abruf erlaubt; dieses Dokument ist im Modell für die Indexierung geeignet.';$('#idx-source').innerHTML='<strong>'+escapeHTML(d.id+' · '+d.title)+'</strong><pre>'+escapeHTML(source).split('\n').map(l=>l.includes('noindex')||l.startsWith('Disallow:')?'<mark class="index-rule">'+l+'</mark>':l).join('\n')+'</pre><p>'+escapeHTML(reason)+'</p>'};
 const drawTerms=()=>{const count=docs.filter(d=>!d.blocked&&!d.noindex).length;$('#idx-count').textContent=count+' DOKUMENTE';const sorted=[...postings.entries()].sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0],'de'));$('#idx-terms').innerHTML='<p>'+postings.size+' unterschiedliche Wörter → Dokument-IDs</p>'+sorted.map(([word,ids])=>'<div class="index-term"><b>'+escapeHTML(word)+'</b><span>'+ids.join(' · ')+'</span></div>').join('')};
 const search=()=>{if(!postings)return;const query=$('#idx-query').value.trim();if(!query){$('#idx-results').innerHTML='<p>Gib einen Suchbegriff ein.</p>';return}const result=miniSearch(docs,postings,query);$('#idx-results').innerHTML='<p>'+result.length+' Treffer im Mini-Index</p>'+result.map(d=>'<article class="index-result"><strong>'+escapeHTML(d.title)+'</strong><small>'+escapeHTML(d.url)+' · '+d.id+' · SCORE '+d.score+'</small><p>'+escapeHTML(d.text)+'</p></article>').join('')+(result.length?'':'<p>Kein passendes indexiertes Dokument für diese Wortsuche.</p>')};
 const invalidate=()=>{postings=null;docs=readDocs();drawDocs();drawSource();$('#idx-count').textContent='0 DOKUMENTE';$('#idx-terms').innerHTML='<p>Index erstellen, um die Wort-Dokument-Zuordnung zu sehen.</p>';$('#idx-search').disabled=true;$('#idx-results').innerHTML='<p>Erstelle zuerst den Index.</p>';$$('[data-index-query]').forEach(b=>b.disabled=true)};
 $('#idx-noindex').onchange=invalidate;$('#idx-block').onchange=invalidate;
 $('#idx-build').onclick=()=>{docs=readDocs();postings=makeMiniIndex(docs);drawDocs();drawSource();drawTerms();$('#idx-search').disabled=false;$$('[data-index-query]').forEach(b=>b.disabled=false);search()};
 $('#idx-reset').onclick=()=>{$('#idx-noindex').checked=false;$('#idx-block').checked=false;$('#idx-query').value='';selected=INDEX_DOCS[0].id;invalidate()};
 $('#idx-form').onsubmit=e=>{e.preventDefault();search()};
 $$('[data-index-query]').forEach(b=>b.onclick=()=>{$('#idx-query').value=b.dataset.indexQuery;search()});
 invalidate();
}

// Global navigation; virtual website anchors never issue network requests.
document.addEventListener('click',e=>{const b=e.target.closest('[data-tab],[data-go],[data-path],[data-inspect],[data-fake-action],#inspect-toggle,#close-inspect');if(!b)return;if(b.matches('[data-tab],[data-go]')){route(b.dataset.tab||b.dataset.go);return}if(b.matches('[data-path]')){e.preventDefault();route(state.tab,b.dataset.path);return}if(b.matches('#inspect-toggle,#close-inspect')){state.inspection=!state.inspection;renderSite();$('#inspect-toggle').setAttribute('aria-expanded',state.inspection);return}if(b.matches('[data-inspect]')){state.inspectType=b.dataset.inspect;renderInspector();return}if(b.matches('[data-fake-action]')){$('#fake-message').hidden=false}});
$('.tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const tabs=$$('[data-tab]').filter(b=>canOpen(b.dataset.tab));const i=tabs.findIndex(x=>x.dataset.tab===state.tab);const n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;route(tabs[n].dataset.tab);tabs[n].focus()});
$('#privacy-toggle').onclick=()=>{const panel=$('#privacy-info');panel.hidden=!panel.hidden;$('#privacy-toggle').setAttribute('aria-expanded',String(!panel.hidden))};
$('#disclaimer-toggle').onclick=()=>{const panel=$('#disclaimer-info');panel.hidden=!panel.hidden;$('#disclaimer-toggle').setAttribute('aria-expanded',String(!panel.hidden))};
$('#back').onclick=()=>virtualHistory(-1);$('#forward').onclick=()=>virtualHistory(1);$('#reload').onclick=()=>{stop();render()};
$('#restart').onclick=()=>{if(confirm('Übung, Checkliste, Hypothese und robots.txt auf diesem Gerät zurücksetzen? Die Live-Abstimmung bleibt erhalten.')){stop();state.paths={kitty:'/',meow:'/'};state.robots=ORIGINAL;state.prediction=null;save('prediction',null);state.investigationChecks=[false,false,false,false];save('investigation-checklist-v2',null);state.frames=[];state.step=0;state.bot='OAI-SearchBot';state.crawlMode='manual';state.includeSubpages=false;state.inspection=false;state.experimentUnlocked=false;route('theory')}};
// CAT & CRAWL native poll. Only the server can release submitted text.
const POLL_BASE=new URL(PHASE_URL).origin;
const pollHeaders=token=>({apikey:PHASE_KEY,'Content-Type':'application/json',Accept:'application/json',...(token?{Authorization:'Bearer '+token}:{})});
async function pollRequest(path,body,token){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000);
 try{
  const res=await fetch(POLL_BASE+path,{method:'POST',headers:pollHeaders(token),body:JSON.stringify(body),cache:'no-store',signal:controller.signal});
  if(!res.ok){const e=new Error('Serverantwort '+res.status);e.status=res.status;throw e}
  return await res.json();
 }finally{clearTimeout(timeout)}
}
const pollRPC=(name,body={},token)=>pollRequest('/rest/v1/rpc/'+name,body,token);
function pollUUID(){const a=crypto.getRandomValues(new Uint8Array(16));a[6]=(a[6]&15)|64;a[8]=(a[8]&63)|128;const h=[...a].map(x=>x.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)}
let pollBrowser=pollUUID();try{const id=localStorage.getItem('cat-crawl-poll-browser');if(id)pollBrowser=id;else localStorage.setItem('cat-crawl-poll-browser',pollBrowser)}catch{}
const pollReceipts=new Set();
function hasReceipt(round){try{return pollReceipts.has(round)||localStorage.getItem('cat-crawl-poll-receipt-'+round)==='1'}catch{return pollReceipts.has(round)}}
function markReceipt(round){pollReceipts.add(round);try{localStorage.setItem('cat-crawl-poll-receipt-'+round,'1')}catch{}}
let activePoll=null,pollTimer=null,pollEpoch=0;
const pollLabels={waiting:'Bereit · wartet auf Freigabe',open:'Abstimmung offen',closed:'Abstimmung geschlossen',reveal:'Ergebnisse freigegeben'};
// A single versioned response preserves the existing SQL contract (600 characters).
const pollChoices={a:'Nur kittyhaben',b:'Nur MeowZon',c:'Beide Websites',d:'Keine der beiden'};
const pollQuestions=['Welche Website kann der OAI-SearchBot crawlen?','Welche Startseite darf Google indexieren?'];
function decodeBallot(raw){
 const value=String(raw),m=/^CC3\|([a-d])\|([a-d])\|([\s\S]+)$/.exec(value);
 return m&&m[3].trim()&&m[3].length<=590?{oai:m[1],google:m[2],text:m[3]}:{text:'Frühere Runde (nicht in der MC-Auswertung): '+value.replace(/^CC2\|[a-d]\|[a-d]\|/,'')};
}
function drawPollResults(answers,target,cards){
 const ballots=answers.map(decodeBallot),valid=ballots.filter(b=>b.oai);
 target.replaceChildren(...['oai','google'].map((key,i)=>{
  const panel=document.createElement('section');panel.className='poll-chart';
  const heading=document.createElement('h4');heading.textContent=pollQuestions[i];panel.append(heading);
  const base=document.createElement('p');base.className='poll-chart-note';base.textContent=valid.length+' gültige Stimmen';panel.append(base);
  for(const [code,label] of Object.entries(pollChoices)){
   const n=valid.filter(b=>b[key]===code).length,percent=valid.length?Math.round(100*n/valid.length):0;
   const row=document.createElement('div');row.className='poll-chart-row';
   const line=document.createElement('div');line.className='poll-chart-label';
   const name=document.createElement('span');name.textContent=label;
   const stat=document.createElement('strong');stat.textContent=n+' · '+percent+' %';line.append(name,stat);
   const bar=document.createElement('div');bar.className='poll-chart-track';bar.setAttribute('aria-hidden','true');
   const fill=document.createElement('div');fill.style.width=percent+'%';bar.append(fill);row.append(line,bar);panel.append(row);
  }
  return panel;
 }));
 cards.replaceChildren(...ballots.map(b=>{const el=document.createElement('article');el.className='poll-response';el.textContent=b.text;return el}));
 if(!ballots.length)cards.textContent='Noch keine freigegebenen Antworten.';
}
function renderPoll(data){
 const panel=$('#native-poll');if(!panel)return;
 const count=Number(data.count)||0;
 $('#poll-state').textContent=pollLabels[data.status]||'Status unbekannt';$('#poll-state').dataset.status=data.status;
 $('#poll-count').textContent=count+' '+(count===1?'Abgabe':'Abgaben');
 $('#poll-answer-form').hidden=data.status!=='open'||hasReceipt(data.round_id);
 $('#poll-wait').hidden=data.status==='reveal'||(data.status==='open'&&!hasReceipt(data.round_id));
 $('#poll-wait').textContent=data.status==='waiting'?'Die Abstimmung wird von der Präsentationsleitung geöffnet.':data.status==='closed'?'Die Antworten werden gleich gemeinsam freigegeben.':'Danke! Deine drei Antworten wurden übermittelt.';
 $('#poll-results').hidden=data.status!=='reveal';
 const cards=$('#poll-cards'),charts=$('#poll-charts');
 if(data.status==='reveal')drawPollResults(Array.isArray(data.answers)?data.answers:[],charts,cards);
 else{cards.replaceChildren();charts.replaceChildren();}
}
async function refreshPoll(epoch){
 const panel=$('#native-poll');if(!panel||epoch!==pollEpoch)return;
 try{
  const data=await pollRPC('catcrawl_poll_state');
  if(epoch!==pollEpoch||panel!==$('#native-poll'))return;
  if(!data||!pollLabels[data.status]||typeof data.round_id!=='string')throw new Error('Invalid poll');
  if(activePoll&&activePoll.round_id!==data.round_id){$('#poll-answer-form').reset();$('#poll-feedback').textContent=''}
  activePoll=data;renderPoll(data);$('#poll-connection').textContent='Live verbunden';
 }catch(e){
  if(epoch!==pollEpoch||panel!==$('#native-poll'))return;
  activePoll=null;$('#poll-state').textContent='Keine Verbindung';$('#poll-state').dataset.status='waiting';$('#poll-count').textContent='– Antworten';
  $('#poll-answer-form').hidden=true;$('#poll-results').hidden=true;$('#poll-cards').replaceChildren();$('#poll-charts').replaceChildren();$('#poll-wait').hidden=false;
  $('#poll-wait').textContent='Live-Abstimmung derzeit nicht erreichbar. Bitte auf die Präsentationsleitung warten.';
  $('#poll-connection').textContent='Verbindung wird erneut versucht';
 }finally{if(epoch===pollEpoch&&panel===$('#native-poll'))pollTimer=setTimeout(()=>refreshPoll(epoch),document.hidden?6000:2500)}
}
function initNativePoll(){
 clearTimeout(pollTimer);const epoch=++pollEpoch;activePoll=null;
 $('#poll-answer-form').onsubmit=async e=>{
  e.preventDefault();const p=activePoll,form=e.currentTarget,fields=new FormData(form),text=$('#poll-answer').value.trim(),button=$('#poll-send'),feedback=$('#poll-feedback');
  const oai=fields.get('oai'),google=fields.get('google');
  if(!p||p.status!=='open')return;
  if(!Object.hasOwn(pollChoices,oai)||!Object.hasOwn(pollChoices,google)||!text||text.length>590){feedback.textContent='Bitte alle drei Fragen beantworten.';return;}
  const answer='CC3|'+oai+'|'+google+'|'+text;
  button.disabled=true;feedback.textContent='Wird gesendet …';
  try{const accepted=await pollRPC('catcrawl_poll_submit',{p_round:p.round_id,p_browser:pollBrowser,p_answer:answer});if(accepted!==true)throw new Error('Poll submission not accepted');markReceipt(p.round_id);if(epoch===pollEpoch&&button.isConnected){form.reset();feedback.textContent='Alle Antworten gespeichert.';if(activePoll)renderPoll(activePoll)}}
  catch(e){if(button.isConnected)feedback.textContent='Nicht gesendet. Bitte erneut versuchen, solange die Abstimmung offen ist.'}
  finally{if(button.isConnected)button.disabled=false}
 };
 refreshPoll(epoch);
}
let presenterToken=null,presenterState=null,presenterTimer=null,presenterBusy=false,presenterEpoch=0;
function presenterNotice(msg){$('#presenter-notice').textContent=msg}
function presenterLoggedOut(message=''){
 presenterEpoch++;clearTimeout(presenterTimer);presenterToken=null;presenterState=null;presenterBusy=false;
 $('#presenter-login').hidden=false;$('#presenter-console').hidden=true;$('#presenter-answers').replaceChildren();presenterNotice(message);
}
function drawPresenter(s){
 if(!s||!Array.isArray(s.responses)||!pollLabels[s.status])throw new Error('Invalid presenter state');
 presenterState=s;$('#presenter-phase').textContent='Phase '+s.phase;$('#presenter-crawl-status').textContent=s.phase===3||s.phase===2&&s.crawl_unlocked===true?'Freigegeben':'Gesperrt';$('#presenter-poll-status').textContent=pollLabels[s.status];
 $('#presenter-total').textContent=s.responses.length+' eingegangen · '+s.responses.filter(r=>r.visible).length+' sichtbar bei Reveal';
 $$('[data-presenter-action=phase]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.value)===s.phase)));
 $$('[data-presenter-action=crawl]').forEach(b=>{b.disabled=s.phase!==2;b.setAttribute('aria-pressed',String(s.phase===2&&(b.dataset.value==='true')===(s.crawl_unlocked===true)))});
 $$('[data-presenter-action=status]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.value===s.status)));
 const list=$('#presenter-answers');
 list.replaceChildren(...s.responses.map(r=>{const el=document.createElement('article');el.className='presenter-response';const p=document.createElement('p');const b=decodeBallot(r.answer);p.textContent=b.oai?'OAI-SearchBot: '+pollChoices[b.oai]+'\nGoogle-Indexierung: '+pollChoices[b.google]+'\nVermutung: '+b.text:b.text;const btn=document.createElement('button');btn.className='outline';btn.type='button';btn.dataset.presenterAction=r.visible?'hide':'show';btn.dataset.value=r.id;btn.textContent=r.visible?'Ausblenden':'Freigeben';el.classList.toggle('moderated',!r.visible);el.append(p,btn);return el}));
 if(!s.responses.length)list.textContent='Noch keine Antworten.';
}
async function presenterRefresh(epoch){
 if(!isPresenterHash()||!presenterToken||epoch!==presenterEpoch)return;
 if(presenterBusy){presenterTimer=setTimeout(()=>presenterRefresh(epoch),2000);return}
 presenterBusy=true;
 try{const data=await pollRPC('catcrawl_presenter_state',{},presenterToken);if(epoch!==presenterEpoch)return;drawPresenter(data);presenterNotice('Live verbunden.')}
 catch(e){if(epoch!==presenterEpoch)return;if(e.status===401||e.status===403){presenterLoggedOut('Bitte erneut anmelden.');return}presenterNotice('Verbindung unterbrochen · erneuter Versuch folgt.')}
 finally{if(epoch===presenterEpoch){presenterBusy=false;presenterTimer=setTimeout(()=>presenterRefresh(epoch),2500)}}
}
function startPresenter(){
 document.title='CAT & CRAWL · Presenter Control';
 document.body.replaceChildren($('#presenter-template').content.cloneNode(true));
 $('#presenter-login').onsubmit=async e=>{
  e.preventDefault();const button=$('#presenter-signin'),pw=$('#presenter-password');button.disabled=true;presenterNotice('Anmeldung …');
  try{
   const auth=await pollRequest('/auth/v1/token?grant_type=password',{email:$('#presenter-email').value.trim(),password:pw.value});
   if(!auth.access_token)throw new Error('No token');
   const data=await pollRPC('catcrawl_presenter_state',{},auth.access_token);
   if(!isPresenterHash())return;
   presenterToken=auth.access_token;pw.value='';$('#presenter-login').hidden=true;$('#presenter-console').hidden=false;drawPresenter(data);presenterNotice('Live verbunden.');
   clearTimeout(presenterTimer);const epoch=++presenterEpoch;presenterTimer=setTimeout(()=>presenterRefresh(epoch),2500);
  }catch(e){presenterLoggedOut('Anmeldung nicht möglich. Prüfe Konto, Passwort, SQL-Einrichtung und Presenter-Berechtigung.')}
  finally{button.disabled=false;pw.value=''}
 };
 $('#presenter-logout').onclick=()=>presenterLoggedOut('Abgemeldet.');
 $('#presenter-console').addEventListener('click',async e=>{
  const b=e.target.closest('[data-presenter-action]');if(!isPresenterHash()||!b||!presenterToken||presenterBusy)return;
  const action=b.dataset.presenterAction,value=b.dataset.value||'',epoch=presenterEpoch;
  if(action==='reset'&&!confirm('Alle Antworten dieser Runde endgültig löschen und eine neue Runde beginnen?'))return;
  if(action==='status'&&value==='reveal'&&presenterState?.status!=='reveal'&&!confirm('Antworten jetzt für alle Teilnehmenden freigeben?'))return;
  presenterBusy=true;b.disabled=true;presenterNotice('Änderung wird gespeichert …');
  try{const data=await pollRPC('catcrawl_presenter_action',{p_action:action,p_value:value},presenterToken);if(epoch===presenterEpoch){drawPresenter(data);presenterNotice('Änderung gespeichert.')}}
  catch(err){if(epoch===presenterEpoch){if(err.status===401||err.status===403)presenterLoggedOut('Bitte erneut anmelden.');else presenterNotice('Änderung fehlgeschlagen. Bitte erneut versuchen.')}}
  finally{if(epoch===presenterEpoch){presenterBusy=false;b.disabled=false}}
 });
}

if(presenterMode)startPresenter();else{fromHash();route(state.tab,state.paths[state.tab],true);if(!localPreview)syncPhase();}

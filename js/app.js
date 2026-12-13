const B=BUSINESS,$=s=>document.querySelector(s);
const waNum=()=>{let n=B.whatsapp.replace(/\D/g,"");return n.startsWith("0")?B.countryCode+n.slice(1):n};
const wa=t=>`https://wa.me/${waNum()}?text=${encodeURIComponent(t)}`;
const bikeWa=m=>wa(`Hello ${B.name}, I'm interested in the ${m.name} (${m.brand} ${m.model}). Is it available?`);
const ph=l=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#1e293b"/><text x="400" y="255" fill="#94a3b8" font-family="sans-serif" font-size="28" text-anchor="middle">${l}</text></svg>`);
const img=(s,l,c="")=>`<img class="${c}" src="${s}" alt="${l}" loading="lazy" onerror="this.onerror=null;this.src='${ph(l+" - add image")}'">`;
const price=m=>m.price?B.currency+Number(m.price).toLocaleString():"Call for price";
const loc=()=>[B.address,B.state,B.country].filter(Boolean).join(", ");
const links=[["index.html","Home"],["about.html","About Us"],["motorcycles.html","Motorcycles"],["offers.html","Special Offers"],["contact.html","Contact Us"]];
const page=document.body.dataset.page;
const social=()=>Object.entries(B.social).filter(([,u])=>u).map(([k,u])=>`<a href="${u}" target="_blank" rel="noopener">${k[0].toUpperCase()+k.slice(1)}</a>`).join(" · ");

function card(m){return `<article class="card fade">${img(m.image,m.name)}<div class="in"><span class="badge ${m.status==="Sold"?"Sold":m.condition}">${m.status==="Sold"?"Sold":m.condition}</span>
<h3>${m.name}</h3><div class="meta">${m.brand} · ${m.model} · ${m.year}</div><div class="price">${price(m)}</div><p class="meta">${m.short}</p>
<div class="btns"><a class="btn sm" href="motorcycle-details.html?id=${m.id}">View Details</a><a class="btn sm wa" target="_blank" rel="noopener" href="${bikeWa(m)}">WhatsApp</a></div></div></article>`}
function offerCard(o){const m=MOTORCYCLES.find(x=>x.id===o.bikeId);const link=m?bikeWa(m):wa(`Hello ${B.name}, I'm interested in your special offer: ${o.title}`);
return `<article class="card fade">${img(o.image,o.title)}<div class="in"><h3>${o.title}</h3>${m?`<div class="meta">${m.name} · ${m.brand} ${m.model} · ${m.year}</div>`:""}
${o.discount?`<span class="badge">${o.discount}</span>`:""}${o.offerPrice?`<div class="price">${B.currency}${Number(o.offerPrice).toLocaleString()}</div>`:""}<p class="meta">${o.text}</p>
<div class="btns"><a class="btn sm wa" target="_blank" rel="noopener" href="${link}">WhatsApp Inquiry</a><a class="btn sm ghost" href="contact.html">Contact</a></div></div></article>`}
const head=(t,s)=>`<div class="page-head"><div class="wrap"><h1>${t}</h1><p>${s}</p></div></div>`;
const testi=()=>TESTIMONIALS.length?`<section><div class="wrap"><h2 class="title">What Our Customers Say</h2><div class="grid">${TESTIMONIALS.map(t=>`<div class="card fade"><div class="in"><p>“${t.text}”</p><strong>${t.name}</strong></div></div>`).join("")}</div></div></section>`:"";
const offersSec=n=>OFFERS.length?`<section class="dark"><div class="wrap"><h2 class="title">Special Offers</h2><div class="grid">${OFFERS.slice(0,n).map(offerCard).join("")}</div>${n<99?'<p style="margin-top:24px"><a class="btn ghost" href="offers.html">All Offers</a></p>':""}</div></section>`:"";

const views={
home:()=>`<div class="hero"><div class="wrap"><div><h1>Designed for the <em>Exceptional Ride</em></h1><p>${B.description.split(". ")[0]}.</p>
<div class="btns"><a class="btn" href="motorcycles.html">Explore Motorcycles ›</a><a class="btn ghost" href="contact.html">Contact Us</a></div></div>${img(IMAGES.hero,"Hero image","himg")}</div></div>
<div class="strip"><div class="wrap"><div class="in">${PERKS.map(k=>`<div><b>${k[0]}</b>${k[1]}</div>`).join("")}</div></div></div>
<section><div class="wrap"><h2 class="title">Choose Your Ride</h2><div class="cats">${CATEGORIES.map(c=>`<a class="cat fade" href="motorcycles.html?type=${c[0]}"><b>${c[1]}</b>${c[0]}</a>`).join("")}</div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="promo">${img(PROMO.image,"Promo")}<div><h2>${PROMO.title}</h2><a class="btn" href="${PROMO.link}">${PROMO.button} ›</a></div></div></div></section>
<section><div class="wrap"><h2 class="title">Featured Motorcycles</h2><div class="grid">${MOTORCYCLES.filter(m=>m.featured).map(card).join("")}</div></div></section>
<section class="dark"><div class="wrap"><h2 class="title">Why Choose Us</h2><div class="grid">${B.whyUs.map(w=>`<div class="feat fade"><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join("")}</div></div></section>
${offersSec(2)}${testi()}
<div class="cta"><h2>Ready for a closer look?</h2><a class="btn" target="_blank" rel="noopener" href="${wa("Hello "+B.name+", I'd like to visit your showroom.")}">Book a Visit</a></div>`,
about:()=>head("About Us",B.name)+`<section><div class="wrap split"><div><h2>Welcome to ${B.name}</h2><p>${B.description}</p></div>${img(IMAGES.about,"About us")}</div></section>
<section class="dark"><div class="wrap split"><div style="text-align:center">${img(IMAGES.owner,"Owner","avatar")}<h3>${B.owner}</h3><p class="sub">${B.ownerTitle}, ${B.name}</p></div>
<div><h2>Our Mission</h2><p style="margin-bottom:20px">${B.mission}</p><h2>Our Vision</h2><p>${B.vision}</p></div></div></section>
<section><div class="wrap"><h2>Why Choose Us</h2><br><div class="grid">${B.whyUs.map(w=>`<div class="feat fade"><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join("")}</div></div></section>`,
motorcycles:()=>head("Motorcycles","Browse our full catalogue")+`<section><div class="wrap"><div class="tools"><input id="q" placeholder="Search name, brand or model"><select id="c"><option value="">All conditions</option><option>New</option><option>Used</option></select><select id="t"><option value="">All types</option>${CATEGORIES.map(c=>`<option>${c[0]}</option>`).join("")}</select></div><div class="grid" id="list"></div></div></section>`,
details:()=>{const m=MOTORCYCLES.find(x=>x.id===new URLSearchParams(location.search).get("id"));
if(!m)return head("Motorcycle not found","")+`<section><div class="wrap"><a class="btn" href="motorcycles.html">Back to catalogue</a></div></section>`;
document.title=`${m.name} | ${B.name}`;const rel=MOTORCYCLES.filter(x=>x.id!==m.id).slice(0,3);
return head(m.name,`${m.brand} ${m.model}`)+`<section><div class="wrap split"><div><div id="big">${img(m.image,m.name,"main-img")}</div><div class="gal">${[m.image,...m.gallery].map(g=>img(g,m.name)).join("")}</div></div>
<div><span class="badge ${m.status==="Sold"?"Sold":m.condition}">${m.status}</span><div class="price" style="font-size:1.8rem;margin:8px 0">${price(m)}</div>
<dl><dt>Brand</dt><dd>${m.brand}</dd><dt>Model</dt><dd>${m.model}</dd><dt>Year</dt><dd>${m.year}</dd><dt>Engine</dt><dd>${m.engine}</dd><dt>Condition</dt><dd>${m.condition}</dd><dt>Colours</dt><dd>${m.colours.join(", ")}</dd><dt>Availability</dt><dd>${m.status}</dd></dl>
<p>${m.description}</p><br><div class="btns"><a class="btn wa" target="_blank" rel="noopener" href="${bikeWa(m)}">WhatsApp Inquiry</a><a class="btn ghost" href="motorcycles.html">All Motorcycles</a></div></div></div></section>
<section class="dark"><div class="wrap"><h2>Related Motorcycles</h2><br><div class="grid">${rel.map(card).join("")}</div></div></section>`},
offers:()=>head("Special Offers","Current promotions")+(OFFERS.length?`<section><div class="wrap"><div class="grid">${OFFERS.map(offerCard).join("")}</div></div></section>`:`<section><div class="wrap"><p>No offers at the moment. <a href="${wa("Hello "+B.name+", do you have any offers?")}" target="_blank">Ask us on WhatsApp</a>.</p></div></section>`),
contact:()=>head("Contact Us","We'd love to hear from you")+`<section><div class="wrap split"><div><h2>Get in touch</h2><br><dl><dt>Phone</dt><dd><a href="tel:${B.phone}">${B.phone}</a></dd><dt>Email</dt><dd><a href="mailto:${B.email}">${B.email}</a></dd><dt>Location</dt><dd>${loc()}</dd><dt>Social</dt><dd>${social()}</dd></dl>
<a class="btn wa" target="_blank" rel="noopener" href="${wa("Hello "+B.name+", I'd like to make an inquiry.")}">Chat on WhatsApp</a><br><br>${img(IMAGES.contact,"Contact","main-img")}</div>
<div><div class="note"><b>Demo form:</b> this form is not connected to a submission service. After validation, it opens WhatsApp with your message.</div>
<form id="f" novalidate><label for="n">Name</label><input id="n"><div class="err" id="en"></div><label for="p">Phone number</label><input id="p" type="tel"><div class="err" id="ep"></div><label for="m">Message</label><textarea id="m" rows="5"></textarea><div class="err" id="em"></div><br><button class="btn" type="submit">Send via WhatsApp</button></form></div></div>
<div class="wrap" style="margin-top:40px"><iframe title="Map" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(B.mapQuery)}&output=embed"></iframe></div></section>`};

function init(){
 const logo=`<a class="brand" href="index.html">${img(IMAGES.logo,"Logo")}<span>${B.name}</span></a>`;
 $("#hdr").innerHTML=`<div class="wrap bar">${logo}<button id="burger" aria-label="Menu">☰</button><nav id="nav">${links.map(l=>`<a href="${l[0]}" class="${l[0].startsWith(page)?"on":""}">${l[1]}</a>`).join("")}</nav><a class="btn sm" id="bv" target="_blank" rel="noopener" href="${wa("Hello "+B.name+", I'd like to book a showroom visit.")}">Book a Visit</a></div>`;
 $("#burger").onclick=()=>$("#nav").classList.toggle("open");
 $("#app").innerHTML=views[page]();
 $("#ftr").innerHTML=`<div class="wrap"><div class="fgrid"><div><h4>${B.name}</h4><p>${B.tagline}</p></div><div><h4>Links</h4><ul>${links.map(l=>`<li><a href="${l[0]}">${l[1]}</a></li>`).join("")}</ul></div>
 <div><h4>Contact</h4><ul><li>${B.phone}</li><li>${B.email}</li><li>${loc()}</li><li>${social()}</li></ul></div></div><div class="copy">© ${new Date().getFullYear()} ${B.name}. All rights reserved.</div></div>`;
 if(page==="motorcycles"){const u=new URLSearchParams(location.search).get("type");if(u)$("#t").value=u;const r=()=>{const q=$("#q").value.toLowerCase(),c=$("#c").value,t=$("#t").value;
  const l=MOTORCYCLES.filter(m=>(!c||m.condition===c)&&(!t||m.type===t)&&(m.name+m.brand+m.model).toLowerCase().includes(q));
  $("#list").innerHTML=l.length?l.map(card).join(""):"<p>No motorcycles match.</p>";obs()};$("#q").oninput=r;$("#c").onchange=r;$("#t").onchange=r;r()}
 if(page==="details")document.querySelectorAll(".gal img").forEach(t=>t.onclick=()=>{$("#big img").src=t.src});
 if(page==="contact")$("#f").onsubmit=e=>{e.preventDefault();let ok=true;
  const chk=(id,e2,t,msg)=>{const v=$("#"+id).value.trim();$("#"+e2).textContent=t(v)?"":msg;if(!t(v))ok=false;return v};
  const n=chk("n","en",v=>v.length>1,"Enter your name"),p=chk("p","ep",v=>/^[+\d][\d\s-]{6,}$/.test(v),"Enter a valid phone number"),m=chk("m","em",v=>v.length>4,"Enter a message");
  if(ok)window.open(wa(`Hello ${B.name}, I'm ${n} (${p}). ${m}`),"_blank")};
 obs()}
function obs(){const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("show")),{threshold:.1});document.querySelectorAll(".fade").forEach(el=>o.observe(el))}
init();

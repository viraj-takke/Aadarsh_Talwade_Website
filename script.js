const fallbackContent = {
  site:{name:"आदर्श तळवडे ग्रामस्थ मंडळ",subtitle:"ग्रामस्थ मंडळ",whatsappNumber:"918692914030",email:"virajtakke24@gmail.com",nav:{}},
  hero:{image:"assets/talwade-hero.jpg",stats:[]},about:{paragraphs:[],values:[]},activities:{items:[]},events:{items:[]},gallery:{items:[]},committee:{members:[]},
  finance:{incomeCategories:[],ledger:[],chart:[],chartLabels:[]},birthday:{members:[]},join:{},registration:{options:[]},footer:{}
};
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[character]));
const mediaURL = value => {
  const url=String(value||"").trim();
  if (/^(https?:\/\/|assets\/|\.\/)/i.test(url)) return escapeHTML(url);
  return "";
};
const marathiNumber = value => new Intl.NumberFormat("en-IN").format(Number(value)||0).replace(/[0-9]/g,d=>"०१२३४५६७८९"[Number(d)]);
const rupees = value => `₹ ${marathiNumber(value)}`;
const kicker = (label, right="") => `<div class="section-kicker">${escapeHTML(label)} <span>${escapeHTML(right)}</span></div>`;
const sectionTitle = (line1,line2) => `<h2>${escapeHTML(line1)}<br><em>${escapeHTML(line2)}</em></h2>`;

async function loadContent(){
  try{const response=await fetch("content.json",{cache:"no-store"});if(response.ok)return await response.json();}catch(error){console.info("नमुना माहिती वापरत आहोत.",error)}
  return fallbackContent;
}

function renderRegistration(content){
  const r=content.registration;
  document.querySelector("#reg-title").textContent=r.title;
  document.querySelector("#reg-required").textContent=r.requiredHint;
  document.querySelector("#reg-name-label").textContent=r.nameLabel;
  document.querySelector('input[name="पूर्ण नाव"]').placeholder=r.namePlaceholder;
  document.querySelector("#reg-phone-label").textContent=r.phoneLabel;
  document.querySelector('input[name="मोबाईल क्रमांक"]').placeholder=r.phonePlaceholder;
  document.querySelector("#reg-birth-label").textContent=r.birthLabel;
  document.querySelector("#reg-address-label").textContent=r.addressLabel;
  document.querySelector('input[name="पत्ता"]').placeholder=r.addressPlaceholder;
  document.querySelector("#reg-interest-label").textContent=r.interestLabel;
  const select=document.querySelector('select[name="सहभाग"]');
  select.innerHTML=`<option id="reg-select-placeholder" value="" disabled selected>${escapeHTML(r.selectPlaceholder)}</option>${r.options.map(option=>`<option>${escapeHTML(option)}</option>`).join("")}`;
  document.querySelector("#reg-submit-label").textContent=r.submitLabel;
  document.querySelector("#reg-privacy-note").textContent=r.privacyNote;
}

function renderSite(content){
  const {site,hero,about,activities,events,gallery,committee,finance,birthday,join,footer}=content;
  document.title=site.name;
  document.querySelector('meta[name="description"]').content=about.paragraphs.join(" ").slice(0,155);
  document.querySelector("#site-name").textContent=site.name;
  document.querySelector("#site-subtitle").textContent=site.subtitle;
  document.querySelector("#announcement-text").textContent=site.announcement;
  document.querySelector("#announcement-link").textContent=site.announcementLinkLabel;
  for(const key of ["about","activities","events","gallery","reports","join"])document.querySelector(`#nav-${key}`).textContent=site.nav[key];

  document.querySelector("#hero-image").style.backgroundImage=`url("${mediaURL(hero.image)}")`;
  document.querySelector("#hero-content").innerHTML=`<div class="eyebrow"><span></span>${escapeHTML(hero.eyebrow)}</div><h1>${escapeHTML(hero.titleLine1)}<br><em>${escapeHTML(hero.titleLine2)}</em></h1><p>${escapeHTML(hero.body)}</p><div class="hero-actions"><a class="button button-light" href="#about">${escapeHTML(hero.primaryLabel)} <span>→</span></a><a class="text-link" href="#activities"><span class="play">▶</span> ${escapeHTML(hero.secondaryLabel)}</a></div>`;
  document.querySelector("#hero-note").innerHTML=`<span class="note-line"></span><span>${escapeHTML(hero.note)}</span>`;
  document.querySelector("#hero-stats").innerHTML=hero.stats.map(stat=>`<div><strong>${escapeHTML(stat.value)}</strong><span>${escapeHTML(stat.label)}</span></div>`).join("");

  document.querySelector("#about-content").innerHTML=`${kicker(about.kicker)}<div class="intro-grid"><div>${sectionTitle(about.titleLine1,about.titleLine2)}</div><div class="intro-copy">${about.paragraphs.map(text=>`<p>${escapeHTML(text)}</p>`).join("")}<a class="under-link" href="#committee">${escapeHTML(about.linkLabel)} <span>↗</span></a></div></div><div class="values">${about.values.map(value=>`<div class="value"><span class="value-icon">${escapeHTML(value.icon)}</span><div><strong>${escapeHTML(value.title)}</strong><small>${escapeHTML(value.description)}</small></div></div>`).join("")}</div>`;

  document.querySelector("#activities-content").innerHTML=`${kicker(activities.kicker)}<div class="section-heading">${sectionTitle(activities.titleLine1,activities.titleLine2)}<a class="under-link" href="#events">${escapeHTML(activities.linkLabel)} <span>↗</span></a></div><div class="activity-grid">${activities.items.map((item,index)=>`<article class="activity-card ${index===0?"large":""}"><img src="${mediaURL(item.image)}" alt="${escapeHTML(item.alt)}"><div class="card-shade"></div><div class="activity-number">${marathiNumber(index+1).padStart(2,"०")}</div><div class="activity-info"><span>${escapeHTML(item.category)}</span><h3>${escapeHTML(item.title)}<br>${escapeHTML(item.subtitle)}</h3><a href="#events" aria-label="${escapeHTML(item.category)}">↗</a></div></article>`).join("")}</div>`;

  document.querySelector("#events-content").innerHTML=`${kicker(events.kicker)}<div class="section-heading">${sectionTitle(events.titleLine1,events.titleLine2)}<span class="event-caption">${escapeHTML(events.caption)}</span></div><div class="event-layout"><div class="event-list">${events.items.map(item=>`<article class="event-item"><div class="event-date"><strong>${escapeHTML(item.day)}</strong><small>${escapeHTML(item.month)}</small></div><div class="event-details"><span>${escapeHTML(item.type)}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.detail)}</p></div><a class="event-arrow" href="#join" aria-label="${escapeHTML(events.joinLabel)}">↗</a></article>`).join("")}</div><aside class="event-aside"><div class="aside-leaf">❋</div><p>“${escapeHTML(events.quote)}”</p><span>${escapeHTML(events.attribution)}</span><a href="#join">${escapeHTML(events.joinLabel)} <b>↗</b></a></aside></div>`;

  const galleryItems=gallery.items;
  document.querySelector("#gallery-content").innerHTML=`${kicker(gallery.kicker)}<div class="section-heading">${sectionTitle(gallery.titleLine1,gallery.titleLine2)}<button class="under-link gallery-more" id="gallery-next">${escapeHTML(gallery.moreLabel)} <span>↗</span></button></div><div class="gallery-grid" id="gallery-grid">${galleryItems.map((item,index)=>`<button class="gallery-item ${index===0?"gallery-feature":""} ${item.type==="video"?"gallery-video":""}" data-type="${escapeHTML(item.type)}" data-full="${mediaURL(item.url)}"><img src="${mediaURL(item.thumbnail)}" alt="${escapeHTML(item.alt)}"><span>${escapeHTML(item.caption)}</span><i>${item.type==="video"?"▶":"↗"}</i></button>`).join("")}</div>`;

  document.querySelector("#committee-content").innerHTML=`${kicker(committee.kicker,committee.term)}<div class="section-heading">${sectionTitle(committee.titleLine1,committee.titleLine2)}<p class="event-caption">${escapeHTML(committee.caption)}</p></div><div class="committee-grid">${committee.members.map(member=>`<article class="member-card"><div class="member-avatar" aria-hidden="true">${escapeHTML(member.symbol)}</div><h3>${escapeHTML(member.name)}</h3><p>${escapeHTML(member.role)}</p><a href="https://wa.me/${encodeURIComponent(member.phone)}" target="_blank" rel="noopener">${escapeHTML(committee.contactLabel)} ↗</a></article>`).join("")}</div>`;

  const income=finance.ledger.reduce((total,row)=>total+(Number(row.income)||0),0);
  const expenses=finance.ledger.reduce((total,row)=>total+(Number(row.expense)||0),0);
  const categoryTotal=finance.incomeCategories.reduce((total,category)=>total+(Number(category.amount)||0),0);
  const maxChart=Math.max(...finance.chart,1);
  document.querySelector("#reports-content").innerHTML=`<div class="reports-copy">${kicker(finance.kicker,finance.year)}${sectionTitle(finance.titleLine1,finance.titleLine2)}<p>${escapeHTML(finance.intro)}</p><a class="button button-dark" href="reports.html">${escapeHTML(finance.reportLink)} <span>↗</span></a><small class="demo-disclaimer">${escapeHTML(finance.note)}</small></div><div class="report-panel"><div class="report-head"><span>${escapeHTML(finance.yearPrefix)} ${escapeHTML(finance.year)}</span><span class="live-dot">● ${escapeHTML(finance.currentLabel)}</span></div><div class="report-total"><small>${escapeHTML(finance.incomeTotalLabel)}</small><strong>${rupees(income)}</strong></div><div class="progress-track"><span style="width:${categoryTotal?Math.min(100,income/categoryTotal*100):0}%"></span></div><div class="report-breakdown">${finance.incomeCategories.map((category,index)=>`<div><span><i class="${index%2?"dot-gold":"dot-green"}"></i> ${escapeHTML(category.label)}</span><strong>${rupees(category.amount)}</strong></div>`).join("")}</div><div class="report-divider"></div><div class="report-expense"><div><span>${escapeHTML(finance.expenseLabel)}</span><strong>${rupees(expenses)}</strong></div><div class="report-chart">${finance.chart.map((value,index)=>`<span class="${index===finance.chart.length-2?"current":""}" style="height:${Math.max(0,Math.min(100,Number(value)/maxChart*100))}%"></span>`).join("")}</div><div class="chart-labels">${finance.chartLabels.map(label=>`<span>${escapeHTML(label)}</span>`).join("")}</div></div><a class="report-link" href="reports.html">${escapeHTML(finance.detailLink)} <span>→</span></a></div>`;

  const today=new Date();const todayKey=`${String(today.getDate()).padStart(2,"0")}-${String(today.getMonth()+1).padStart(2,"0")}`;
  const birthdayMembers=birthday.members.filter(member=>member.day===todayKey);
  const wish=birthdayMembers.length?`आज ${birthdayMembers.map(member=>member.name).join(", ")} यांचा वाढदिवस आहे. आनंदाचा दिवस उत्साहात साजरा करूया!`:birthday.message;
  document.querySelector("#birthday-content").innerHTML=`<div class="birthday-icon">✳</div><div><div class="section-kicker">${escapeHTML(birthday.kicker)}</div><h2>${escapeHTML(birthday.titleLine1)} <em>${escapeHTML(birthday.titleLine2)}</em></h2><p>${escapeHTML(wish)}</p></div><a class="button button-light" id="birthday-share" href="https://wa.me/?text=${encodeURIComponent(`आदर्श तळवडे ग्रामस्थ मंडळातर्फे ${wish}`)}">${escapeHTML(birthday.button)} <span>↗</span></a>`;

  document.querySelector("#join-content").innerHTML=`<div class="section-kicker">${escapeHTML(join.kicker)}</div>${sectionTitle(join.titleLine1,join.titleLine2)}<p>${escapeHTML(join.body)}</p><a class="whatsapp-button" href="https://wa.me/${encodeURIComponent(site.whatsappNumber)}?text=${encodeURIComponent("नमस्कार, मला आदर्श तळवडे ग्रामस्थ मंडळाच्या उपक्रमांविषयी माहिती हवी आहे.")}" target="_blank" rel="noopener"><span class="wa-mark">◉</span><span>${escapeHTML(join.whatsappLabel)}<small>${escapeHTML(join.whatsappHint)}</small></span><b>↗</b></a>`;
  document.querySelector("#footer-brand").textContent=site.name;
  document.querySelector("#footer-subtitle").textContent=site.subtitle;
  document.querySelector("#footer-tagline").innerHTML=escapeHTML(footer.tagline).replace(/\n/g,"<br>");
  const email=document.querySelector("#footer-email");email.href=`mailto:${encodeURIComponent(site.email)}`;email.innerHTML=`${escapeHTML(site.email)} <span>↗</span>`;
  document.querySelector("#copyright").textContent=`© ${site.copyrightYear} ${site.name}`;
  document.querySelector("#footer-signature").innerHTML=`${escapeHTML(footer.signature)} <b>❋</b>`;
  renderRegistration(content);
  wireInteractions();
}

function wireInteractions(){
  const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
  menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open))});
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false")}));
  const lightbox=document.querySelector("#lightbox");
  function openItem(item){const image=lightbox.querySelector("img"),video=lightbox.querySelector("video");if(item.dataset.type==="video"){image.hidden=true;video.hidden=false;video.src=item.dataset.full;video.play().catch(()=>{})}else{video.pause();video.removeAttribute("src");video.load();video.hidden=true;image.hidden=false;image.src=item.dataset.full;image.alt=item.querySelector("img").alt}lightbox.showModal()}
  document.querySelectorAll(".gallery-item").forEach(item=>item.addEventListener("click",()=>openItem(item)));
  lightbox.querySelector(".lightbox-close").addEventListener("click",()=>lightbox.close());lightbox.addEventListener("click",event=>{if(event.target===lightbox)lightbox.close()});
  lightbox.addEventListener("close",()=>{const video=lightbox.querySelector("video");video.pause();video.removeAttribute("src");video.load()});
  document.querySelector("#gallery-next").addEventListener("click",()=>{const grid=document.querySelector("#gallery-grid");const first=grid.firstElementChild;if(!first)return;grid.append(first.cloneNode(true));first.remove();grid.querySelectorAll(".gallery-item").forEach(item=>item.onclick=()=>openItem(item))});
}

loadContent().then(renderSite).catch(error=>console.error("साइटची माहिती दाखवता आली नाही.",error));

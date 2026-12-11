const htmlEscape = value => String(value ?? "").replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[character]));
const digitsMr = value => new Intl.NumberFormat("en-IN").format(Number(value)||0).replace(/[0-9]/g,d=>"०१२३४५६७८९"[Number(d)]);
const rupeesMr = value => `₹ ${digitsMr(value)}`;
fetch("content.json",{cache:"no-store"}).then(response=>{if(!response.ok)throw new Error("माहिती मिळाली नाही");return response.json()}).then(data=>{
  const {site,finance,footer}=data;
  document.title=`${finance.ledgerTitle} | ${site.name}`;
  document.querySelector("#report-announcement").textContent=site.announcement;
  document.querySelector("#report-brand").textContent=site.name;
  document.querySelector("#report-subtitle").textContent=site.subtitle;
  document.querySelector("#report-copyright").textContent=`© ${site.copyrightYear} ${site.name}`;
  document.querySelector("#report-signature").innerHTML=`${htmlEscape(footer.signature)} <b>❋</b>`;
  const income=finance.ledger.reduce((sum,row)=>sum+(Number(row.income)||0),0);
  const expense=finance.ledger.reduce((sum,row)=>sum+(Number(row.expense)||0),0);
  const rows=finance.ledger.map(row=>`<tr><td>${htmlEscape(row.date)}</td><td>${htmlEscape(row.description)}</td><td>${row.income?rupeesMr(row.income):"—"}</td><td>${row.expense?rupeesMr(row.expense):"—"}</td></tr>`).join("");
  document.querySelector("#report-page").innerHTML=`<div class="section-kicker">${htmlEscape(finance.yearPrefix)} ${htmlEscape(finance.year)}</div><h1>${htmlEscape(finance.ledgerTitle)}</h1><p>${htmlEscape(finance.ledgerIntro)}</p><div class="report-table-wrap"><table class="report-table"><thead><tr><th>${htmlEscape(finance.dateHeader)}</th><th>${htmlEscape(finance.descriptionHeader)}</th><th>${htmlEscape(finance.incomeHeader)}</th><th>${htmlEscape(finance.expenseHeader)}</th></tr></thead><tbody>${rows}<tr><td><strong>${htmlEscape(finance.totalLabel)}</strong></td><td></td><td><strong>${rupeesMr(income)}</strong></td><td><strong>${rupeesMr(expense)}</strong></td></tr></tbody></table></div><div class="report-callout">${htmlEscape(finance.ledgerNote)}</div><p class="report-note">${htmlEscape(finance.treasurerNote)}</p><a class="under-link" href="index.html#reports">मुख्यपृष्ठावर परत जा <span>↗</span></a>`;
}).catch(error=>{document.querySelector("#report-page").textContent="आर्थिक अहवाल लोड करता आला नाही. कृपया नंतर पुन्हा प्रयत्न करा.";console.error(error)});

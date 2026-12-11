const connectForm=document.querySelector("#connect-form");
const editorForm=document.querySelector("#editor-form");
const editorPanel=document.querySelector("#editor-panel");
const editorSections=document.querySelector("#editor-sections");
const statusBox=document.querySelector("#status");
const localEditButton=document.querySelector("#local-edit");
let session=null,contentData=null,fileSha=null;
const localMode=["localhost","127.0.0.1"].includes(location.hostname);
if(!localMode)localEditButton.hidden=true;

const sections=[
  {id:"site",title:"संकेतस्थळाचे नाव, घोषणा आणि मेनू"},
  {id:"hero",title:"मुख्य बॅनर आणि आकडे"},
  {id:"about",title:"मंडळाविषयी आणि मूल्ये"},
  {id:"activities",title:"गावविकास उपक्रम"},
  {id:"events",title:"कार्यक्रम आणि घोषणा फलक"},
  {id:"gallery",title:"छायाचित्रे आणि व्हिडिओ"},
  {id:"committee",title:"कार्यकारिणी सदस्य"},
  {id:"finance",title:"जमा-खर्च आणि अहवाल"},
  {id:"birthday",title:"वाढदिवसाच्या शुभेच्छा"},
  {id:"join",title:"सभासद आवाहन आणि संपर्क"},
  {id:"registration",title:"सभासद नोंदणी फॉर्म"},
  {id:"footer",title:"पादलेख"}
];
const scalarFields=[
  ["site","name","मंडळाचे नाव"],["site","subtitle","उपशीर्षक"],["site","copyrightYear","कॉपीराइट वर्ष"],["site","announcement","वरची जाहीर सूचना"],["site","announcementLinkLabel","सूचनेची लिंक"],["site","whatsappNumber","WhatsApp क्रमांक (देश कोडासह)"],["site","email","संपर्क ईमेल"],
  ["site.nav","about","मेनू: मंडळाविषयी"],["site.nav","activities","मेनू: उपक्रम"],["site.nav","events","मेनू: कार्यक्रम"],["site.nav","gallery","मेनू: गॅलरी"],["site.nav","reports","मेनू: आर्थिक अहवाल"],["site.nav","join","मेनू: सभासद व्हा"],
  ["hero","image","बॅनर छायाचित्राचा पत्ता"],["hero","eyebrow","बॅनरवरील छोटी ओळ"],["hero","titleLine1","बॅनर शीर्षक: पहिली ओळ"],["hero","titleLine2","बॅनर शीर्षक: दुसरी ओळ"],["hero","body","बॅनरचा परिचय", "textarea"],["hero","primaryLabel","मुख्य बटण"],["hero","secondaryLabel","दुसरे बटण"],["hero","note","बॅनर बाजूची ओळ"],
  ["about","kicker","विभागाची छोटी ओळ"],["about","titleLine1","शीर्षक: पहिली ओळ"],["about","titleLine2","शीर्षक: दुसरी ओळ"],["about","linkLabel","कार्यकारिणी लिंक"],
  ["activities","kicker","विभागाची छोटी ओळ"],["activities","titleLine1","शीर्षक: पहिली ओळ"],["activities","titleLine2","शीर्षक: दुसरी ओळ"],["activities","linkLabel","उपक्रम लिंक"],
  ["events","kicker","विभागाची छोटी ओळ"],["events","titleLine1","शीर्षक: पहिली ओळ"],["events","titleLine2","शीर्षक: दुसरी ओळ"],["events","caption","शीर्षकाजवळची ओळ"],["events","quote","बाजूचा संदेश", "textarea"],["events","attribution","संदेशाखालील श्रेय"],["events","joinLabel","सहभाग लिंक"],
  ["gallery","kicker","विभागाची छोटी ओळ"],["gallery","titleLine1","शीर्षक: पहिली ओळ"],["gallery","titleLine2","शीर्षक: दुसरी ओळ"],["gallery","moreLabel","गॅलरी बटण"],
  ["committee","kicker","विभागाची छोटी ओळ"],["committee","term","कार्यकाळ"],["committee","titleLine1","शीर्षक: पहिली ओळ"],["committee","titleLine2","शीर्षक: दुसरी ओळ"],["committee","caption","शीर्षकाजवळची ओळ"],["committee","contactLabel","संपर्क बटण"],
  ["finance","kicker","विभागाची छोटी ओळ"],["finance","year","आर्थिक वर्ष"],["finance","yearPrefix","वर्षापूर्वीचा मजकूर"],["finance","currentLabel","अद्ययावत खूण"],["finance","incomeTotalLabel","जमा एकूण खूण"],["finance","titleLine1","शीर्षक: पहिली ओळ"],["finance","titleLine2","शीर्षक: दुसरी ओळ"],["finance","intro","अहवालाचा परिचय", "textarea"],["finance","expenseLabel","खर्चाचा प्रकार"],["finance","reportLink","अहवाल बटण"],["finance","detailLink","सविस्तर अहवाल लिंक"],["finance","note","आकड्यांखालील नोंद", "textarea"],["finance","ledgerTitle","तपशील पानाचे शीर्षक"],["finance","ledgerIntro","तपशील पानाचा परिचय", "textarea"],["finance","ledgerNote","तपशील पानाची सूचना", "textarea"],["finance","dateHeader","तपशील तक्त्यातील दिनांक खूण"],["finance","descriptionHeader","तपशील तक्त्यातील माहिती खूण"],["finance","incomeHeader","तक्त्यातील जमा खूण"],["finance","expenseHeader","तक्त्यातील खर्च खूण"],["finance","totalLabel","तक्त्यातील एकूण खूण"],["finance","treasurerNote","तक्त्याखालील मजकूर", "textarea"],
  ["birthday","kicker","विभागाची छोटी ओळ"],["birthday","titleLine1","शीर्षक: पहिली ओळ"],["birthday","titleLine2","शीर्षक: दुसरी ओळ"],["birthday","message","दैनंदिन शुभेच्छा संदेश", "textarea"],["birthday","button","शुभेच्छा बटण"],
  ["join","kicker","विभागाची छोटी ओळ"],["join","titleLine1","शीर्षक: पहिली ओळ"],["join","titleLine2","शीर्षक: दुसरी ओळ"],["join","body","आवाहनाचा मजकूर", "textarea"],["join","whatsappLabel","WhatsApp बटणाचा मजकूर"],["join","whatsappHint","WhatsApp बटणाखालील ओळ"],
  ["registration","title","फॉर्मचे शीर्षक"],["registration","requiredHint","आवश्यक माहिती सूचना"],["registration","nameLabel","नावाची खूण"],["registration","namePlaceholder","नावासाठी उदाहरण"],["registration","phoneLabel","मोबाईलची खूण"],["registration","phonePlaceholder","मोबाईलसाठी उदाहरण"],["registration","birthLabel","जन्मतारखेची खूण"],["registration","addressLabel","पत्त्याची खूण"],["registration","addressPlaceholder","पत्त्यासाठी उदाहरण"],["registration","interestLabel","सहभाग प्रश्न"],["registration","selectPlaceholder","पर्याय निवडण्याची सूचना"],["registration","submitLabel","पाठवण्याचे बटण"],["registration","privacyNote","गोपनीयतेची सूचना", "textarea"],
  ["footer","tagline","पादलेखातील मजकूर", "textarea"],["footer","signature","पादलेखातील ब्रीदवाक्य"]
];
const collections=[
  {path:"hero.stats",title:"मुख्य बॅनरवरील आकडे",fields:[["value","आकडा"],["label","आकड्याखालील मजकूर"]],blank:{value:"",label:""}},
  {path:"about.paragraphs",title:"मंडळाविषयी परिच्छेद",fields:[["text","परिच्छेद","textarea"]],blank:""},
  {path:"about.values",title:"मंडळाची मूल्ये",fields:[["icon","चिन्ह"],["title","मूल्याचे नाव"],["description","लहान वर्णन"]],blank:{icon:"❋",title:"",description:""}},
  {path:"activities.items",title:"उपक्रमांची यादी",fields:[["category","उपक्रम प्रकार"],["title","शीर्षकाची पहिली ओळ"],["subtitle","शीर्षकाची दुसरी ओळ"],["image","छायाचित्राचा पत्ता"],["alt","छायाचित्राचे वर्णन"]],blank:{category:"",title:"",subtitle:"",image:"",alt:""}},
  {path:"events.items",title:"कार्यक्रमांची यादी",fields:[["day","दिनांक"],["month","महिना"],["type","कार्यक्रमाचा प्रकार"],["title","कार्यक्रमाचे नाव"],["detail","वेळ आणि ठिकाण"]],blank:{day:"",month:"",type:"",title:"",detail:""}},
  {path:"gallery.items",title:"गॅलरीतील फोटो आणि व्हिडिओ",fields:[["type","माध्यम प्रकार","select"],["thumbnail","लघुप्रतिमेचा पत्ता"],["url","मूळ फोटो किंवा व्हिडिओ पत्ता"],["alt","पर्यायी वर्णन"],["caption","फोटो किंवा व्हिडिओचे शीर्षक"]],blank:{type:"photo",thumbnail:"",url:"",alt:"",caption:""}},
  {path:"committee.members",title:"कार्यकारिणी सदस्यांची यादी",fields:[["name","सदस्याचे नाव"],["role","जबाबदारी"],["phone","WhatsApp क्रमांक"],["symbol","छायाचित्राऐवजी दिसणारे अक्षर"]],blank:{name:"",role:"",phone:"",symbol:""}},
  {path:"finance.incomeCategories",title:"जमा निधीचे प्रकार",fields:[["label","वर्गवारी"],["amount","रक्कम","number"]],blank:{label:"",amount:0}},
  {path:"finance.chart",title:"आठ स्तंभांच्या आलेखाची उंची (० ते १००)",fields:[["value","आलेख उंची","number"]],blank:30},
  {path:"finance.chartLabels",title:"आलेखाखालील नावे",fields:[["value","महिना / टप्पा"]],blank:""},
  {path:"finance.ledger",title:"जमा-खर्चाच्या नोंदी",fields:[["date","दिनांक"],["description","तपशील"],["income","जमा रक्कम","number"],["expense","खर्च रक्कम","number"]],blank:{date:"",description:"",income:0,expense:0}},
  {path:"birthday.members",title:"वाढदिवस असलेले सभासद",fields:[["name","नाव"],["day","तारीख (DD-MM)"]],blank:{name:"",day:""}},
  {path:"registration.options",title:"नोंदणीतील सहभागी होण्याचे पर्याय",fields:[["value","पर्याय"]],blank:""}
];

const setStatus=(message,kind="")=>{statusBox.textContent=message;statusBox.className=`status ${kind}`};
const safe=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const getPath=(object,path)=>path.split(".").reduce((value,key)=>value?.[key],object);
const setPath=(object,path,value)=>{const keys=path.split("."),last=keys.pop();const parent=keys.reduce((target,key)=>target[key],object);parent[last]=value};
const inputId=(path,key="")=>`f-${`${path}-${key}`.replace(/[^a-zA-Z0-9_-]/g,"-")}`;
const fieldControl=(path,key,label,type,value,idKey=key)=>{
  const id=inputId(path,idKey),isTextarea=type==="textarea";
  let input;
  if(type==="select")input=`<select id="${id}" data-path="${path}" data-key="${key}"><option value="photo" ${value==="photo"?"selected":""}>छायाचित्र</option><option value="video" ${value==="video"?"selected":""}>व्हिडिओ</option></select>`;
  else if(isTextarea)input=`<textarea id="${id}" data-path="${path}" data-key="${key}" rows="3">${safe(value)}</textarea>`;
  else input=`<input id="${id}" data-path="${path}" data-key="${key}" type="${type==="number"?"number":"text"}" ${type==="number"?'min="0" step="1"':''} value="${safe(value)}">`;
  return `<label class="cms-field" for="${id}"><span>${safe(label)}</span>${input}</label>`;
};

function renderCollection(collection){
  const entries=getPath(contentData,collection.path)||[];
  const cards=entries.map((entry,index)=>{
    const inputs=collection.fields.map(([key,label,type])=>fieldControl(collection.path,key,label,type||"text",typeof entry==="object"?entry[key]:entry,`${index}-${key}`)).join("");
    return `<article class="collection-card" data-collection="${collection.path}" data-index="${index}"><div class="collection-head"><strong>${safe(collection.title)} ${String(index+1).padStart(2,"०")}</strong><button class="remove-item" type="button" data-remove="${collection.path}" data-index="${index}">काढून टाका ×</button></div><div class="collection-fields">${inputs}</div></article>`;
  }).join("");
  return `<div class="collection-block"><div class="collection-title"><div><h4>${safe(collection.title)}</h4><small>${entries.length} नोंदी</small></div><button type="button" class="button secondary" data-add="${collection.path}">＋ नोंद जोडा</button></div><div class="collection-list" data-list="${collection.path}">${cards}</div></div>`;
}

function renderEditor(){
  editorSections.innerHTML=sections.map((section,index)=>{
    const scalars=scalarFields.filter(([group])=>group===section.id||group.startsWith(`${section.id}.`)).map(([group,key,label,type])=>fieldControl(group,key,label,type||"text",getPath(contentData,`${group}.${key}`))).join("");
    const lists=collections.filter(collection=>collection.path.startsWith(`${section.id}.`)).map(renderCollection).join("");
    return `<details class="cms-section" ${index<2?"open":""}><summary>${safe(section.title)}<span>＋</span></summary><div class="cms-section-body">${scalars?`<div class="scalar-grid">${scalars}</div>`:""}${lists}</div></details>`;
  }).join("");
}

localEditButton.addEventListener("click",async()=>{
  if(!localMode){setStatus("प्रकाशित संकेतस्थळावर संपादनासाठी GitHub repository जोडा.","error");return}
  localEditButton.disabled=true;setStatus("या संगणकातील content.json उघडत आहोत…");
  try{const response=await fetch("content.json",{cache:"no-store"});if(!response.ok)throw new Error("content.json फाइल सापडली नाही.");contentData=await response.json();session={mode:"local"};fileSha=null;renderEditor();editorPanel.hidden=false;document.querySelector("#editor-description").textContent="प्रत्येक विभाग उघडून स्थानिक संकेतस्थळातील माहिती संपादित करा.";document.querySelector("#save-help-text").textContent="जतन केल्यावर बदल या फोल्डरमधील content.json मध्ये लिहिले जातील. मुख्यपृष्ठ refresh करून ते पाहा.";setStatus("स्थानिक संपादन सुरू आहे. जतन केल्यावर बदल याच फोल्डरमधील content.json मध्ये लिहिले जातील.","success");editorPanel.scrollIntoView({behavior:"smooth",block:"start"})}
  catch(error){setStatus(error.message||"स्थानिक माहिती उघडता आली नाही.","error")}finally{localEditButton.disabled=false}
});

function collectEditor(){
  const updated=JSON.parse(JSON.stringify(contentData));
  editorSections.querySelectorAll("[data-path][data-key]").forEach(input=>{
    const path=input.dataset.path,key=input.dataset.key;
    const card=input.closest(".collection-card");
    if(!card){const current=getPath(updated,path);if(current!==undefined)setPath(updated,`${path}.${key}`,input.type==="number"?Number(input.value):input.value.trim());return}
    const list=getPath(updated,path),index=Number(card.dataset.index),entry=list[index];
    if(typeof entry==="object")entry[key]=input.type==="number"?Number(input.value):input.value.trim();
    else list[index]=input.value.trim();
  });
  return updated;
}

function apiURL(){return `https://api.github.com/repos/${encodeURIComponent(session.owner)}/${encodeURIComponent(session.repo)}/contents/content.json`}
function headers(){return {"Accept":"application/vnd.github+json","Authorization":`Bearer ${session.token}`,"X-GitHub-Api-Version":"2022-11-28"}}
function decodeBase64(base64){const binary=atob(base64.replace(/\s/g,""));return new TextDecoder().decode(Uint8Array.from(binary,char=>char.charCodeAt(0)))}
function encodeBase64(value){return btoa(Array.from(new TextEncoder().encode(value),byte=>String.fromCharCode(byte)).join(""))}
async function errorFrom(response){let detail="GitHub विनंती पूर्ण करू शकले नाही.";try{detail=(await response.json()).message||detail}catch(_){}if(response.status===401||response.status===403)return "Token अमान्य आहे किंवा त्याला या repository साठी Contents: Read and write अधिकार नाहीत.";if(response.status===404)return "Repository किंवा content.json सापडले नाही. मालक, repository आणि शाखा तपासा.";if(response.status===409||response.status===422)return "GitHub वरील माहिती बदलली आहे. पुन्हा repository उघडा आणि बदल लोड करा.";return `GitHub त्रुटी (${response.status}): ${detail}`}

connectForm.addEventListener("submit",async event=>{
  event.preventDefault();const values=new FormData(connectForm);session={owner:values.get("owner").trim(),repo:values.get("repo").trim(),branch:values.get("branch").trim(),token:values.get("token").trim()};
  const button=connectForm.querySelector('button[type="submit"]');button.disabled=true;setStatus("संपूर्ण माहिती GitHub मधून आणत आहोत…");
  try{const response=await fetch(`${apiURL()}?ref=${encodeURIComponent(session.branch)}`,{headers:headers()});if(!response.ok)throw new Error(await errorFrom(response));const file=await response.json();contentData=JSON.parse(decodeBase64(file.content));fileSha=file.sha;renderEditor();editorPanel.hidden=false;document.querySelector("#editor-description").textContent="प्रत्येक विभाग उघडून GitHub मधील माहिती संपादित करा.";document.querySelector("#save-help-text").textContent="बदल GitHub मध्ये नोंदवून Netlify वर प्रकाशित होतील.";setStatus("संकेतस्थळातील सर्व विभाग उघडले आहेत. बदल करून जतन करा.","success");editorPanel.scrollIntoView({behavior:"smooth",block:"start"})}
  catch(error){session=null;editorPanel.hidden=true;setStatus(error.message||"माहिती उघडता आली नाही.","error")}finally{button.disabled=false}
});

editorSections.addEventListener("click",event=>{
  const add=event.target.closest("[data-add]");
  if(add){const config=collections.find(collection=>collection.path===add.dataset.add);contentData=collectEditor();const list=getPath(contentData,config.path);list.push(JSON.parse(JSON.stringify(config.blank)));renderEditor();const section=Array.from(editorSections.querySelectorAll(".cms-section")).find(details=>details.querySelector(`[data-list="${config.path}"]`));section.open=true;section.querySelector(`[data-list="${config.path}"]`).lastElementChild?.scrollIntoView({behavior:"smooth",block:"center"});return}
  const remove=event.target.closest("[data-remove]");
  if(remove){const config=collections.find(collection=>collection.path===remove.dataset.remove);contentData=collectEditor();getPath(contentData,config.path).splice(Number(remove.dataset.index),1);renderEditor()}
});

editorForm.addEventListener("submit",async event=>{
  event.preventDefault();if(!session||!contentData||(session.mode!=="local"&&!fileSha)){setStatus("आधी स्थानिक फाइल किंवा GitHub repository उघडा.","error");return}
  const button=editorForm.querySelector('button[type="submit"]');button.disabled=true;setStatus("सर्व बदल GitHub मध्ये जतन करत आहोत…");
  try{const updated=collectEditor();
    if(session.mode==="local"){
      if(!localMode)throw new Error("स्थानिक संपादन फक्त localhost वर उपलब्ध आहे. प्रकाशित संकेतस्थळासाठी GitHub repository जोडा आणि माहिती उघडा.");
      setStatus("बदल या संगणकातील content.json मध्ये जतन करत आहोत…");
      const response=await fetch("/__save-content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(updated)});
      let result;try{result=await response.json()}catch(_){throw new Error("स्थानिक जतन सेवा प्रतिसाद देत नाही. localhost वर preview-server.mjs चालू ठेवा.")}if(!response.ok)throw new Error(result.error||"स्थानिक फाइल जतन करता आली नाही.");contentData=updated;renderEditor();setStatus("बदल content.json मध्ये जतन झाले. मुख्यपृष्ठ refresh केल्यावर ते दिसतील.","success");
    }else{
      const payload={message:"संकेतस्थळाची माहिती अद्ययावत",content:encodeBase64(`${JSON.stringify(updated,null,2)}\n`),sha:fileSha,branch:session.branch};const response=await fetch(`${apiURL()}?ref=${encodeURIComponent(session.branch)}`.split("?")[0],{method:"PUT",headers:{...headers(),"Content-Type":"application/json"},body:JSON.stringify(payload)});if(!response.ok)throw new Error(await errorFrom(response));const result=await response.json();contentData=updated;fileSha=result.content.sha;renderEditor();setStatus("संपूर्ण माहिती GitHub मध्ये जतन झाली. Netlify आता नवी आवृत्ती प्रकाशित करत आहे.","success");
    }
  }
  catch(error){setStatus(error.message||"बदल जतन करता आले नाहीत.","error")}finally{button.disabled=false}
});

import {mountVisual,closeVisual} from "./visual.js";
import {pdfTools,pdfMarkup,runPdf,outputName} from "./pdf.js";
import {extra} from "./extra.js";
const tools = [
  {id:"word-counter",name:"Word Counter",desc:"Count words, characters, sentences and paragraphs.",category:"Text",icon:"Aa",tone:"blue-bg",popular:true},
  {id:"case-converter",name:"Case Converter",desc:"Convert text to upper, lower, title or sentence case.",category:"Text",icon:"Aa",tone:"purple-bg",popular:true},
  {id:"json-formatter",name:"JSON Formatter",desc:"Format, validate and minify JSON data.",category:"Developer",icon:"{}",tone:"orange-bg",popular:true},
  {id:"base64",name:"Base64 Encoder / Decoder",desc:"Encode text to Base64 or decode Base64 strings.",category:"Developer",icon:"64",tone:"teal-bg",popular:false},
  {id:"url-encoder",name:"URL Encoder / Decoder",desc:"Safely encode or decode URL components.",category:"Developer",icon:"↗",tone:"green-bg",popular:false},
  {id:"image-compressor",name:"Image Compressor",desc:"Reduce image file size directly in your browser.",category:"Images",icon:"▧",tone:"pink-bg",popular:true},
  {id:"image-resizer",name:"Image Resizer",desc:"Resize images to exact pixel dimensions.",category:"Images",icon:"⤢",tone:"purple-bg",popular:false},
  {id:"csv-json",name:"CSV to JSON",desc:"Convert CSV data into structured JSON.",category:"Data",icon:"▦",tone:"green-bg",popular:true},
  {id:"gst-calculator",name:"GST Calculator",desc:"Calculate GST amount and inclusive or exclusive price.",category:"Business",icon:"%",tone:"blue-bg",popular:true},
  {id:"emi-calculator",name:"EMI Calculator",desc:"Calculate monthly EMI, interest and total repayment.",category:"Calculators",icon:"₹",tone:"orange-bg",popular:true},
  {id:"color-converter",name:"Color Converter",desc:"Convert HEX, RGB and HSL color values.",category:"Developer",icon:"◉",tone:"pink-bg",popular:false},
  {id:"text-diff",name:"Text Cleaner",desc:"Remove extra spaces and clean copied text.",category:"Text",icon:"≋",tone:"teal-bg",popular:false}
];
tools.push(...extra);
tools.unshift(...pdfTools);
const categories = ["All","PDF","Text","Images","Data","Developer","Business","Calculators"];
const icons = {Text:"Aa",PDF:"▤",Images:"▧",Data:"▦",Developer:"{}",Business:"₹",Calculators:"∑"};
let activeCategory="All", activeFilter="all", searchTerm="", currentTool=null;
let favorites = new Set(JSON.parse(localStorage.getItem("ct-favorites")||"[]"));
let recent = JSON.parse(localStorage.getItem("ct-recent")||"[]");
const $ = s => document.querySelector(s);
const toolGrid=$("#toolGrid"), categoryChips=$("#categoryChips"), categoryGrid=$("#categoryGrid");
$("#year").textContent=new Date().getFullYear();

function renderCategories(){
  categoryChips.innerHTML=categories.filter(c=>c==="All"||tools.some(t=>t.category===c)).map(c=>`<button class="category-chip ${activeCategory===c?"active":""}" data-category="${c}">${c==="All"?"✦":icons[c]||""} ${c}</button>`).join("");
  categoryGrid.innerHTML=categories.filter(c=>c!=="All"&&tools.some(t=>t.category===c)).map(c=>`<button class="category-tile" data-category="${c}"><span class="tool-icon ${toneFor(c)}">${icons[c]||"✦"}</span><b>${c}</b><small>${tools.filter(t=>t.category===c).length} tools available</small></button>`).join("");
}
function toneFor(c){return ({Text:"blue-bg",PDF:"orange-bg",Images:"pink-bg",Data:"green-bg",Developer:"purple-bg",Business:"teal-bg",Calculators:"orange-bg"})[c]||"blue-bg"}
function renderTools(){
  let list=tools.filter(t=>(activeCategory==="All"||t.category===activeCategory)&&(!searchTerm||(t.name+" "+t.desc+" "+t.category).toLowerCase().includes(searchTerm)));
  if(activeFilter==="recent")list=list.filter(t=>recent.includes(t.id)).sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));
  if(activeFilter==="popular")list=list.filter(t=>t.popular);
  if(activeFilter==="favorites")list=list.filter(t=>favorites.has(t.id));
  $("#toolCount").textContent=`${list.length} ${list.length===1?"tool":"tools"}`;
  toolGrid.innerHTML=list.map(t=>`<article class="tool-card" data-open="${t.id}" tabindex="0" role="button" aria-label="Open ${t.name}"><div class="tool-card-top"><span class="tool-icon ${t.tone}">${t.icon}</span><button class="favorite-btn ${favorites.has(t.id)?"is-favorite":""}" data-fav="${t.id}" aria-label="Toggle favorite">${favorites.has(t.id)?"♥":"♡"}</button></div><h3>${t.name}</h3><p>${t.desc}</p><div class="card-bottom"><span class="tag">${t.category}</span><span class="arrow">↗</span></div></article>`).join("");
  $("#emptyState").classList.toggle("hidden",list.length!==0);
}
function refresh(){renderCategories();renderTools()}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function field(label,id,placeholder="",type="text",value=""){return `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="${type}" placeholder="${placeholder}" value="${value}"></div>`}
function area(label,id,placeholder="Paste or type here...",value=""){return `<div class="field"><label for="${id}">${label}</label><textarea id="${id}" placeholder="${placeholder}">${escapeHtml(value)}</textarea></div>`}
function buttons(html){return `<div class="action-row">${html}</div>`}
function result(text,label="RESULT"){return `<div class="result-label">${label}</div><div class="result-box" id="resultBox">${escapeHtml(text)}</div>${buttons('<button class="secondary-btn" id="copyResult">Copy result</button>')}`}
function openTool(id){
  const t=tools.find(x=>x.id===id);if(!t)return;currentTool=t;
  recent=[id,...recent.filter(x=>x!==id)].slice(0,8);localStorage.setItem("ct-recent",JSON.stringify(recent));
  $("#modalCategory").textContent=t.category.toUpperCase();$("#modalTitle").textContent=t.name;$("#modalDescription").textContent=t.desc;
  closeVisual();$("#toolWorkspace").pdfVisualFiles=null;$("#toolWorkspace").pdfVisualItems=null;$("#toolWorkspace").innerHTML=toolMarkup(id);if(id.startsWith("pdf-"))mountVisual(id,$("#toolWorkspace"));$("#toolModal").classList.remove("hidden");document.body.style.overflow="hidden";
}
function closeTool(){closeVisual();$("#toolModal").classList.add("hidden");document.body.style.overflow=""}
function toolMarkup(id){
 if(id.startsWith("pdf-"))return pdfMarkup(id);
 const x=extra.find(t=>t.id===id); if(x)return x.fields.map(([l,t],i)=>t==="area"?area(l,"extra"+i):field(l,"extra"+i,"",t)).join("")+buttons('<button class="primary-btn" id="runExtra">Run tool</button>')+'<div id="extraResult"></div>';
 switch(id){
 case "word-counter":return `${area("Your text","textInput")}<div class="stats-row" id="wordStats"></div>`;
 case "case-converter":return `${area("Enter text","textInput")}<div class="action-row"><button class="primary-btn" data-case="upper">UPPERCASE</button><button class="secondary-btn" data-case="lower">lowercase</button><button class="secondary-btn" data-case="title">Title Case</button><button class="secondary-btn" data-case="sentence">Sentence case</button></div><div id="caseResult"></div>`;
 case "json-formatter":return `${area("JSON input","textInput",'Paste JSON here...')}${buttons('<button class="primary-btn" id="formatJson">Format JSON</button><button class="secondary-btn" id="minifyJson">Minify</button>')}<div id="jsonResult"></div>`;
 case "base64":return `${area("Input text","textInput")}${buttons('<button class="primary-btn" id="encode64">Encode to Base64</button><button class="secondary-btn" id="decode64">Decode Base64</button>')}<div id="baseResult"></div>`;
 case "url-encoder":return `${area("Input text or URL","textInput")}${buttons('<button class="primary-btn" id="encodeUrl">Encode</button><button class="secondary-btn" id="decodeUrl">Decode</button>')}<div id="urlResult"></div>`;
 case "image-compressor":return `<div class="drop-zone">Choose an image to compress<br><input type="file" id="imageFile" accept="image/*"></div><div class="field" style="margin-top:15px"><label for="quality">Image quality <span id="qualityValue">80%</span></label><input type="range" id="quality" min="10" max="100" value="80"></div><div id="imageResult"></div>`;
 case "image-resizer":return `<div class="drop-zone">Choose an image to resize<br><input type="file" id="imageFile" accept="image/*"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:15px">${field("Width (px)","imgWidth","e.g. 1200","number")}${field("Height (px)","imgHeight","e.g. 800","number")}</div><label style="font-size:11px;color:#68768b"><input type="checkbox" id="keepRatio" checked> Keep aspect ratio</label><div id="imageResult"></div>`;
 case "csv-json":return `${area("CSV input","textInput","Paste CSV data. First row should contain column headings.")}${buttons('<button class="primary-btn" id="convertCsv">Convert to JSON</button>')}<div id="csvResult"></div>`;
 case "gst-calculator":return `${field("Amount (₹)","gstAmount","Enter amount","number")}<div class="field"><label for="gstRate">GST rate</label><select id="gstRate"><option value="5">5%</option><option value="12">12%</option><option value="18" selected>18%</option><option value="28">28%</option><option value="custom">Custom</option></select></div>${field("Custom GST rate (%)","gstCustom","Optional","number")}<div class="field"><label>Price type</label><select id="gstType"><option value="exclusive">Amount is before GST (exclusive)</option><option value="inclusive">Amount includes GST (inclusive)</option></select></div>${buttons('<button class="primary-btn" id="calcGst">Calculate GST</button>')}<div id="gstResult"></div>`;
 case "emi-calculator":return `${field("Loan amount (₹)","loanAmount","e.g. 1000000","number")}${field("Annual interest rate (%)","loanRate","e.g. 9.5","number")}${field("Tenure (years)","loanYears","e.g. 5","number")}${buttons('<button class="primary-btn" id="calcEmi">Calculate EMI</button>')}<div id="emiResult"></div>`;
 case "color-converter":return `${field("HEX color","hexColor","#3168e8","text","#3168e8")}${buttons('<button class="primary-btn" id="convertColor">Convert color</button>')}<div id="colorResult"></div>`;
 case "text-diff":return `${area("Text to clean","textInput")}<label style="font-size:11px;color:#68768b"><input type="checkbox" id="trimLines" checked> Trim each line</label> <label style="font-size:11px;color:#68768b"><input type="checkbox" id="removeBlank"> Remove blank lines</label>${buttons('<button class="primary-btn" id="cleanText">Clean text</button>')}<div id="cleanResult"></div>`;
 default:return `<p>This tool is coming soon.</p>`;
 }
}
function showResult(target,text,label){$(target).innerHTML=result(text,label)}
function copyText(text){navigator.clipboard?.writeText(text).then(()=>toast("Copied to clipboard")).catch(()=>toast("Clipboard access unavailable"))}
function csvParse(text){
 const rows=[];let row=[],cell="",quoted=false;
 for(let i=0;i<text.length;i++){const c=text[i],n=text[i+1];if(c==='"'&&quoted&&n==='"'){cell+='"';i++}else if(c==='"'){quoted=!quoted}else if(c===","&&!quoted){row.push(cell);cell=""}else if((c==="\n"||c==="\r")&&!quoted){if(c==="\r"&&n==="\n")i++;row.push(cell);if(row.some(x=>x!==""))rows.push(row);row=[];cell=""}else cell+=c}
 row.push(cell);if(row.some(x=>x!==""))rows.push(row);return rows;
}
function downloadBlob(blob,name){const a=document.createElement("a");const url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
let selectedImage=null;
$("#toolWorkspace").addEventListener("input",e=>{
 if(e.target.id==="textInput"&&currentTool?.id==="word-counter"){
  const v=e.target.value,words=(v.trim().match(/\S+/g)||[]).length,chars=v.length,charsNo=v.replace(/\s/g,"").length,sentences=(v.match(/[.!?]+(?=\s|$)/g)||[]).length,paras=v.trim()?v.trim().split(/\n\s*\n/).length:0;
  $("#wordStats").innerHTML=[["Words",words],["Characters",chars],["No spaces",charsNo],["Sentences",sentences],["Paragraphs",paras]].map(([a,b])=>`<div class="stat-card"><b>${b}</b><small>${a}</small></div>`).join("");
 }
 if(e.target.id==="quality")$("#qualityValue").textContent=e.target.value+"%";
});
$("#toolWorkspace").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 const v=$("#textInput")?.value||"";
 if(b.dataset.case){
  let out=v;if(b.dataset.case==="upper")out=v.toUpperCase();if(b.dataset.case==="lower")out=v.toLowerCase();if(b.dataset.case==="title")out=v.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());if(b.dataset.case==="sentence")out=v.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g,c=>c.toUpperCase());
  $("#caseResult").innerHTML=result(out);return;
 }
 try{
  if(b.id==="formatJson"||b.id==="minifyJson"){const obj=JSON.parse(v);showResult("#jsonResult",b.id==="formatJson"?JSON.stringify(obj,null,2):JSON.stringify(obj));}
  if(b.id==="encode64")showResult("#baseResult",btoa(unescape(encodeURIComponent(v))));
  if(b.id==="decode64")showResult("#baseResult",decodeURIComponent(escape(atob(v.trim()))));
  if(b.id==="encodeUrl")showResult("#urlResult",encodeURIComponent(v));
  if(b.id==="decodeUrl")showResult("#urlResult",decodeURIComponent(v));
  if(b.id==="convertCsv"){const rows=csvParse(v);if(!rows.length)throw Error("Enter CSV data first.");const heads=rows[0];const data=rows.slice(1).map(r=>Object.fromEntries(heads.map((h,i)=>[h,r[i]??""])));showResult("#csvResult",JSON.stringify(data,null,2));}
  if(b.id==="calcGst"){
   const amount=Number($("#gstAmount").value),sel=$("#gstRate").value,rate=sel==="custom"?Number($("#gstCustom").value):Number(sel);
   if(!(amount>=0)||!(rate>=0))throw Error("Enter a valid amount and GST rate.");
   const inclusive=$("#gstType").value==="inclusive",base=inclusive?amount/(1+rate/100):amount,gst=inclusive?amount-base:amount*rate/100,total=inclusive?amount:amount+gst;
   showResult("#gstResult",`Taxable value: ₹${base.toFixed(2)}\nGST (${rate}%): ₹${gst.toFixed(2)}\nTotal amount: ₹${total.toFixed(2)}\n\nCGST: ₹${(gst/2).toFixed(2)}\nSGST: ₹${(gst/2).toFixed(2)}`);
  }
  if(b.id==="calcEmi"){
   const p=Number($("#loanAmount").value),annual=Number($("#loanRate").value),n=Number($("#loanYears").value)*12;
   if(!(p>0)||annual<0||!(n>0))throw Error("Enter valid loan details.");
   const r=annual/1200,emi=r===0?p/n:p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1),total=emi*n;
   showResult("#emiResult",`Monthly EMI: ₹${emi.toFixed(2)}\nTotal interest: ₹${(total-p).toFixed(2)}\nTotal repayment: ₹${total.toFixed(2)}\n\nTenure: ${n} months`);
  }
  if(b.id==="convertColor"){
   const hex=$("#hexColor").value.trim().replace("#","");if(!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(hex))throw Error("Enter a valid 3- or 6-digit HEX color.");
   const full=hex.length===3?hex.split("").map(c=>c+c).join(""):hex,r=parseInt(full.slice(0,2),16),g=parseInt(full.slice(2,4),16),bl=parseInt(full.slice(4,6),16);
   const max=Math.max(r,g,bl)/255,min=Math.min(r,g,bl)/255,d=max-min,l=(max+min)/2;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));switch(max){case r/255:h=60*(((g-bl)/255/d)%6);break;case g/255:h=60*((bl-r)/255/d+2);break;default:h=60*((r-g)/255/d+4)}}if(h<0)h+=360;
   $("#colorResult").innerHTML=`<div style="height:42px;border-radius:8px;background:#${full};margin:8px 0 12px"></div>${result(`HEX: #${full.toUpperCase()}\nRGB: rgb(${r}, ${g}, ${bl})\nHSL: hsl(${Math.round(h)}, ${Math.round(s*100)}%, ${Math.round(l*100)}%)`)}`;
  }
  if(b.id==="cleanText"){let out=v.replace(/\r\n/g,"\n");if($("#trimLines").checked)out=out.split("\n").map(x=>x.trim()).join("\n");if($("#removeBlank").checked)out=out.split("\n").filter(x=>x.trim()).join("\n");showResult("#cleanResult",out);}
 }catch(err){toast(err.message||"Could not process input")}
 if(b.id==="copyResult"){const box=b.closest(".tool-workspace")?.querySelector("#resultBox");if(box)copyText(box.textContent)}
});
$("#toolWorkspace").addEventListener("change",e=>{
 if(e.target.id==="imageFile"){
  const f=e.target.files[0];if(!f)return;if(!f.type.startsWith("image/")){toast("Please choose an image file");return}
  selectedImage=f;const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{if(currentTool.id==="image-compressor")compressImage(img,f);else{$("#imgWidth").value=img.naturalWidth;$("#imgHeight").value=img.naturalHeight;$("#imageResult").innerHTML=`<p style="font-size:11px;color:#728096">Original dimensions: ${img.naturalWidth} × ${img.naturalHeight}px</p>${buttons('<button class="primary-btn" id="resizeImage">Resize & download</button>')}`;window._resizeImage=img}};img.src=reader.result};reader.readAsDataURL(f);
 }
});
function compressImage(img,file){
 const quality=Number($("#quality").value)/100,canvas=document.createElement("canvas");canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;canvas.getContext("2d").drawImage(img,0,0);
 canvas.toBlob(blob=>{if(!blob){toast("Could not compress this image");return}window._compressedBlob=blob;window._compressedName=outputName(file,"Compress","jpg");$("#imageResult").innerHTML=`<div class="result-box">Original: ${(file.size/1024).toFixed(1)} KB\nCompressed: ${(blob.size/1024).toFixed(1)} KB\nSaved: ${Math.max(0,(1-blob.size/file.size)*100).toFixed(1)}%</div>${buttons('<button class="primary-btn" id="downloadImage">Download compressed image</button>')}`},"image/jpeg",quality);
}
$("#toolWorkspace").addEventListener("click",e=>{
 if(e.target.id==="downloadImage"&&window._compressedBlob)downloadBlob(window._compressedBlob,window._compressedName);
 if(e.target.id==="resizeImage"&&window._resizeImage){
  const filename=outputName(selectedImage,"Resize","png"),img=window._resizeImage,w=Number($("#imgWidth").value),h=Number($("#imgHeight").value);if(!(w>0)||!(h>0)){toast("Enter valid dimensions");return}
  const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;canvas.getContext("2d").drawImage(img,0,0,w,h);canvas.toBlob(blob=>{if(blob)downloadBlob(blob,filename)},"image/png");
 }
});
$("#toolWorkspace").addEventListener("input",e=>{
 if(e.target.id==="imgWidth"&&$("#keepRatio")?.checked&&window._resizeImage){$("#imgHeight").value=Math.round(Number(e.target.value)*window._resizeImage.naturalHeight/window._resizeImage.naturalWidth)}
 if(e.target.id==="imgHeight"&&$("#keepRatio")?.checked&&window._resizeImage){$("#imgWidth").value=Math.round(Number(e.target.value)*window._resizeImage.naturalWidth/window._resizeImage.naturalHeight)}
});
toolGrid.addEventListener("click",e=>{
 const fav=e.target.closest("[data-fav]");if(fav){e.stopPropagation();const id=fav.dataset.fav;favorites.has(id)?favorites.delete(id):favorites.add(id);localStorage.setItem("ct-favorites",JSON.stringify([...favorites]));renderTools();return}
 const card=e.target.closest("[data-open]");if(card)openTool(card.dataset.open);
});
toolGrid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-open]"))openTool(e.target.dataset.open)});
categoryChips.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b){activeCategory=b.dataset.category;refresh()}});
categoryGrid.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b){activeCategory=b.dataset.category;activeFilter="all";document.querySelectorAll(".filter-btn").forEach(x=>x.classList.toggle("active",x.dataset.filter==="all"));refresh();$("#tools").scrollIntoView({behavior:"smooth"})}});
document.querySelectorAll(".filter-btn").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;document.querySelectorAll(".filter-btn").forEach(x=>x.classList.toggle("active",x===b));renderTools()}));
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value.toLowerCase().trim();renderTools()});
$("#clearSearch").addEventListener("click",()=>{$("#searchInput").value="";searchTerm="";activeCategory="All";activeFilter="all";document.querySelectorAll(".filter-btn").forEach(x=>x.classList.toggle("active",x.dataset.filter==="all"));refresh()});
$("#closeModal").addEventListener("click",closeTool);$("#toolModal").addEventListener("click",e=>{if(e.target.id==="toolModal")closeTool()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeTool();if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus()}});
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("ct-theme",document.body.classList.contains("dark")?"dark":"light")});
if(localStorage.getItem("ct-theme")==="dark")document.body.classList.add("dark");
$("#mobileMenu").addEventListener("click",()=>$(".top-nav").classList.toggle("open"));
refresh();
$("#toolWorkspace").addEventListener("click",async e=>{if(e.target.id!=="runExtra")return;const t=extra.find(x=>x.id===currentTool?.id);if(!t)return;try{const out=await t.run(t.fields.map((_,i)=>$("#extra"+i).value));if(currentTool?.id===t.id&&$("#extraResult"))showResult("#extraResult",String(out));}catch(err){toast(err.message)}});

$("#toolWorkspace").addEventListener("click",e=>{if(e.target.id==="runPdf")runPdf(currentTool.id,$("#toolWorkspace"),downloadBlob)});

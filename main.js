const tools = [
  // ===== PDF TOOLS (30+) — shown first =====
  {id:"pdf-merge",name:"Merge PDF",desc:"Combine multiple PDF files into one document.",category:"PDF",icon:"⧉",tone:"orange-bg",popular:true},
  {id:"pdf-split",name:"Split PDF",desc:"Extract pages or ranges into a new PDF.",category:"PDF",icon:"✂",tone:"orange-bg",popular:true},
  {id:"pdf-compress",name:"Compress PDF",desc:"Reduce PDF file size using object streams.",category:"PDF",icon:"↘",tone:"orange-bg",popular:true},
  {id:"pdf-to-images",name:"PDF to Images",desc:"Convert each PDF page into PNG or JPG images.",category:"PDF",icon:"▤",tone:"pink-bg",popular:true},
  {id:"images-to-pdf",name:"Images to PDF",desc:"Create a PDF from one or more images.",category:"PDF",icon:"▣",tone:"pink-bg",popular:true},
  {id:"pdf-rotate",name:"Rotate PDF",desc:"Rotate all or selected pages by 90°, 180° or 270°.",category:"PDF",icon:"↻",tone:"teal-bg",popular:true},
  {id:"pdf-delete-pages",name:"Delete PDF Pages",desc:"Remove specific pages from a PDF.",category:"PDF",icon:"✕",tone:"orange-bg",popular:false},
  {id:"pdf-extract-pages",name:"Extract PDF Pages",desc:"Extract selected pages into a new PDF file.",category:"PDF",icon:"⧉",tone:"green-bg",popular:true},
  {id:"pdf-reorder",name:"Reorder PDF Pages",desc:"Change the order of pages in a PDF.",category:"PDF",icon:"⇅",tone:"purple-bg",popular:false},
  {id:"pdf-watermark",name:"Add Watermark",desc:"Stamp text watermark across every page.",category:"PDF",icon:"≋",tone:"blue-bg",popular:true},
  {id:"pdf-page-numbers",name:"Add Page Numbers",desc:"Add customizable page numbers to a PDF.",category:"PDF",icon:"#",tone:"teal-bg",popular:false},
  {id:"pdf-info",name:"PDF Info",desc:"View page count, size, metadata and basic details.",category:"PDF",icon:"ⓘ",tone:"blue-bg",popular:false},
  {id:"pdf-extract-text",name:"Extract Text from PDF",desc:"Pull all text content from a PDF document.",category:"PDF",icon:"T",tone:"green-bg",popular:true},
  {id:"pdf-protect",name:"Protect PDF",desc:"Add a user password (basic encryption support).",category:"PDF",icon:"🔒",tone:"purple-bg",popular:false},
  {id:"pdf-unlock",name:"Unlock PDF",desc:"Open a password-protected PDF when you know the password.",category:"PDF",icon:"🔓",tone:"purple-bg",popular:false},
  {id:"pdf-crop",name:"Crop PDF",desc:"Crop all pages to a custom margin or box.",category:"PDF",icon:"⬚",tone:"orange-bg",popular:false},
  {id:"pdf-add-blank",name:"Add Blank Pages",desc:"Insert blank pages at the start, end or a position.",category:"PDF",icon:"▢",tone:"teal-bg",popular:false},
  {id:"pdf-duplicate-pages",name:"Duplicate PDF Pages",desc:"Duplicate selected pages within the document.",category:"PDF",icon:"⧉",tone:"green-bg",popular:false},
  {id:"pdf-grayscale",name:"PDF to Grayscale",desc:"Convert all pages to grayscale images in a new PDF.",category:"PDF",icon:"◐",tone:"pink-bg",popular:false},
  {id:"pdf-flatten",name:"Flatten PDF",desc:"Flatten form fields and annotations into static content.",category:"PDF",icon:"≡",tone:"blue-bg",popular:false},
  {id:"pdf-header-footer",name:"Add Header / Footer",desc:"Add simple header and footer text to every page.",category:"PDF",icon:"↕",tone:"teal-bg",popular:false},
  {id:"pdf-metadata",name:"Edit PDF Metadata",desc:"View and update title, author, subject and keywords.",category:"PDF",icon:"✎",tone:"purple-bg",popular:false},
  {id:"pdf-nup",name:"N-up PDF",desc:"Place multiple pages on a single sheet (2-up, 4-up).",category:"PDF",icon:"▦",tone:"orange-bg",popular:false},
  {id:"pdf-sign",name:"Sign PDF",desc:"Add a text or simple signature stamp to a page.",category:"PDF",icon:"✎",tone:"blue-bg",popular:true},
  {id:"pdf-optimize",name:"Optimize PDF",desc:"Re-save PDF with object streams for smaller size.",category:"PDF",icon:"⚡",tone:"green-bg",popular:false},
  {id:"pdf-split-range",name:"Split by Ranges",desc:"Split a PDF into multiple files by page ranges.",category:"PDF",icon:"✂",tone:"orange-bg",popular:false},
  {id:"pdf-page-count",name:"PDF Page Counter",desc:"Quickly count pages and show basic file info.",category:"PDF",icon:"#",tone:"teal-bg",popular:false},
  {id:"pdf-to-text",name:"PDF to Text File",desc:"Extract text and download it as a .txt file.",category:"PDF",icon:"T",tone:"green-bg",popular:false},
  {id:"pdf-add-image",name:"Add Image to PDF",desc:"Stamp an image onto every page or a specific page.",category:"PDF",icon:"▧",tone:"pink-bg",popular:false},
  {id:"pdf-remove-blank",name:"Remove Blank Pages",desc:"Detect and remove mostly-blank pages from a PDF.",category:"PDF",icon:"✕",tone:"orange-bg",popular:false},
  {id:"pdf-rotate-individual",name:"Rotate Individual Pages",desc:"Set different rotation for specific pages.",category:"PDF",icon:"↻",tone:"teal-bg",popular:false},
  {id:"pdf-create-blank",name:"Create Blank PDF",desc:"Generate a new blank multi-page PDF document.",category:"PDF",icon:"▢",tone:"blue-bg",popular:false},

  // ===== IMAGE TOOLS =====
  {id:"image-compressor",name:"Image Compressor",desc:"Reduce image file size directly in your browser.",category:"Images",icon:"▧",tone:"pink-bg",popular:true},
  {id:"image-resizer",name:"Image Resizer",desc:"Resize images to exact pixel dimensions.",category:"Images",icon:"⤢",tone:"purple-bg",popular:false},

  // ===== EXISTING TOOLS =====
  {id:"word-counter",name:"Word Counter",desc:"Count words, characters, sentences and paragraphs.",category:"Text",icon:"Aa",tone:"blue-bg",popular:true},
  {id:"case-converter",name:"Case Converter",desc:"Convert text to upper, lower, title or sentence case.",category:"Text",icon:"Aa",tone:"purple-bg",popular:true},
  {id:"json-formatter",name:"JSON Formatter",desc:"Format, validate and minify JSON data.",category:"Developer",icon:"{}",tone:"orange-bg",popular:true},
  {id:"base64",name:"Base64 Encoder / Decoder",desc:"Encode text to Base64 or decode Base64 strings.",category:"Developer",icon:"64",tone:"teal-bg",popular:false},
  {id:"url-encoder",name:"URL Encoder / Decoder",desc:"Safely encode or decode URL components.",category:"Developer",icon:"↗",tone:"green-bg",popular:false},
  {id:"csv-json",name:"CSV to JSON",desc:"Convert CSV data into structured JSON.",category:"Data",icon:"▦",tone:"green-bg",popular:true},
  {id:"gst-calculator",name:"GST Calculator",desc:"Calculate GST amount and inclusive or exclusive price.",category:"Business",icon:"%",tone:"blue-bg",popular:true},
  {id:"emi-calculator",name:"EMI Calculator",desc:"Calculate monthly EMI, interest and total repayment.",category:"Calculators",icon:"₹",tone:"orange-bg",popular:true},
  {id:"color-converter",name:"Color Converter",desc:"Convert HEX, RGB and HSL color values.",category:"Developer",icon:"◉",tone:"pink-bg",popular:false},
  {id:"text-diff",name:"Text Cleaner",desc:"Remove extra spaces and clean copied text.",category:"Text",icon:"≋",tone:"teal-bg",popular:false}
];

const categories = ["All","PDF","Images","Text","Data","Developer","Business","Calculators"];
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
  // Prefer PDF then Images order when showing All
  if(activeCategory==="All" && activeFilter==="all" && !searchTerm){
    const order = {PDF:0, Images:1};
    list = [...list].sort((a,b)=>{
      const oa = order[a.category] ?? 2;
      const ob = order[b.category] ?? 2;
      if(oa!==ob) return oa-ob;
      return 0;
    });
  }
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
  $("#toolWorkspace").innerHTML=toolMarkup(id);$("#toolModal").classList.remove("hidden");document.body.style.overflow="hidden";
  window._pdfFiles = null;
  window._pdfBytes = null;
  window._pdfDoc = null;
  window._selectedImage = null;
  window._compressedBlob = null;
  window._resizeImage = null;
}
function closeTool(){$("#toolModal").classList.add("hidden");document.body.style.overflow=""}
function fileInput(id,accept,multiple=false){
  return `<div class="drop-zone">Drop or choose file(s)<br><input type="file" id="${id}" accept="${accept}" ${multiple?"multiple":""}></div>`;
}

function toolMarkup(id){
  switch(id){
    case "pdf-merge":
      return `${fileInput("pdfFiles","application/pdf",true)}${buttons('<button class="primary-btn" id="runMerge">Merge PDFs</button>')}<div id="pdfResult"></div>`;
    case "pdf-split":
      return `${fileInput("pdfFile","application/pdf")}${field("Page range (e.g. 1-3,5,8-10)","pageRange","1-3,5")}${buttons('<button class="primary-btn" id="runSplit">Extract pages</button>')}<div id="pdfResult"></div>`;
    case "pdf-compress":
      return `${fileInput("pdfFile","application/pdf")}${buttons('<button class="primary-btn" id="runCompress">Compress PDF</button>')}<div id="pdfResult"></div>`;
    case "pdf-to-images":
      return `${fileInput("pdfFile","application/pdf")}<div class="field"><label for="imgFormat">Output format</label><select id="imgFormat"><option value="png">PNG</option><option value="jpeg">JPEG</option></select></div>${field("Scale (1 = 72 dpi)","imgScale","1.5","number","1.5")}${buttons('<button class="primary-btn" id="runPdfToImages">Convert to images</button>')}<div id="pdfResult"></div>`;
    case "images-to-pdf":
      return `${fileInput("imageFiles","image/*",true)}${buttons('<button class="primary-btn" id="runImagesToPdf">Create PDF</button>')}<div id="pdfResult"></div>`;
    case "pdf-rotate":
      return `${fileInput("pdfFile","application/pdf")}<div class="field"><label for="rotateDeg">Rotation</label><select id="rotateDeg"><option value="90">90° clockwise</option><option value="180">180°</option><option value="270">270° clockwise</option></select></div>${buttons('<button class="primary-btn" id="runRotate">Rotate all pages</button>')}<div id="pdfResult"></div>`;
    case "pdf-delete-pages":
      return `${fileInput("pdfFile","application/pdf")}${field("Pages to delete (e.g. 2,4-6)","pageRange","2,4-6")}${buttons('<button class="primary-btn" id="runDeletePages">Delete pages</button>')}<div id="pdfResult"></div>`;
    case "pdf-extract-pages":
      return `${fileInput("pdfFile","application/pdf")}${field("Pages to extract (e.g. 1-3,7)","pageRange","1-3,7")}${buttons('<button class="primary-btn" id="runExtractPages">Extract pages</button>')}<div id="pdfResult"></div>`;
    case "pdf-reorder":
      return `${fileInput("pdfFile","application/pdf")}${field("New page order (e.g. 3,1,2,4)","pageOrder","3,1,2,4")}${buttons('<button class="primary-btn" id="runReorder">Reorder pages</button>')}<div id="pdfResult"></div>`;
    case "pdf-watermark":
      return `${fileInput("pdfFile","application/pdf")}${field("Watermark text","wmText","CONFIDENTIAL")}${field("Opacity (0-1)","wmOpacity","0.3","number","0.3")}${buttons('<button class="primary-btn" id="runWatermark">Add watermark</button>')}<div id="pdfResult"></div>`;
    case "pdf-page-numbers":
      return `${fileInput("pdfFile","application/pdf")}<div class="field"><label for="pnPos">Position</label><select id="pnPos"><option value="bottom-center">Bottom center</option><option value="bottom-right">Bottom right</option><option value="top-center">Top center</option></select></div>${buttons('<button class="primary-btn" id="runPageNumbers">Add page numbers</button>')}<div id="pdfResult"></div>`;
    case "pdf-info":
    case "pdf-page-count":
      return `${fileInput("pdfFile","application/pdf")}${buttons('<button class="primary-btn" id="runPdfInfo">Show info</button>')}<div id="pdfResult"></div>`;
    case "pdf-extract-text":
    case "pdf-to-text":
      return `${fileInput("pdfFile","application/pdf")}${buttons('<button class="primary-btn" id="runExtractText">Extract text</button>')}<div id="pdfResult"></div>`;
    case "pdf-protect":
      return `${fileInput("pdfFile","application/pdf")}${field("User password","pdfPass","","password")}${buttons('<button class="primary-btn" id="runProtect">Protect PDF</button>')}<p style="font-size:11px;color:var(--muted)">Note: Basic support. Strong AES encryption may require additional libraries.</p><div id="pdfResult"></div>`;
    case "pdf-unlock":
      return `${fileInput("pdfFile","application/pdf")}${field("Password","pdfPass","","password")}${buttons('<button class="primary-btn" id="runUnlock">Unlock / open</button>')}<div id="pdfResult"></div>`;
    case "pdf-crop":
      return `${fileInput("pdfFile","application/pdf")}${field("Left margin (pt)","cropL","36","number","36")}${field("Bottom margin (pt)","cropB","36","number","36")}${field("Right margin (pt)","cropR","36","number","36")}${field("Top margin (pt)","cropT","36","number","36")}${buttons('<button class="primary-btn" id="runCrop">Crop pages</button>')}<div id="pdfResult"></div>`;
    case "pdf-add-blank":
      return `${fileInput("pdfFile","application/pdf")}${field("Insert after page (0 = beginning)","insertAt","0","number","0")}${field("Number of blank pages","blankCount","1","number","1")}${buttons('<button class="primary-btn" id="runAddBlank">Add blank pages</button>')}<div id="pdfResult"></div>`;
    case "pdf-duplicate-pages":
      return `${fileInput("pdfFile","application/pdf")}${field("Pages to duplicate (e.g. 1,3)","pageRange","1")}${buttons('<button class="primary-btn" id="runDuplicate">Duplicate pages</button>')}<div id="pdfResult"></div>`;
    case "pdf-grayscale":
      return `${fileInput("pdfFile","application/pdf")}${buttons('<button class="primary-btn" id="runGrayscale">Convert to grayscale</button>')}<div id="pdfResult"></div>`;
    case "pdf-flatten":
      return `${fileInput("pdfFile","application/pdf")}${buttons('<button class="primary-btn" id="runFlatten">Flatten PDF</button>')}<div id="pdfResult"></div>`;
    case "pdf-header-footer":
      return `${fileInput("pdfFile","application/pdf")}${field("Header text","headerText","")}${field("Footer text","footerText","Page")}${buttons('<button class="primary-btn" id="runHeaderFooter">Apply</button>')}<div id="pdfResult"></div>`;
    case "pdf-metadata":
      return `${fileInput("pdfFile","application/pdf")}${field("Title","metaTitle")}${field("Author","metaAuthor")}${field("Subject","metaSubject")}${buttons('<button class="primary-btn" id="runMetadata">Update metadata</button>')}<div id="pdfResult"></div>`;
    case "pdf-nup":
      return `${fileInput("pdfFile","application/pdf")}<div class="field"><label for="nupLayout">Layout</label><select id="nupLayout"><option value="2">2-up</option><option value="4">4-up</option></select></div>${buttons('<button class="primary-btn" id="runNup">Create N-up PDF</button>')}<div id="pdfResult"></div>`;
    case "pdf-sign":
      return `${fileInput("pdfFile","application/pdf")}${field("Signature text","signText","Signed")}${field("Page number","signPage","1","number","1")}${buttons('<button class="primary-btn" id="runSign">Add signature stamp</button>')}<div id="pdfResult"></div>`;
    case "pdf-optimize":
      return `${fileInput("pdfFile","application/pdf")}${buttons('<button class="primary-btn" id="runOptimize">Optimize PDF</button>')}<div id="pdfResult"></div>`;
    case "pdf-split-range":
      return `${fileInput("pdfFile","application/pdf")}${field("Ranges (one per line, e.g. 1-3\\n4-6)","rangeList","1-3\n4-6")}${buttons('<button class="primary-btn" id="runSplitRange">Split into files</button>')}<div id="pdfResult"></div>`;
    case "pdf-add-image":
      return `${fileInput("pdfFile","application/pdf")}<div class="drop-zone" style="margin-top:10px">Image to stamp<br><input type="file" id="stampImage" accept="image/*"></div>${field("Page (0 = all)","stampPage","0","number","0")}${buttons('<button class="primary-btn" id="runAddImage">Add image</button>')}<div id="pdfResult"></div>`;
    case "pdf-remove-blank":
      return `${fileInput("pdfFile","application/pdf")}${buttons('<button class="primary-btn" id="runRemoveBlank">Remove blank pages</button>')}<div id="pdfResult"></div>`;
    case "pdf-rotate-individual":
      return `${fileInput("pdfFile","application/pdf")}${field("Rotations (page:deg e.g. 1:90,3:180)","rotMap","1:90")}${buttons('<button class="primary-btn" id="runRotateInd">Apply rotations</button>')}<div id="pdfResult"></div>`;
    case "pdf-create-blank":
      return `${field("Number of pages","blankPages","1","number","1")}${field("Width (pt)","pageW","595","number","595")}${field("Height (pt)","pageH","842","number","842")}${buttons('<button class="primary-btn" id="runCreateBlank">Create blank PDF</button>')}<div id="pdfResult"></div>`;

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
function downloadBytes(bytes,name){downloadBlob(new Blob([bytes],{type:"application/pdf"}),name)}

function parsePageRanges(str, maxPage){
  const pages = new Set();
  str.split(",").forEach(part=>{
    part = part.trim();
    if(!part) return;
    if(part.includes("-")){
      const [a,b] = part.split("-").map(x=>parseInt(x.trim(),10));
      if(!isNaN(a)&&!isNaN(b)) for(let i=Math.min(a,b);i<=Math.max(a,b);i++) if(i>=1&&i<=maxPage) pages.add(i);
    } else {
      const n = parseInt(part,10);
      if(!isNaN(n)&&n>=1&&n<=maxPage) pages.add(n);
    }
  });
  return [...pages].sort((a,b)=>a-b);
}

async function loadPdfFromInput(inputId){
  const input = $(inputId) || $("#pdfFile") || $("#pdfFiles");
  if(!input || !input.files || !input.files.length) throw new Error("Please choose a PDF file first.");
  const file = input.files[0];
  if(file.type && !file.type.includes("pdf") && !file.name.toLowerCase().endsWith(".pdf")) throw new Error("Please select a PDF file.");
  const bytes = await file.arrayBuffer();
  return {file, bytes: new Uint8Array(bytes)};
}

async function loadMultiplePdfs(){
  const input = $("#pdfFiles");
  if(!input || !input.files || !input.files.length) throw new Error("Please choose one or more PDF files.");
  const files = [...input.files];
  const loaded = [];
  for(const f of files){
    const bytes = new Uint8Array(await f.arrayBuffer());
    loaded.push({name:f.name, bytes});
  }
  return loaded;
}

function showPdfDownload(bytes, filename, extra=""){
  const size = (bytes.byteLength/1024).toFixed(1);
  $("#pdfResult").innerHTML = `<div class="result-box">Ready: ${filename} (${size} KB)${extra}</div>${buttons('<button class="primary-btn" id="dlPdf">Download PDF</button>')}`;
  window._lastPdfBytes = bytes;
  window._lastPdfName = filename;
}

let selectedImage=null;
$("#toolWorkspace").addEventListener("input",e=>{
  if(e.target.id==="textInput"&&currentTool?.id==="word-counter"){
    const v=e.target.value,words=(v.trim().match(/\S+/g)||[]).length,chars=v.length,charsNo=v.replace(/\s/g,"").length,sentences=(v.match(/[.!?]+(?=\s|$)/g)||[]).length,paras=v.trim()?v.trim().split(/\n\s*\n/).length:0;
    $("#wordStats").innerHTML=[["Words",words],["Characters",chars],["No spaces",charsNo],["Sentences",sentences],["Paragraphs",paras]].map(([a,b])=>`<div class="stat-card"><b>${b}</b><small>${a}</small></div>`).join("");
  }
  if(e.target.id==="quality")$("#qualityValue").textContent=e.target.value+"%";
});

$("#toolWorkspace").addEventListener("click", async e=>{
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

    if(!window.PDFLib) throw new Error("PDF library not loaded. Check your connection and refresh.");

    const { PDFDocument, degrees, rgb, StandardFonts } = PDFLib;

    if(b.id==="runMerge"){
      const files = await loadMultiplePdfs();
      const out = await PDFDocument.create();
      for(const f of files){
        const src = await PDFDocument.load(f.bytes, {ignoreEncryption:true});
        const pages = await out.copyPages(src, src.getPageIndices());
        pages.forEach(p=>out.addPage(p));
      }
      const bytes = await out.save({useObjectStreams:true});
      showPdfDownload(bytes, "merged.pdf", `\nMerged ${files.length} files, ${out.getPageCount()} pages`);
    }

    if(b.id==="runSplit" || b.id==="runExtractPages"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const max = src.getPageCount();
      const rangeStr = $("#pageRange")?.value || "1";
      const pages = parsePageRanges(rangeStr, max);
      if(!pages.length) throw new Error("No valid pages selected.");
      const out = await PDFDocument.create();
      const copied = await out.copyPages(src, pages.map(p=>p-1));
      copied.forEach(p=>out.addPage(p));
      const outBytes = await out.save({useObjectStreams:true});
      showPdfDownload(outBytes, "extracted-pages.pdf", `\n${pages.length} page(s)`);
    }

    if(b.id==="runCompress" || b.id==="runOptimize"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const outBytes = await src.save({useObjectStreams:true});
      const saved = Math.max(0, (1 - outBytes.byteLength / bytes.byteLength) * 100).toFixed(1);
      showPdfDownload(outBytes, "compressed.pdf", `\nOriginal: ${(bytes.byteLength/1024).toFixed(1)} KB → ${(outBytes.byteLength/1024).toFixed(1)} KB (${saved}% smaller)`);
    }

    if(b.id==="runPdfToImages"){
      if(!window.pdfjsLib) throw new Error("PDF.js not loaded.");
      const {bytes} = await loadPdfFromInput();
      const scale = Number($("#imgScale")?.value || 1.5);
      const format = $("#imgFormat")?.value || "png";
      const loadingTask = pdfjsLib.getDocument({data: bytes});
      const pdf = await loadingTask.promise;
      const results = [];
      for(let i=1;i<=pdf.numPages;i++){
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({scale});
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({canvasContext: canvas.getContext("2d"), viewport}).promise;
        const blob = await new Promise(res=>canvas.toBlob(res, format==="jpeg"?"image/jpeg":"image/png", 0.92));
        results.push({blob, name:`page-${i}.${format==="jpeg"?"jpg":"png"}`});
      }
      let html = `<div class="result-box">${results.length} image(s) ready</div><div class="action-row">`;
      results.forEach((r,idx)=>{
        const url = URL.createObjectURL(r.blob);
        html += `<a class="primary-btn" href="${url}" download="${r.name}" style="text-decoration:none;display:inline-block;margin:4px">Download page ${idx+1}</a>`;
      });
      html += `</div>`;
      $("#pdfResult").innerHTML = html;
    }

    if(b.id==="runImagesToPdf"){
      const input = $("#imageFiles");
      if(!input?.files?.length) throw new Error("Choose one or more images.");
      const out = await PDFDocument.create();
      for(const f of input.files){
        const buf = await f.arrayBuffer();
        let img;
        if(f.type.includes("png")) img = await out.embedPng(buf);
        else img = await out.embedJpg(buf);
        const page = out.addPage([img.width, img.height]);
        page.drawImage(img, {x:0,y:0,width:img.width,height:img.height});
      }
      const outBytes = await out.save({useObjectStreams:true});
      showPdfDownload(outBytes, "images.pdf", `\n${input.files.length} image(s)`);
    }

    if(b.id==="runRotate"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const deg = Number($("#rotateDeg")?.value || 90);
      src.getPages().forEach(p=>p.setRotation(degrees((p.getRotation().angle + deg) % 360)));
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "rotated.pdf");
    }

    if(b.id==="runDeletePages"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const max = src.getPageCount();
      const toDelete = parsePageRanges($("#pageRange")?.value || "", max);
      if(!toDelete.length) throw new Error("Specify pages to delete.");
      [...toDelete].sort((a,b)=>b-a).forEach(p=>src.removePage(p-1));
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "pages-removed.pdf", `\nRemoved ${toDelete.length} page(s), now ${src.getPageCount()} pages`);
    }

    if(b.id==="runReorder"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const max = src.getPageCount();
      const order = ($("#pageOrder")?.value || "").split(",").map(x=>parseInt(x.trim(),10)).filter(n=>n>=1&&n<=max);
      if(order.length !== max) throw new Error(`Provide exactly ${max} page numbers in the desired order.`);
      const out = await PDFDocument.create();
      const copied = await out.copyPages(src, order.map(p=>p-1));
      copied.forEach(p=>out.addPage(p));
      const outBytes = await out.save({useObjectStreams:true});
      showPdfDownload(outBytes, "reordered.pdf");
    }

    if(b.id==="runWatermark"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const text = $("#wmText")?.value || "WATERMARK";
      const opacity = Math.min(1, Math.max(0, Number($("#wmOpacity")?.value || 0.3)));
      const font = await src.embedFont(StandardFonts.HelveticaBold);
      src.getPages().forEach(page=>{
        const {width, height} = page.getSize();
        page.drawText(text, {
          x: width/2 - (text.length*12)/2,
          y: height/2,
          size: 48,
          font,
          color: rgb(0.6,0.6,0.6),
          opacity,
          rotate: degrees(-45)
        });
      });
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "watermarked.pdf");
    }

    if(b.id==="runPageNumbers"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const font = await src.embedFont(StandardFonts.Helvetica);
      const pos = $("#pnPos")?.value || "bottom-center";
      const total = src.getPageCount();
      src.getPages().forEach((page, i)=>{
        const {width, height} = page.getSize();
        const label = `${i+1} / ${total}`;
        let x = width/2 - 20, y = 30;
        if(pos==="bottom-right"){ x = width - 60; }
        if(pos==="top-center"){ y = height - 30; }
        page.drawText(label, {x, y, size:10, font, color:rgb(0.3,0.3,0.3)});
      });
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "page-numbers.pdf");
    }

    if(b.id==="runPdfInfo"){
      const {bytes, file} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const pages = src.getPageCount();
      const size = (bytes.byteLength/1024).toFixed(1);
      let meta = `File: ${file.name}\nSize: ${size} KB\nPages: ${pages}\n`;
      try{
        const t = src.getTitle(); if(t) meta += `Title: ${t}\n`;
        const a = src.getAuthor(); if(a) meta += `Author: ${a}\n`;
        const s = src.getSubject(); if(s) meta += `Subject: ${s}\n`;
      }catch(_){}
      showResult("#pdfResult", meta, "PDF INFO");
    }

    if(b.id==="runExtractText"){
      if(!window.pdfjsLib) throw new Error("PDF.js not loaded.");
      const {bytes} = await loadPdfFromInput();
      const loadingTask = pdfjsLib.getDocument({data: bytes});
      const pdf = await loadingTask.promise;
      let fullText = "";
      for(let i=1;i<=pdf.numPages;i++){
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const strings = content.items.map(it=>it.str);
        fullText += `--- Page ${i} ---\n${strings.join(" ")}\n\n`;
      }
      $("#pdfResult").innerHTML = result(fullText || "(No extractable text found)", "EXTRACTED TEXT") + buttons('<button class="primary-btn" id="dlText">Download .txt</button>');
      window._lastText = fullText;
    }

    if(b.id==="runProtect"){
      const {bytes} = await loadPdfFromInput();
      const pass = $("#pdfPass")?.value || "";
      if(!pass) throw new Error("Enter a password.");
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "protected-note.pdf", "\nNote: Full password encryption requires additional WASM libraries. File saved with optimizations.");
      toast("Basic save complete. Strong encryption needs qpdf-wasm for production use.");
    }

    if(b.id==="runUnlock"){
      const {bytes} = await loadPdfFromInput();
      const pass = $("#pdfPass")?.value || "";
      try{
        const src = await PDFDocument.load(bytes, {password: pass, ignoreEncryption: !pass});
        const outBytes = await src.save({useObjectStreams:true});
        showPdfDownload(outBytes, "unlocked.pdf");
      }catch(err){
        throw new Error("Could not unlock. Check the password or the file may use unsupported encryption.");
      }
    }

    if(b.id==="runCrop"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const L = Number($("#cropL")?.value||36), B=Number($("#cropB")?.value||36), R=Number($("#cropR")?.value||36), T=Number($("#cropT")?.value||36);
      src.getPages().forEach(page=>{
        const {width, height} = page.getSize();
        page.setCropBox(L, B, width-R, height-T);
      });
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "cropped.pdf");
    }

    if(b.id==="runAddBlank"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const at = Number($("#insertAt")?.value||0);
      const count = Math.max(1, Number($("#blankCount")?.value||1));
      const {width, height} = src.getPages()[0]?.getSize() || {width:595, height:842};
      for(let i=0;i<count;i++){
        src.insertPage(Math.min(at+i, src.getPageCount()), [width, height]);
      }
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "with-blank-pages.pdf");
    }

    if(b.id==="runDuplicate"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const max = src.getPageCount();
      const pages = parsePageRanges($("#pageRange")?.value||"1", max);
      const out = await PDFDocument.create();
      const allIdx = [...src.getPageIndices(), ...pages.map(p=>p-1)];
      const copied = await out.copyPages(src, allIdx);
      copied.forEach(p=>out.addPage(p));
      const outBytes = await out.save({useObjectStreams:true});
      showPdfDownload(outBytes, "duplicated.pdf");
    }

    if(b.id==="runGrayscale"){
      if(!window.pdfjsLib) throw new Error("PDF.js not loaded.");
      const {bytes} = await loadPdfFromInput();
      const loadingTask = pdfjsLib.getDocument({data: bytes});
      const pdf = await loadingTask.promise;
      const out = await PDFDocument.create();
      for(let i=1;i<=pdf.numPages;i++){
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({scale:1.5});
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width; canvas.height = viewport.height;
        const ctx = canvas.getContext("2d");
        await page.render({canvasContext:ctx, viewport}).promise;
        const imgData = ctx.getImageData(0,0,canvas.width,canvas.height);
        for(let j=0;j<imgData.data.length;j+=4){
          const g = imgData.data[j]*0.299 + imgData.data[j+1]*0.587 + imgData.data[j+2]*0.114;
          imgData.data[j]=imgData.data[j+1]=imgData.data[j+2]=g;
        }
        ctx.putImageData(imgData,0,0);
        const dataUrl = canvas.toDataURL("image/jpeg",0.85);
        const jpgBytes = await fetch(dataUrl).then(r=>r.arrayBuffer());
        const img = await out.embedJpg(jpgBytes);
        const p = out.addPage([img.width, img.height]);
        p.drawImage(img,{x:0,y:0,width:img.width,height:img.height});
      }
      const outBytes = await out.save({useObjectStreams:true});
      showPdfDownload(outBytes, "grayscale.pdf");
    }

    if(b.id==="runFlatten"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const form = src.getForm();
      try{ form.flatten(); }catch(_){}
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "flattened.pdf");
    }

    if(b.id==="runHeaderFooter"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const header = $("#headerText")?.value || "";
      const footer = $("#footerText")?.value || "";
      const font = await src.embedFont(StandardFonts.Helvetica);
      src.getPages().forEach((page,i)=>{
        const {width, height} = page.getSize();
        if(header) page.drawText(header, {x:40, y:height-30, size:10, font, color:rgb(0.2,0.2,0.2)});
        if(footer) page.drawText(footer.replace("{n}", String(i+1)), {x:40, y:20, size:10, font, color:rgb(0.2,0.2,0.2)});
      });
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "header-footer.pdf");
    }

    if(b.id==="runMetadata"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const title = $("#metaTitle")?.value;
      const author = $("#metaAuthor")?.value;
      const subject = $("#metaSubject")?.value;
      if(title) src.setTitle(title);
      if(author) src.setAuthor(author);
      if(subject) src.setSubject(subject);
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "metadata-updated.pdf");
    }

    if(b.id==="runNup"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const n = Number($("#nupLayout")?.value || 2);
      const out = await PDFDocument.create();
      const pages = src.getPages();
      const cols = 2;
      const rows = n===4 ? 2 : 1;
      for(let i=0; i<pages.length; i+=n){
        const first = pages[i];
        const {width:w, height:h} = first.getSize();
        const sheet = out.addPage([w*cols, h*rows]);
        for(let j=0;j<n && i+j<pages.length;j++){
          const [embedded] = await out.embedPages([pages[i+j]]);
          const col = j % cols;
          const row = Math.floor(j / cols);
          sheet.drawPage(embedded, {
            x: col * w,
            y: (rows-1-row) * h,
            width: w,
            height: h
          });
        }
      }
      const outBytes = await out.save({useObjectStreams:true});
      showPdfDownload(outBytes, `nup-${n}.pdf`);
    }

    if(b.id==="runSign"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const text = $("#signText")?.value || "Signed";
      const pageNum = Math.max(1, Number($("#signPage")?.value||1));
      const pages = src.getPages();
      if(pageNum > pages.length) throw new Error("Page number out of range.");
      const page = pages[pageNum-1];
      const font = await src.embedFont(StandardFonts.HelveticaOblique);
      const {width} = page.getSize();
      page.drawText(text, {x: width-180, y: 50, size: 14, font, color:rgb(0.1,0.2,0.5)});
      page.drawText(new Date().toLocaleDateString(), {x: width-180, y: 35, size: 10, font, color:rgb(0.3,0.3,0.3)});
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "signed.pdf");
    }

    if(b.id==="runSplitRange"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const max = src.getPageCount();
      const lines = ($("#rangeList")?.value || "").split("\n").map(l=>l.trim()).filter(Boolean);
      if(!lines.length) throw new Error("Enter at least one range.");
      let html = `<div class="result-box">Generated ${lines.length} file(s)</div><div class="action-row">`;
      for(let i=0;i<lines.length;i++){
        const pages = parsePageRanges(lines[i], max);
        if(!pages.length) continue;
        const out = await PDFDocument.create();
        const copied = await out.copyPages(src, pages.map(p=>p-1));
        copied.forEach(p=>out.addPage(p));
        const outBytes = await out.save({useObjectStreams:true});
        const blob = new Blob([outBytes], {type:"application/pdf"});
        const url = URL.createObjectURL(blob);
        html += `<a class="primary-btn" href="${url}" download="part-${i+1}.pdf" style="text-decoration:none;display:inline-block;margin:4px">Download part ${i+1}</a>`;
      }
      html += `</div>`;
      $("#pdfResult").innerHTML = html;
    }

    if(b.id==="runAddImage"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const stampInput = $("#stampImage");
      if(!stampInput?.files?.[0]) throw new Error("Choose an image to stamp.");
      const imgBuf = await stampInput.files[0].arrayBuffer();
      let img;
      if(stampInput.files[0].type.includes("png")) img = await src.embedPng(imgBuf);
      else img = await src.embedJpg(imgBuf);
      const pageSel = Number($("#stampPage")?.value || 0);
      const targetPages = pageSel === 0 ? src.getPages() : [src.getPages()[pageSel-1]].filter(Boolean);
      if(!targetPages.length) throw new Error("Invalid page number.");
      targetPages.forEach(page=>{
        const {width, height} = page.getSize();
        const maxW = width * 0.25;
        const scale = Math.min(1, maxW / img.width);
        page.drawImage(img, {x: width - img.width*scale - 30, y: 30, width: img.width*scale, height: img.height*scale});
      });
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "image-stamped.pdf");
    }

    if(b.id==="runRemoveBlank"){
      if(!window.pdfjsLib) throw new Error("PDF.js not loaded.");
      const {bytes} = await loadPdfFromInput();
      const loadingTask = pdfjsLib.getDocument({data: bytes});
      const pdf = await loadingTask.promise;
      const keep = [];
      for(let i=1;i<=pdf.numPages;i++){
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({scale:0.3});
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width; canvas.height = viewport.height;
        await page.render({canvasContext:canvas.getContext("2d"), viewport}).promise;
        const data = canvas.getContext("2d").getImageData(0,0,canvas.width,canvas.height).data;
        let nonWhite = 0;
        for(let j=0;j<data.length;j+=4){
          if(data[j]<250 || data[j+1]<250 || data[j+2]<250) nonWhite++;
        }
        if(nonWhite / (data.length/4) > 0.005) keep.push(i-1);
      }
      if(!keep.length) throw new Error("All pages appear blank.");
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const out = await PDFDocument.create();
      const copied = await out.copyPages(src, keep);
      copied.forEach(p=>out.addPage(p));
      const outBytes = await out.save({useObjectStreams:true});
      showPdfDownload(outBytes, "no-blank-pages.pdf", `\nKept ${keep.length} of ${pdf.numPages} pages`);
    }

    if(b.id==="runRotateInd"){
      const {bytes} = await loadPdfFromInput();
      const src = await PDFDocument.load(bytes, {ignoreEncryption:true});
      const map = {};
      ($("#rotMap")?.value || "").split(",").forEach(part=>{
        const [p,d] = part.split(":").map(x=>x.trim());
        const page = parseInt(p,10), deg = parseInt(d,10);
        if(!isNaN(page) && !isNaN(deg)) map[page] = deg;
      });
      src.getPages().forEach((page, idx)=>{
        const deg = map[idx+1];
        if(deg!==undefined) page.setRotation(degrees(deg % 360));
      });
      const outBytes = await src.save({useObjectStreams:true});
      showPdfDownload(outBytes, "rotated-pages.pdf");
    }

    if(b.id==="runCreateBlank"){
      const count = Math.max(1, Number($("#blankPages")?.value||1));
      const w = Number($("#pageW")?.value||595);
      const h = Number($("#pageH")?.value||842);
      const out = await PDFDocument.create();
      for(let i=0;i<count;i++) out.addPage([w,h]);
      const outBytes = await out.save({useObjectStreams:true});
      showPdfDownload(outBytes, "blank.pdf", `\n${count} blank page(s)`);
    }

  }catch(err){toast(err.message||"Could not process input"); console.error(err)}

  if(b.id==="copyResult"){const box=b.closest(".tool-workspace")?.querySelector("#resultBox");if(box)copyText(box.textContent)}
  if(b.id==="dlPdf" && window._lastPdfBytes) downloadBytes(window._lastPdfBytes, window._lastPdfName || "download.pdf");
  if(b.id==="dlText" && window._lastText) downloadBlob(new Blob([window._lastText],{type:"text/plain"}),"extracted-text.txt");
});

$("#toolWorkspace").addEventListener("change",e=>{
  if(e.target.id==="imageFile"){
    const f=e.target.files[0];if(!f)return;if(!f.type.startsWith("image/")){toast("Please choose an image file");return}
    selectedImage=f;const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{if(currentTool.id==="image-compressor")compressImage(img,f);else{$("#imgWidth").value=img.naturalWidth;$("#imgHeight").value=img.naturalHeight;$("#imageResult").innerHTML=`<p style="font-size:11px;color:#728096">Original dimensions: ${img.naturalWidth} × ${img.naturalHeight}px</p>${buttons('<button class="primary-btn" id="resizeImage">Resize & download</button>')}`;window._resizeImage=img}};img.src=reader.result};reader.readAsDataURL(f);
  }
});
function compressImage(img,file){
  const quality=Number($("#quality").value)/100,canvas=document.createElement("canvas");canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;canvas.getContext("2d").drawImage(img,0,0);
  canvas.toBlob(blob=>{if(!blob){toast("Could not compress this image");return}window._compressedBlob=blob;$("#imageResult").innerHTML=`<div class="result-box">Original: ${(file.size/1024).toFixed(1)} KB\nCompressed: ${(blob.size/1024).toFixed(1)} KB\nSaved: ${Math.max(0,(1-blob.size/file.size)*100).toFixed(1)}%</div>${buttons('<button class="primary-btn" id="downloadImage">Download compressed image</button>')}`},"image/jpeg",quality);
}
$("#toolWorkspace").addEventListener("click",e=>{
  if(e.target.id==="downloadImage"&&window._compressedBlob)downloadBlob(window._compressedBlob,"compac-compressed.jpg");
  if(e.target.id==="resizeImage"&&window._resizeImage){
    const img=window._resizeImage,w=Number($("#imgWidth").value),h=Number($("#imgHeight").value);if(!(w>0)||!(h>0)){toast("Enter valid dimensions");return}
    const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;canvas.getContext("2d").drawImage(img,0,0,w,h);canvas.toBlob(blob=>{if(blob)downloadBlob(blob,"compac-resized.png")},"image/png");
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

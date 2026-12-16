const tools=[
["word","Word Counter","Text","Count words, characters and sentences.","✎"],
["case","Text Case Converter","Text","Convert uppercase, lowercase, title and sentence case.","Aa"],
["clean","Whitespace Cleaner","Text","Remove extra spaces and blank lines.","≋"],
["reverse","Reverse Text","Text","Reverse characters or word order.","⇄"],
["sort","Sort Lines","Text","Sort lines or remove duplicates.","↕"],
["json","JSON Formatter","Developer","Validate, format or minify JSON.","{}"],
["base64","Base64 Encoder / Decoder","Developer","Encode or decode UTF-8 text.","⇆"],
["html","HTML Entity Encoder","Developer","Escape or decode HTML entities.","</>"],
["slug","URL Slug Generator","Developer","Create clean URL slugs.","🔗"],
["csv","CSV to JSON","Developer","Convert CSV data into JSON.","▤"],
["calc","Calculator","Math","Evaluate arithmetic safely.","＋"],
["percent","Percentage Calculator","Math","Calculate a percentage of a number.","％"],
["random","Random Number Generator","Math","Generate random numbers in a range.","⚄"],
["unit","Unit Converter","Math","Convert distance, weight and temperature.","↔"],
["date","Date Difference","Math","Find the number of days between dates.","◷"],
["password","Password Generator","Security","Generate a random password in your browser.","✧"],
["color","Color Converter","Design","Convert HEX colours to RGB.","◉"],
["image","Image Compressor","Images","Compress images in your browser.","▧"],
["resize","Image Resizer","Images","Resize images and download them.","⌗"],
["read","Reading Time","Text","Estimate reading time.","📖"]
].map(x=>({id:x[0],name:x[1],category:x[2],desc:x[3],icon:x[4]}));
const grid=document.getElementById("toolGrid"),modal=document.getElementById("modal"),body=document.getElementById("toolBody"),result=document.getElementById("result");
let category="All";
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menu").onclick=()=>document.querySelector("header").classList.toggle("open");
const categories=["All",...new Set(tools.map(t=>t.category))],bar=document.getElementById("categories");
bar.innerHTML=categories.map(c=>'<button class="chip '+(c==="All"?"active":"")+'" data-category="'+c+'">'+c+'</button>').join("");
bar.onclick=e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;bar.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));draw(document.getElementById("search").value)};
function draw(q=""){const list=tools.filter(t=>(category==="All"||t.category===category)&&(t.name+" "+t.desc+" "+t.category).toLowerCase().includes(q.toLowerCase()));grid.innerHTML=list.length?list.map(t=>'<button class="tool" data-id="'+t.id+'"><span class="tool-icon">'+t.icon+'</span><small class="category">'+t.category+'</small><strong>'+t.name+'</strong><small>'+t.desc+'</small></button>').join(""):'<p class="muted">No tools found.</p>'}
draw();document.getElementById("search").oninput=e=>draw(e.target.value);
grid.onclick=e=>{const b=e.target.closest("[data-id]");if(b)openTool(b.dataset.id)};
function openTool(id){const t=tools.find(x=>x.id===id);document.getElementById("toolTitle").textContent=t.name;result.innerHTML="";
let form='<label>Text</label><textarea id="inputText" placeholder="Type or paste text here..."></textarea>';
if(["case","base64","html","json","reverse","sort"].includes(id)){let opts={case:["upper|UPPERCASE","lower|lowercase","title|Title Case","sentence|Sentence case"],base64:["encode|Encode","decode|Decode"],html:["encode|Encode HTML","decode|Decode HTML"],json:["pretty|Format JSON","minify|Minify JSON"],reverse:["chars|Reverse characters","words|Reverse word order"],sort:["asc|A to Z","desc|Z to A","unique|Remove duplicate lines"]}[id];form+='<select id="mode">'+opts.map(x=>'<option value="'+x.split("|")[0]+'">'+x.split("|")[1]+'</option>').join("")+'</select>'}
if(id==="password")form='<label>Length (8–64)</label><input id="length" type="number" min="8" max="64" value="18"><label><input id="symbols" type="checkbox" checked> Include symbols</label>';
if(id==="calc")form='<label>Expression</label><input id="expression" placeholder="(12 + 8) * 3">';
if(id==="percent")form='<label>Percentage</label><input id="pct" type="number" placeholder="15"><label>Number</label><input id="base" type="number" placeholder="200">';
if(id==="random")form='<label>Minimum</label><input id="min" type="number" value="1"><label>Maximum</label><input id="max" type="number" value="100">';
if(id==="unit")form='<select id="unit"><option value="km">Kilometres to miles</option><option value="mi">Miles to kilometres</option><option value="kg">Kilograms to pounds</option><option value="lb">Pounds to kilograms</option><option value="c">Celsius to Fahrenheit</option><option value="f">Fahrenheit to Celsius</option></select><label>Value</label><input id="number" type="number">';
if(id==="date")form='<label>Start date</label><input id="start" type="date"><label>End date</label><input id="end" type="date">';
if(id==="slug")form='<label>Page title</label><input id="title" placeholder="My new page title">';
if(id==="color")form='<label>HEX colour</label><input id="hex" value="#53e7ed">';
if(id==="csv")form+='<p class="hint">First row must contain column headings.</p>';
if(id==="image"||id==="resize")form='<label>Image file</label><input id="file" type="file" accept="image/*">'+(id==="image"?'<label>Quality (10–100)</label><input id="quality" type="number" value="75">':'<label>Width in pixels</label><input id="width" type="number" value="800"><label>Height (optional)</label><input id="height" type="number">')+'<label>Output format</label><select id="format"><option value="image/jpeg">JPEG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select>';
body.innerHTML=form+'<button class="run" id="run">Run tool</button>';modal.classList.add("open");document.getElementById("run").onclick=()=>run(id)}
function calc(s){s=s.replace(/×/g,"*").replace(/÷/g,"/").replace(/\s/g,"");if(!s||!/^[0-9.+*/()%\-]+$/.test(s))throw Error("Use numbers and basic operators only.");let i=0;function expr(){let v=term();while(s[i]==="+"||s[i]==="-"){let o=s[i++],r=term();v=o==="+"?v+r:v-r}return v}function term(){let v=factor();while(["*","/","%"].includes(s[i])){let o=s[i++],r=factor();if(!r&&(o==="/"||o==="%"))throw Error("Cannot divide by zero.");v=o==="*"?v*r:o==="/"?v/r:v%r}return v}function factor(){if(s[i]==="+"){i++;return factor()}if(s[i]==="-"){i++;return-factor()}if(s[i]==="("){i++;let v=expr();if(s[i++]!==")")throw Error("Missing closing bracket.");return v}let m=s.slice(i).match(/^(?:\d+\.?\d*|\.\d+)/);if(!m)throw Error("Check the expression.");i+=m[0].length;return Number(m[0])}let n=expr();if(i!==s.length||!Number.isFinite(n))throw Error("Invalid expression.");return n}
function csvParse(s){let rows=[],row=[],cell="",q=false;for(let i=0;i<s.length;i++){let c=s[i];if(c==='"'&&q&&s[i+1]==='"'){cell+='"';i++}else if(c==='"')q=!q;else if(c===","&&!q){row.push(cell);cell=""}else if((c==="\n"||c==="\r")&&!q){if(c==="\r"&&s[i+1]==="\n")i++;row.push(cell);if(row.some(x=>x!==""))rows.push(row);row=[];cell=""}else cell+=c}row.push(cell);if(row.some(x=>x!==""))rows.push(row);if(q||rows.length<2)throw Error("Provide valid CSV with a header and data row.");let keys=rows.shift();return rows.map(r=>Object.fromEntries(keys.map((k,i)=>[k,r[i]||""])))}
function show(out){result.textContent=out;let a=document.createElement("button");a.className="result-button";a.textContent="Copy result";a.onclick=()=>navigator.clipboard.writeText(out).then(()=>a.textContent="Copied").catch(()=>a.textContent="Copy unavailable");let d=document.createElement("button");d.className="result-button";d.textContent="Download .txt";d.onclick=()=>{let x=document.createElement("a");x.href=URL.createObjectURL(new Blob([out],{type:"text/plain"}));x.download="bhadex-tools-result.txt";x.click();URL.revokeObjectURL(x.href)};let wrap=document.createElement("div");wrap.className="result-actions";wrap.append(a,d);result.append(wrap)}
function run(id){let v=(document.getElementById("inputText")||{}).value||"",out="";try{
if(id==="word")out=(v.trim()?v.trim().split(/\s+/).length:0)+" words · "+v.length+" characters · "+(v.match(/[.!?]+/g)||[]).length+" sentences";
if(id==="case"){let m=document.getElementById("mode").value;out=m==="upper"?v.toUpperCase():m==="lower"?v.toLowerCase():m==="title"?v.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()):v.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g,c=>c.toUpperCase())}
if(id==="clean")out=v.replace(/[ \t]+/g," ").replace(/\n{3,}/g,"\n\n").trim();
if(id==="reverse")out=document.getElementById("mode").value==="chars"?Array.from(v).reverse().join(""):v.trim().split(/\s+/).reverse().join(" ");
if(id==="sort"){let a=v.split(/\r?\n/),m=document.getElementById("mode").value;out=(m==="unique"?[...new Set(a)]:a.sort((x,y)=>x.localeCompare(y)*(m==="desc"?-1:1))).join("\n")}
if(id==="json"){let j=JSON.parse(v);out=document.getElementById("mode").value==="pretty"?JSON.stringify(j,null,2):JSON.stringify(j)}
if(id==="base64")out=document.getElementById("mode").value==="encode"?btoa(unescape(encodeURIComponent(v))):decodeURIComponent(escape(atob(v.trim())));
if(id==="html"){let e=document.createElement("textarea");if(document.getElementById("mode").value==="encode"){e.textContent=v;out=e.innerHTML}else{e.innerHTML=v;out=e.value}}
if(id==="slug")out=document.getElementById("title").value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
if(id==="csv")out=JSON.stringify(csvParse(v),null,2);
if(id==="calc")out=String(calc(document.getElementById("expression").value));
if(id==="percent")out=String(Number(document.getElementById("pct").value)*Number(document.getElementById("base").value)/100);
if(id==="random"){let min=Math.ceil(Number(document.getElementById("min").value)),max=Math.floor(Number(document.getElementById("max").value));if(!Number.isSafeInteger(min)||!Number.isSafeInteger(max)||max<min||max-min>1e9)throw Error("Enter a valid range.");let a=new Uint32Array(1);crypto.getRandomValues(a);out=String(min+a[0]%(max-min+1))}
if(id==="unit"){let n=Number(document.getElementById("number").value),u=document.getElementById("unit").value;if(!Number.isFinite(n))throw Error("Enter a valid number.");out=String(({km:n*.621371,mi:n/0.621371,kg:n*2.20462,lb:n/2.20462,c:n*9/5+32,f:(n-32)*5/9})[u])}
if(id==="date"){let a=new Date(document.getElementById("start").value+"T00:00:00Z"),b=new Date(document.getElementById("end").value+"T00:00:00Z");if(isNaN(a)||isNaN(b))throw Error("Choose both dates.");out=Math.round(Math.abs(b-a)/86400000)+" days"}
if(id==="password"){let n=Math.min(64,Math.max(8,Number(document.getElementById("length").value)||18)),c="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";if(document.getElementById("symbols").checked)c+="!@#$%&*_-+=";let a=new Uint32Array(n);crypto.getRandomValues(a);out=Array.from(a,x=>c[x%c.length]).join("")}
if(id==="read"){let n=v.trim()?v.trim().split(/\s+/).length:0;out=n+" words · about "+Math.max(1,Math.ceil(n/200))+" minute(s) to read"}
if(id==="color"){let h=document.getElementById("hex").value.trim().replace("#","");if(!/^[0-9a-f]{3}$|^[0-9a-f]{6}$/i.test(h))throw Error("Enter a valid HEX colour.");if(h.length===3)h=h.split("").map(x=>x+x).join("");let n=parseInt(h,16);out="HEX: #"+h.toUpperCase()+"\nRGB: "+(n>>16)+", "+((n>>8)&255)+", "+(n&255);let sw=document.createElement("span");sw.className="swatch";sw.style.background="#"+h;result.append(sw)}
if(id==="image"||id==="resize"){imageTool(id);return}
show(out)}catch(e){result.textContent="Please check your input: "+e.message}}
function imageTool(id){let f=document.getElementById("file").files[0];if(!f)throw Error("Choose an image first.");if(!f.type.startsWith("image/"))throw Error("Choose an image file.");let reader=new FileReader();reader.onload=()=>{let img=new Image();img.onload=()=>{let w=img.width,h=img.height;if(id==="resize"){w=Math.max(1,Math.min(6000,Number(document.getElementById("width").value)||w));h=document.getElementById("height").value?Math.max(1,Math.min(6000,Number(document.getElementById("height").value))):Math.round(img.height*w/img.width)}let c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(img,0,0,w,h);let fmt=document.getElementById("format").value,q=id==="image"?Math.min(1,Math.max(.1,(Number(document.getElementById("quality").value)||75)/100)):.92;c.toBlob(blob=>{if(!blob){result.textContent="Could not process this image.";return}let url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="bhadex-tools-image."+fmt.split("/")[1];a.textContent="Download processed image";a.className="download-link";result.textContent="Original "+(f.size/1024).toFixed(1)+" KB · New "+(blob.size/1024).toFixed(1)+" KB · "+w+" × "+h+" px";result.append(a)},fmt,q)};img.onerror=()=>result.textContent="Could not read this image.";img.src=reader.result};reader.readAsDataURL(f)}
document.getElementById("close").onclick=()=>modal.classList.remove("open");
modal.onclick=e=>{if(e.target===modal)modal.classList.remove("open")};
document.onkeydown=e=>{if(e.key==="Escape")modal.classList.remove("open")};

const tools=[
{id:"word",name:"Word Counter",desc:"Count words, characters and sentences.",icon:"✎"},
{id:"case",name:"Text Case Converter",desc:"Switch text between uppercase and lowercase.",icon:"Aa"},
{id:"clean",name:"Whitespace Cleaner",desc:"Remove extra spaces and blank lines.",icon:"≋"},
{id:"json",name:"JSON Formatter",desc:"Format and validate JSON text.",icon:"{}"},
{id:"base64",name:"Base64 Encoder",desc:"Encode or decode Base64 text.",icon:"⇄"},
{id:"password",name:"Password Generator",desc:"Generate a strong random password.",icon:"✧"},
{id:"calc",name:"Basic Calculator",desc:"Calculate a simple math expression.",icon:"＋"},
{id:"unit",name:"Unit Converter",desc:"Convert distance, weight and temperature.",icon:"↔"},
{id:"slug",name:"URL Slug Generator",desc:"Turn a title into a clean URL slug.",icon:"🔗"},
{id:"read",name:"Reading Time",desc:"Estimate how long text takes to read.",icon:"◷"}
];
const grid=document.getElementById("toolGrid"),modal=document.getElementById("modal"),body=document.getElementById("toolBody"),result=document.getElementById("result");
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menu").onclick=()=>document.querySelector("header").classList.toggle("open");
function draw(q=""){grid.innerHTML=tools.filter(t=>(t.name+" "+t.desc).toLowerCase().includes(q.toLowerCase())).map(t=>'<button class="tool" data-id="'+t.id+'"><span>'+t.icon+'</span><strong>'+t.name+'</strong><small>'+t.desc+'</small></button>').join("")}
draw();document.getElementById("search").addEventListener("input",e=>draw(e.target.value));
grid.addEventListener("click",e=>{const card=e.target.closest("[data-id]");if(card)openTool(card.dataset.id)});
function openTool(id){const t=tools.find(x=>x.id===id);document.getElementById("toolTitle").textContent=t.name;result.textContent="";
const textArea='<label>Your text</label><textarea id="inputText" placeholder="Type or paste text here..."></textarea>';
let form=textArea;
if(id==="case")form+='<select id="mode"><option value="upper">UPPERCASE</option><option value="lower">lowercase</option><option value="title">Title Case</option></select>';
if(id==="base64")form+='<select id="mode"><option value="encode">Encode</option><option value="decode">Decode</option></select>';
if(id==="password")form='<label>Password length</label><input id="length" type="number" min="8" max="64" value="18">';
if(id==="calc")form='<label>Expression</label><input id="expression" placeholder="Example: (12 + 8) * 3">';
if(id==="unit")form='<select id="unit"><option value="km">Kilometres to miles</option><option value="kg">Kilograms to pounds</option><option value="c">Celsius to Fahrenheit</option></select><input id="number" type="number" placeholder="Value">';
if(id==="slug")form='<label>Page title</label><input id="title" placeholder="My new page title">';
body.innerHTML=form+'<button class="run" id="run">Run tool</button>';modal.classList.add("open");
document.getElementById("run").onclick=()=>run(id)}
function run(id){const v=(document.getElementById("inputText")||{}).value||"";try{let out="";
if(id==="word"){const n=v.trim()?v.trim().split(/\s+/).length:0;out=n+" words · "+v.length+" characters · "+(v.match(/[.!?]+/g)||[]).length+" sentences"}
if(id==="case"){const m=document.getElementById("mode").value;out=m==="upper"?v.toUpperCase():m==="lower"?v.toLowerCase():v.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())}
if(id==="clean")out=v.replace(/[ \t]+/g," ").replace(/\n{3,}/g,"\n\n").trim();
if(id==="json")out=JSON.stringify(JSON.parse(v),null,2);
if(id==="base64")out=document.getElementById("mode").value==="encode"?btoa(unescape(encodeURIComponent(v))):decodeURIComponent(escape(atob(v.trim())));
if(id==="password"){const n=Math.min(64,Math.max(8,Number(document.getElementById("length").value)||18));const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*";const a=new Uint32Array(n);crypto.getRandomValues(a);out=Array.from(a,x=>chars[x%chars.length]).join("")}
if(id==="calc"){const s=document.getElementById("expression").value;if(!/^[0-9+*/().%\s-]+$/.test(s))throw Error("Use numbers and basic operators only.");out=String(Function('"use strict";return ('+s+')')())}
if(id==="unit"){const n=Number(document.getElementById("number").value),u=document.getElementById("unit").value;out=String(u==="km"?n*.621371:u==="kg"?n*2.20462:n*9/5+32)}
if(id==="slug")out=document.getElementById("title").value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
if(id==="read"){const n=v.trim()?v.trim().split(/\s+/).length:0;out=n+" words · about "+Math.max(1,Math.ceil(n/200))+" minute(s) to read"}
result.textContent=out}catch(e){result.textContent="Please check your input: "+e.message}}
document.getElementById("close").onclick=()=>modal.classList.remove("open");
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("open")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")modal.classList.remove("open")});
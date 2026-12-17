(() => {
'use strict';
const root=document.getElementById('hbTerminal');
if(!root)return;
const out=root.querySelector('#hbTerminalOutput');
const input=root.querySelector('#hbTerminalInput');
const print=(s='',cls='')=>{const d=document.createElement('div');d.className='hb-term-line'+(cls?' '+cls:'');d.textContent=String(s);out.appendChild(d);out.scrollTop=out.scrollHeight;};
const lines=s=>String(s).split('\n').forEach(x=>print(x));
const TOPICS={
  "ohms-law": {
    "id": "ohms-law",
    "cat": "engineering",
    "desc": "Voltage, current and resistance relationship.",
    "formula": "V = I × R",
    "related": [
      "power",
      "voltage",
      "current",
      "resistance"
    ]
  },
  "voltage-divider": {
    "id": "voltage-divider",
    "cat": "engineering",
    "desc": "Output of two series resistors.",
    "formula": "Vout = Vin × R2 / (R1 + R2)",
    "related": [
      "resistance",
      "voltage"
    ]
  },
  "series-resistance": {
    "id": "series-resistance",
    "cat": "engineering",
    "desc": "Total resistance in series.",
    "formula": "Rt = R1 + R2 + ...",
    "related": [
      "parallel-resistance"
    ]
  },
  "parallel-resistance": {
    "id": "parallel-resistance",
    "cat": "engineering",
    "desc": "Two-resistor parallel equivalent.",
    "formula": "Rt = R1R2/(R1+R2)",
    "related": [
      "series-resistance"
    ]
  },
  "capacitive-reactance": {
    "id": "capacitive-reactance",
    "cat": "engineering",
    "desc": "AC opposition from a capacitor.",
    "formula": "Xc = 1/(2πfC)",
    "related": [
      "capacitor",
      "frequency"
    ]
  },
  "inductive-reactance": {
    "id": "inductive-reactance",
    "cat": "engineering",
    "desc": "AC opposition from an inductor.",
    "formula": "Xl = 2πfL",
    "related": [
      "inductor",
      "frequency"
    ]
  },
  "resistivity": {
    "id": "resistivity",
    "cat": "engineering",
    "desc": "Material property describing resistance to current flow.",
    "formula": "R = ρL/A",
    "related": [
      "conductivity"
    ]
  },
  "apparent-power": {
    "id": "apparent-power",
    "cat": "engineering",
    "desc": "AC apparent power.",
    "formula": "S = V × I",
    "related": [
      "real-power",
      "reactive-power"
    ]
  },
  "reactive-power": {
    "id": "reactive-power",
    "cat": "engineering",
    "desc": "Reactive AC power.",
    "formula": "Q = √(S² − P²)",
    "related": [
      "apparent-power"
    ]
  },
  "power-factor": {
    "id": "power-factor",
    "cat": "engineering",
    "desc": "Ratio of real to apparent power.",
    "formula": "PF = P/S",
    "related": [
      "real-power"
    ]
  },
  "nyquist": {
    "id": "nyquist",
    "cat": "engineering",
    "desc": "Sampling theorem for band-limited signals.",
    "formula": "fs > 2fmax",
    "related": [
      "sampling"
    ]
  }
};
const ALIASES={"ohms-law":{"id":"ohms-law","cat":"engineering","desc":"Voltage, current and resistance relationship.","formula":"V = I × R","related":["power","voltage","current","resistance"]},
"voltage-divider":{"id":"voltage-divider","cat":"engineering","desc":"Output of two series resistors.","formula":"Vout = Vin × R2 / (R1 + R2)","related":["resistance","voltage"]},
"series-resistance":{"id":"series-resistance","cat":"engineering","desc":"Total resistance in series.","formula":"Rt = R1 + R2 + ...","related":["parallel-resistance"]},
"parallel-resistance":{"id":"parallel-resistance","cat":"engineering","desc":"Two-resistor parallel equivalent.","formula":"Rt = R1R2/(R1+R2)","related":["series-resistance"]},
"capacitive-reactance":{"id":"capacitive-reactance","cat":"engineering","desc":"AC opposition from a capacitor.","formula":"Xc = 1/(2πfC)","related":["capacitor","frequency"]},
"inductive-reactance":{"id":"inductive-reactance","cat":"engineering","desc":"AC opposition from an inductor.","formula":"Xl = 2πfL","related":["inductor","frequency"]},
"resistivity":{"id":"resistivity","cat":"engineering","desc":"Material property describing resistance to current flow.","formula":"R = ρL/A","related":["conductivity"]},
"apparent-power":{"id":"apparent-power","cat":"engineering","desc":"AC apparent power.","formula":"S = V × I","related":["real-power","reactive-power"]},
"reactive-power":{"id":"reactive-power","cat":"engineering","desc":"Reactive AC power.","formula":"Q = √(S² − P²)","related":["apparent-power"]},
"power-factor":{"id":"power-factor","cat":"engineering","desc":"Ratio of real to apparent power.","formula":"PF = P/S","related":["real-power"]},
"nyquist":{"id":"nyquist","cat":"engineering","desc":"Sampling theorem for band-limited signals.","formula":"fs > 2fmax","related":["sampling"]},
"ohm":{"id":"ohms-law","cat":"engineering","desc":"Voltage, current and resistance relationship.","formula":"V = I × R","related":["power","voltage","current","resistance"]},
"divider":{"id":"voltage-divider","cat":"engineering","desc":"Output of two series resistors.","formula":"Vout = Vin × R2 / (R1 + R2)","related":["resistance","voltage"]},
"parallel":{"id":"parallel-resistance","cat":"engineering","desc":"Two-resistor parallel equivalent.","formula":"Rt = R1R2/(R1+R2)","related":["series-resistance"]},
"series":{"id":"series-resistance","cat":"engineering","desc":"Total resistance in series.","formula":"Rt = R1 + R2 + ...","related":["parallel-resistance"]},
"inductor-reactance":{"id":"inductive-reactance","cat":"engineering","desc":"AC opposition from an inductor.","formula":"Xl = 2πfL","related":["inductor","frequency"]},
"pf":{"id":"power-factor","cat":"engineering","desc":"Ratio of real to apparent power.","formula":"PF = P/S","related":["real-power"]}};
const ROUTES={"explain ohms-law":true,
"formula ohms-law":true,
"learn ohms-law":true,
"scenario ohms-law":true,
"check ohms-law":true,
"about ohms-law":true,
"related ohms-law":true,
"quiz ohms-law":true,
"explain voltage-divider":true,
"formula voltage-divider":true,
"learn voltage-divider":true,
"scenario voltage-divider":true,
"check voltage-divider":true,
"about voltage-divider":true,
"related voltage-divider":true,
"quiz voltage-divider":true,
"explain series-resistance":true,
"formula series-resistance":true,
"learn series-resistance":true,
"scenario series-resistance":true,
"check series-resistance":true,
"about series-resistance":true,
"related series-resistance":true,
"quiz series-resistance":true,
"explain parallel-resistance":true,
"formula parallel-resistance":true,
"learn parallel-resistance":true,
"scenario parallel-resistance":true,
"check parallel-resistance":true,
"about parallel-resistance":true,
"related parallel-resistance":true,
"quiz parallel-resistance":true,
"explain capacitive-reactance":true,
"formula capacitive-reactance":true,
"learn capacitive-reactance":true,
"scenario capacitive-reactance":true,
"check capacitive-reactance":true,
"about capacitive-reactance":true,
"related capacitive-reactance":true,
"quiz capacitive-reactance":true,
"explain inductive-reactance":true,
"formula inductive-reactance":true,
"learn inductive-reactance":true,
"scenario inductive-reactance":true,
"check inductive-reactance":true,
"about inductive-reactance":true,
"related inductive-reactance":true,
"quiz inductive-reactance":true,
"explain resistivity":true,
"formula resistivity":true,
"learn resistivity":true,
"scenario resistivity":true,
"check resistivity":true,
"about resistivity":true,
"related resistivity":true,
"quiz resistivity":true,
"explain apparent-power":true,
"formula apparent-power":true,
"learn apparent-power":true,
"scenario apparent-power":true,
"check apparent-power":true,
"about apparent-power":true,
"related apparent-power":true,
"quiz apparent-power":true,
"explain reactive-power":true,
"formula reactive-power":true,
"learn reactive-power":true,
"scenario reactive-power":true,
"check reactive-power":true,
"about reactive-power":true,
"related reactive-power":true,
"quiz reactive-power":true,
"explain power-factor":true,
"formula power-factor":true,
"learn power-factor":true,
"scenario power-factor":true,
"check power-factor":true,
"about power-factor":true,
"related power-factor":true,
"quiz power-factor":true,
"explain nyquist":true,
"formula nyquist":true,
"learn nyquist":true,
"scenario nyquist":true,
"check nyquist":true,
"about nyquist":true,
"related nyquist":true,
"quiz nyquist":true};
const KEY='hbTerminalProfileV2';
const n=v=>{const x=String(v??'').trim().replace(/^<|>$/g,'');const y=Number(x);return Number.isFinite(y)?y:null;};
const nums=s=>String(s||'').split(/[ ,;]+/).map(n).filter(x=>x!==null);
const pct=x=>Number.isFinite(x)?(x*100).toFixed(2)+'%':'invalid';
const topic=v=>TOPICS[String(v||'').toLowerCase().replace(/_/g,'-')]||ALIASES[String(v||'').toLowerCase()]||null;
const name=v=>String(v||'').toLowerCase().replace(/_/g,'-');
const getProfile=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{xp:0,answered:0,correct:0,streak:0,badges:[]};}catch{return {xp:0,answered:0,correct:0,streak:0,badges:[]};}};
const saveProfile=p=>{try{localStorage.setItem(KEY,JSON.stringify(p));}catch{}};
const addXP=(p)=>{p.xp+=p.streak>0?2:1;p.level=1+Math.floor(p.xp/25);if(p.xp>=100&&!p.badges.includes('CENTURY'))p.badges.push('CENTURY');saveProfile(p);};
function convert(v,from,to){
 const x=n(v);if(x===null)return 'Usage: CONVERT <value> <from> <to>';
 const f=String(from).toLowerCase(),t=String(to).toLowerCase();
 const factors={mm:0.001,cm:0.01,m:1,km:1000,in:0.0254,ft:0.3048,yd:0.9144,mi:1609.344,mg:0.000001,g:0.001,kg:1,lb:0.45359237,oz:0.0283495231,ms:0.001,s:1,min:60,h:3600,day:86400,pa:1,kpa:1000,bar:100000,psi:6894.757293,l:1,ml:0.001,m3:1000,gal:3.785411784,'m/s':1,'km/h':0.2777777778,mph:0.44704,hz:1,khz:1000,mhz:1e6,ghz:1e9,nm:1e-9,um:1e-6};
 if(f==='c'||f==='f'||f==='k'){if(t==='c')return 'result = '+(f==='c'?x:f==='f'?(x-32)*5/9:x-273.15)+' °C';if(t==='f')return 'result = '+(f==='c'?x*9/5+32:f==='f'?x:(x-273.15)*9/5+32)+' °F';if(t==='k')return 'result = '+(f==='c'?x+273.15:f==='f'?(x-32)*5/9+273.15:x)+' K';}
 if(factors[f]!==undefined&&factors[t]!==undefined)return 'result = '+(x*factors[f]/factors[t])+' '+t;
 if(f==='v'&&t==='mv')return 'result = '+x*1000+' mV';if(f==='mv'&&t==='v')return 'result = '+x/1000+' V';
 if(f==='a'&&t==='ma')return 'result = '+x*1000+' mA';if(f==='ma'&&t==='a')return 'result = '+x/1000+' A';
 if(f==='w'&&t==='kw')return 'result = '+x/1000+' kW';if(f==='kw'&&t==='w')return 'result = '+x*1000+' W';
 if(f==='wh'&&t==='kwh')return 'result = '+x/1000+' kWh';if(f==='kwh'&&t==='wh')return 'result = '+x*1000+' Wh';
 if(f==='nm'&&t==='lbft')return 'result = '+x*0.737562+' lb·ft';if(f==='lbft'&&t==='nm')return 'result = '+x/0.737562+' N·m';
 return 'Unsupported conversion pair. Try CONVERT 1 km m, CONVERT 230 V mV, or CONVERT 25 C F.';
}
function statCommand(c,a){
 const xs=nums(a.join(' '));if(!xs.length)return 'Usage: '+c+' 10 20 30';
 const s=[...xs].sort((a,b)=>a-b),sum=xs.reduce((a,b)=>a+b,0),mean=sum/xs.length;
 if(c==='sum')return 'sum = '+sum;if(c==='min')return 'min = '+s[0];if(c==='max')return 'max = '+s.at(-1);if(c==='count')return 'count = '+xs.length;
 if(c==='percent')return 'percent = '+(n(a[0])??0)+'%';
 if(c==='median')return 'median = '+(s.length%2?s[(s.length-1)/2]:(s[s.length/2-1]+s[s.length/2])/2);
 if(c==='range')return 'range = '+(s.at(-1)-s[0]);
 if(c==='variance'){const v=xs.reduce((z,x)=>z+(x-mean)**2,0)/xs.length;return 'variance = '+v;}
 if(c==='std'){const v=xs.reduce((z,x)=>z+(x-mean)**2,0)/xs.length;return 'std = '+Math.sqrt(v);}
 if(c==='iqr'){const q=p=>{const pos=(s.length-1)*p,lo=Math.floor(pos),hi=Math.ceil(pos);return s[lo]+(s[hi]-s[lo])*(pos-lo);};return 'IQR = '+(q(.75)-q(.25));}
 if(c==='mad')return 'MAD = '+xs.reduce((z,x)=>z+Math.abs(x-mean),0)/xs.length;
 if(c==='correlation'){const ys=String(a.slice(1).join(' ')).split('|').map(nums).flat();if(ys.length!==xs.length)return 'Usage: CORRELATION 1 2 3 | 2 4 6';const my=ys.reduce((p,q)=>p+q,0)/ys.length,dx=xs.map(x=>x-mean),dy=ys.map(y=>y-my);const den=Math.sqrt(dx.reduce((p,q)=>p+q*q,0)*dy.reduce((p,q)=>p+q*q,0));return 'r = '+(den?dx.reduce((p,q,i)=>p+q*dy[i],0)/den:0);}
 if(c==='percentile'){const p=(n(a[0])??50)/100, pos=(s.length-1)*p,lo=Math.floor(pos),hi=Math.ceil(pos);return 'percentile = '+(s[lo]+(s[hi]-s[lo])*(pos-lo));}
 if(c==='normalize'||c==='minmax'){const lo=s[0],hi=s.at(-1);return hi===lo?'normalized = 0':'normalized = '+xs.map(x=>((x-lo)/(hi-lo)).toFixed(4)).join(' ');}
 if(c==='standardize'){const sd=Math.sqrt(xs.reduce((z,x)=>z+(x-mean)**2,0)/xs.length);return 'standardized = '+xs.map(x=>sd?(x-mean)/sd:0).map(x=>x.toFixed(4)).join(' ');}
 return null;
}
function engineering(c,a){
 const x=a.map(n);
 if(c==='capacitance'){if(x.length<2||!x[0]||x[1]===null)return 'Usage: CAPACITANCE <C> <V>';return 'Q = '+x[0]*x[1]+' C';}
 if(c==='xc'){if(x.length<2||x[0]<=0||x[1]<=0)return 'Usage: XC <frequency Hz> <capacitance F>';return 'Xc = '+(1/(2*Math.PI*x[0]*x[1]))+' Ω';}
 if(c==='xl'){if(x.length<2||x[0]<=0||x[1]<=0)return 'Usage: XL <frequency Hz> <inductance H>';return 'Xl = '+(2*Math.PI*x[0]*x[1])+' Ω';}
 if(c==='resistivity')return x.length>=3?'ρ = '+x[0]*x[2]/x[1]+' Ω·m':'Usage: RESISTIVITY <R Ω> <length m> <area m²>';
 if(c==='reactance')return x.length>=2?'X = '+x[0]+' Ω':'Usage: REACTANCE <X Ω> <optional>';
 if(c==='db')return x.length>=2?'dB = '+(20*Math.log10(x[1]/x[0])):'Usage: DB <input> <output>';
 if(c==='duty')return x.length>=2?'duty = '+(x[0]/x[1]*100)+' %':'Usage: DUTY <on-time> <period>';
 if(c==='nyquist')return x.length>=1?'minimum theoretical sampling rate > '+2*x[0]+' Hz':'Usage: NYQUIST <max-frequency Hz>';
 if(c==='adc')return x.length>=2?'LSB ≈ '+x[0]/(Math.pow(2,x[1]))+' V':'Usage: ADC <Vref> <bits>';
 if(c==='motor-torque')return x.length>=2&&x[1]>0?'τ = '+(x[0]/(2*Math.PI*x[1]/60))+' N·m':'Usage: MOTOR-TORQUE <power W> <rpm>';
 if(c==='motor-speed')return x.length>=1?'ω = '+(2*Math.PI*x[0]/60)+' rad/s':'Usage: MOTOR-SPEED <rpm>';
 if(c==='motor-power')return x.length>=2?'P = '+x[0]*x[1]+' W':'Usage: MOTOR-POWER <torque Nm> <angular speed rad/s>';
 if(c==='slip')return x.length>=2&&x[0]?'slip = '+((x[0]-x[1])/x[0]*100)+' %':'Usage: SLIP <synchronous rpm> <rotor rpm>';
 if(c==='poles')return x.length>=2?'synchronous rpm = '+(120*x[0]/x[1]):'Usage: POLES <frequency Hz> <pole-count>';
 if(c==='apparent')return x.length>=2?'S = '+x[0]*x[1]+' VA':'Usage: APPARENT <V> <I>';
 if(c==='reactive-power')return x.length>=2?'Q = '+Math.sqrt(Math.max(0,x[1]**2-x[0]**2))+' var':'Usage: REACTIVE-POWER <real W> <apparent VA>';
 if(c==='three-phase')return x.length>=3?'P = '+Math.sqrt(3)*x[0]*x[1]*x[2]+' W':'Usage: THREE-PHASE <V> <I> <PF>';
 return null;
}
function cryptoCommand(c,rest){
 if(c==='hex'){try{return [...new TextEncoder().encode(rest)].map(x=>x.toString(16).padStart(2,'0')).join(' ');}catch{return 'Encoding failed.';}}
 if(c==='binary'){return [...new TextEncoder().encode(rest)].map(x=>x.toString(2).padStart(8,'0')).join(' ');}
 if(c==='ascii'){const a=String(rest).split(/[ ,]+/).map(Number);return a.every(Number.isFinite)?String.fromCharCode(...a):'Usage: ASCII 72 101 108 108 111';}
 if(c==='rot13')return rest.replace(/[a-z]/gi,ch=>String.fromCharCode(ch.charCodeAt(0)+(ch.toLowerCase()<'n'?13:-13)));
 if(c==='urlencode')return encodeURIComponent(rest);if(c==='urldecode'){try{return decodeURIComponent(rest);}catch{return 'Invalid URL encoding.';}}
 if(c==='caesar'){const sh=n(rest.split(' ')[0])??3;const txt=rest.split(' ').slice(1).join(' ');return txt.replace(/[a-z]/gi,ch=>String.fromCharCode((ch.charCodeAt(0)-((ch<='Z')?65:97)+sh+26)%26+((ch<='Z')?65:97)));}
 if(c==='xor'){const p=rest.split('|');if(p.length<2)return 'Usage: XOR <text> | <key>';const key=p[1];return [...p[0]].map((ch,i)=>ch.charCodeAt(0)^key.charCodeAt(i%key.length)).map(x=>x.toString(16).padStart(2,'0')).join(' ');}
 return null;
}
function networkCommand(c,a){
 if(c==='hosts'){const bits=n(a[0]);return bits===null?'Usage: HOSTS <prefix>':'hosts = '+(bits>=31?Math.pow(2,32-bits):Math.pow(2,32-bits)-2);}
 if(c==='mask'){const p=n(a[0]);if(p===null||p<0||p>32)return 'Usage: MASK <prefix>';const m=p===0?0:(0xffffffff<<(32-p))>>>0;return 'mask = '+[(m>>>24)&255,(m>>>16)&255,(m>>>8)&255,m&255].join('.');}
 if(c==='wildcard'){const p=n(a[0]);if(p===null||p<0||p>32)return 'Usage: WILDCARD <prefix>';const m=p===32?0:(0xffffffff>>>p)>>>0;return 'wildcard = '+[(m>>>24)&255,(m>>>16)&255,(m>>>8)&255,m&255].join('.');}
 if(c==='iptype'){const ip=a[0]||'';if(/^127\\./.test(ip))return 'type = IPv4 loopback';if(/^10\\.|^192\\.168\\.|^172\\.(1[6-9]|2\\d|3[0-1])\\./.test(ip))return 'type = IPv4 private';if(/^224\\./.test(ip))return 'type = IPv4 multicast';return 'type = IPv4/other public or reserved; inspect allocation context';}
 if(c==='ipv6type')return 'IPv6 type depends on prefix; ::1 is loopback, fc00::/7 is unique-local, fe80::/10 is link-local.';
 if(c==='mtu')return 'MTU = maximum transmission unit. Ethernet is commonly 1500 bytes, but the actual path/link can differ.';
 if(c==='mss')return 'MSS = TCP payload limit; often MTU minus IP and TCP headers.';
 if(c==='tcp-handshake')return 'TCP handshake: SYN → SYN/ACK → ACK.';
 if(c==='ports')return 'Ports identify transport-layer services from 0 to 65535. Try PROTO HTTPS, PROTO DNS or PROTO SSH.';
 return null;
}
const PROTOS={
 https:['443','TCP','HTTP protected by TLS'],http:['80','TCP','Web application protocol'],dns:['53','UDP/TCP','Name and record resolution'],
 ssh:['22','TCP','Secure remote login protocol'],smtp:['25/587/465','TCP','Mail transfer/submission'],imap:['143/993','TCP','Mail retrieval/synchronisation'],
 pop3:['110/995','TCP','Mail retrieval'],dhcp:['67/68','UDP','Automatic network configuration'],ntp:['123','UDP','Time synchronisation'],
 mqtt:['1883/8883','TCP','Lightweight messaging'],ftp:['21','TCP','File transfer'],snmp:['161/162','UDP','Network management']
};
function proto(k){const p=PROTOS[name(k)];return p?('PROTOCOL · '+name(k).toUpperCase()+'\nport: '+p[0]+'\ntransport: '+p[1]+'\npurpose: '+p[2]):'Unknown protocol. Try PROTO HTTPS, DNS, SSH, SMTP, DHCP, NTP or MQTT.';}
function topicOutput(action,t){
 if(!t){print('Unknown topic. Try SEARCH <keyword> or COMMANDS.','warn');return;}
 const r=t.related.slice(0,6).join(', ')||'none';
 if(action==='explain'||action==='about')print(t.id.toUpperCase()+' · '+t.cat.toUpperCase()+'\n'+t.desc+'\nFormula/model: '+t.formula+'\nRelated: '+r);
 else if(action==='formula')print('FORMULA · '+t.id.toUpperCase()+'\n'+t.formula);
 else if(action==='related')print('RELATED · '+t.id.toUpperCase()+'\n'+r);
 else if(action==='learn')print('LEARN · '+t.id.toUpperCase()+'\n1. Understand: '+t.desc+'\n2. Remember: '+t.formula+'\n3. Practice: use EXPLAIN, SCENARIO and QUIZ for this topic.');
 else if(action==='scenario')print('SCENARIO · '+t.id.toUpperCase()+'\nSituation: a real-world problem involves '+t.desc.toLowerCase()+'\nStep 1: define the objective.\nStep 2: identify inputs, constraints and measurements.\nStep 3: calculate/inspect before changing anything.\nStep 4: verify the result and document evidence.');
 else if(action==='quiz')print('QUIZ · '+t.id.toUpperCase()+'\nUse QUIZ START for the interactive A/B/C/D engine. This route marks the topic for study: '+t.desc);
 else if(action==='check')print('CHECK · '+t.id.toUpperCase()+'\nKnowledge check: Can you explain '+t.id+' in one sentence? Can you state '+t.formula+'? Can you name a safe practical use?');
}
function search(q){
 const z=name(q);const hits=Object.values(TOPICS).filter(t=>t.id.includes(z)||t.desc.toLowerCase().includes(z)||t.cat.includes(z)).slice(0,25);
 if(!hits.length){print('No topic found for: '+q,'warn');return;}
 print('SEARCH · '+q+' · '+hits.length+' matches');hits.forEach(t=>print(t.id+' ['+t.cat+'] · '+t.desc));
}
function categories(){const c={};Object.values(TOPICS).forEach(t=>c[t.cat]=(c[t.cat]||0)+1);print('CATEGORIES');Object.entries(c).forEach(([k,v])=>print(k.toUpperCase()+' · '+v+' topics · '+(v*8)+' generated routes'));}
function commands(q){
 const all=Object.keys(ROUTES).filter(x=>!q||x.includes(name(q)));
 print('COMMANDS · '+all.length+' matching routes');print(all.slice(0,180).join(' · '));if(all.length>180)print('… '+(all.length-180)+' more. Use SEARCH '+q+' for topics.');
}
function profile(action){
 const p=getProfile();if(action==='reset'){saveProfile({xp:0,answered:0,correct:0,streak:0,badges:[]});print('Learning profile reset.','ok');return;}
 print('PROFILE · HB LOCAL LEARNING');print('XP: '+(p.xp||0)+' · LEVEL: '+(p.level||1));print('Answered: '+(p.answered||0)+' · Correct: '+(p.correct||0));print('Accuracy: '+((p.answered?(p.correct/p.answered*100):0).toFixed(1))+'%');print('Badges: '+((p.badges||[]).join(', ')||'none'));print('Storage: browser-local only.');
}
function caseCmd(args){
 const action=name(args[0]||'list');let db=[];try{db=JSON.parse(localStorage.getItem('hbCases')||'[]');}catch{}
 if(action==='new'){const title=args.slice(1).join(' ')||'Untitled case';db.push({id:'CASE-'+Date.now(),title,evidence:[],created:new Date().toISOString()});localStorage.setItem('hbCases',JSON.stringify(db));print('CASE CREATED · '+title,'ok');return;}
 if(action==='list'){print('CASES · '+db.length);db.forEach(x=>print(x.id+' · '+x.title));return;}
 if(action==='clear'){localStorage.removeItem('hbCases');print('Cases cleared.','ok');return;}
 if(action==='add'){if(!db.length){print('Create a case first: CASE NEW <title>','warn');return;}const ev=args.slice(1).join(' ');db.at(-1).evidence.push({text:ev,time:new Date().toISOString()});localStorage.setItem('hbCases',JSON.stringify(db));print('Evidence added to '+db.at(-1).id,'ok');return;}
 if(action==='show'){const x=db.at(-1);if(!x){print('No cases.');return;}print(x.id+' · '+x.title);x.evidence.forEach((e,i)=>print((i+1)+'. '+e.text+' · '+e.time));return;}
 print('Usage: CASE NEW <title> | CASE ADD <evidence> | CASE LIST | CASE SHOW | CASE CLEAR');
}
function graph(type,args){
 const width=48,height=10;const pts=[];for(let i=0;i<width;i++){const t=i/(width-1)*Math.PI*2;let y=Math.sin(t);if(type==='square')y=y>=0?1:-1;if(type==='triangle')y=2*Math.abs(2*(i/(width-1))-1)-1;pts.push(Math.round((1-y)/2*(height-1)));}
 const rows=Array.from({length:height},()=>Array(width).fill(' '));pts.forEach((y,i)=>rows[y][i]='●');print('GRAPH · '+type.toUpperCase());rows.forEach(r=>print(r.join('')));
}
function simulate(type,args){
 const t=name(type);if(t==='rc'){const R=n(args[0])??1000,C=n(args[1])??0.000001;print('SIM RC · τ = '+R*C+' s');for(let i=0;i<6;i++){const tm=R*C*i;print((tm).toFixed(6)+' s · V/Vmax = '+(1-Math.exp(-tm/(R*C))).toFixed(4));}return;}
 if(t==='pwm'){const f=n(args[0])??1000,d=n(args[1])??50;print('SIM PWM · '+f+' Hz · '+d+'% duty');print('HIGH '+d+'% · LOW '+(100-d)+'%');return;}
 if(t==='signal'){graph('sine',args);return;}
 if(t==='motor'){print('SIM MOTOR · educational model');print('Torque and speed depend on load, motor design and supply. Use MOTOR-TORQUE or MOTOR-SPEED for calculations.');return;}
 print('SIMULATE supports RC, PWM, SIGNAL and MOTOR.');
}
function runExpansion(raw){
 const a=String(raw).trim().split(/\s+/);const c=name(a.shift()||'');const rest=a.join(' ');
 if(c==='help'||c==='?'){
  const fam=name(a[0]||'');
  const famAlias={eng:'engineering',networking:'network',cyber:'security',stats:'data',python:'python',linux:'linux',git:'git',ai:'ai',osint:'osint',learn:'learning'}[fam]||fam;
  print('HB TERMINAL 2.0 · EXPANDED MEMORY SYSTEM','ok');
  print('Core: ELECTRICITY → SIGNAL → DATA → NETWORK → SECURITY → OSINT → LEARNING');
  print('Generated topic routes: '+ROUTES.__COUNT__+'+');
  if(famAlias){
    const hits=Object.values(TOPICS).filter(t=>t.cat===famAlias);
    if(hits.length){
      print('HELP / '+famAlias.toUpperCase());
      hits.slice(0,80).forEach(t=>print(t.id+' · '+t.desc));
      print('Actions: EXPLAIN · FORMULA · LEARN · SCENARIO · CHECK · RELATED · QUIZ');
      return true;
    }
  }
  print('');
  print('DISCOVERY: COMMANDS [keyword] · CATEGORIES · SEARCH <topic> · FIND <topic> · RELATED <topic> · MAN <topic>');
  print('LEARNING: EXPLAIN <topic> · FORMULA <topic> · LEARN <topic> · SCENARIO <topic> · CHECK <topic> · QUIZ START');
  print('ENGINEERING: CAPACITANCE · XC · XL · DB · DUTY · NYQUIST · ADC · MOTOR-TORQUE · THREE-PHASE');
  print('UNITS: CONVERT <value> <from> <to>');
  print('DATA: SUM · MIN · MAX · COUNT · PERCENTILE · IQR · MAD · CORRELATION · NORMALIZE · STANDARDIZE');
  print('NETWORK: HOSTS · MASK · WILDCARD · IPTYPE · MTU · MSS · TCP-HANDSHAKE · PROTO <name>');
  print('SECURITY/CRYPTO: HEX · BINARY · ASCII · ROT13 · CAESAR · XOR · URLENCODE · URLDECODE');
  print('WEB/API: JSON-VALIDATE · JSON-FORMAT · JSON-MINIFY · API · CORS · CSP · COOKIES');
  print('OSINT/CASE: CASE NEW · CASE ADD · CASE LIST · CASE SHOW · CASE CLEAR');
  print('LEARNING PROFILE: PROFILE · PROFILE RESET · XP · LEVEL · BADGES');
  print('VISUAL/SIM: GRAPH SINE · GRAPH SQUARE · GRAPH TRIANGLE · SIMULATE RC · SIMULATE PWM');
  print('Examples: CONVERT 1 kW W · SEARCH capacitor · EXPLAIN tcp · FORMULA ohms-law');
  print('Safety: learning and passive/browser-local utilities only; no arbitrary shell or unrestricted scanning.');
  return true;
 }
 if(c==='commands'){commands(rest);return true;} if(c==='categories'){categories();return true;} if(c==='search'||c==='find'){search(rest);return true;}
 if(c==='related'){topicOutput('related',topic(a[0]));return true;}
 if(c==='man'){const t=topic(a[0]);if(t){print('MANUAL · '+t.id.toUpperCase());print('Purpose: '+t.desc);print('Model: '+t.formula);print('Usage: EXPLAIN '+t.id+' | FORMULA '+t.id+' | SCENARIO '+t.id+' | QUIZ '+t.id);print('Related: '+t.related.join(', '));}else print('No manual entry. Try MAN POWER or SEARCH <topic>.','warn');return true;}
 if(['explain','formula','scenario','learn','check','about','quiz'].includes(c)&&a[0]&&!['start','next','score','reset'].includes(name(a[0]))){topicOutput(c,topic(a[0]));return true;}
 if(c==='convert'){print(convert(a[0],a[1],a[2]));return true;}
 if(['sum','min','max','count','percent','percentile','median','range','variance','std','iqr','mad','correlation','normalize','minmax','standardize'].includes(c)){print(statCommand(c,a));return true;}
 if(['capacitance','xc','xl','resistivity','reactance','db','duty','nyquist','adc','motor-torque','motor-speed','motor-power','slip','poles','apparent','reactive-power','three-phase'].includes(c)){print(engineering(c,a));return true;}
 if(['hex','binary','ascii','rot13','urlencode','urldecode','caesar','xor'].includes(c)){print(cryptoCommand(c,rest));return true;}
 if(['hosts','mask','wildcard','iptype','ipv6type','mtu','mss','tcp-handshake','ports'].includes(c)){print(networkCommand(c,a));return true;}
 if(c==='proto'){print(proto(a[0]||''));return true;}
 if(['json-format','json-minify','json-validate'].includes(c)){try{const obj=JSON.parse(rest);print(c==='json-format'?JSON.stringify(obj,null,2):c==='json-minify'?JSON.stringify(obj):'JSON VALID');}catch{print('Invalid JSON.');}return true;}
 if(c==='api'){print('API LAB\nRequest: method + URL + headers + body\nResponse: status + headers + body\nBrowser constraint: CORS and same-origin policy apply.');return true;}
 if(c==='profile'||c==='xp'||c==='level'||c==='badges'){profile(c==='profile'?a[0]:c);return true;}
 if(c==='case'){caseCmd(a);return true;}
 if(c==='graph'){graph(name(a.shift()||'sine'),a);return true;}
 if(c==='plot'||c==='waveform'){graph('sine',a);return true;}
 if(c==='simulate'||c==='sim'){simulate(a.shift()||'',a);return true;}
 if(c==='daily'||c==='mission'){const t=Object.values(TOPICS)[new Date().getDate()%Object.keys(TOPICS).length];print('DAILY MISSION · '+t.id.toUpperCase());print('Explain it, state its model, then use CHECK '+t.id+'.');return true;}
 if(c==='achievements'||c==='unlocked'){profile('profile');print('Achievement ideas: CENTURY · QUIZ-STREAK · DOMAIN-EXPLORER · FORMULA-MASTER.');return true;}
 return false;
}
function capture(e){
 if(e.key!=='Enter')return;
 const raw=input.value.trim();if(!raw)return;
 const a=raw.split(/\s+/),c=name(a[0]),arg=name(a[1]||'');
 if(c==='adigun'){e.preventDefault();e.stopImmediatePropagation();const q=raw.slice(raw.indexOf(a[0])+a[0].length).trim();input.value='';print('hb@intel:~$ '+raw,'command');adigunAsk(q||'What can you do?');input.focus();return;}
 const should = c==='help'||c==='?'||c==='commands'||c==='categories'||c==='search'||c==='find'||c==='related'||c==='man'||
   ['explain','formula','scenario','learn','check','about'].includes(c)&&!!arg||
   c==='convert'||['sum','min','max','count','percent','percentile','iqr','mad','correlation','normalize','minmax','standardize'].includes(c)||
   ['capacitance','xc','xl','resistivity','reactance','db','duty','nyquist','adc','motor-torque','motor-speed','motor-power','slip','poles','apparent','reactive-power','three-phase'].includes(c)||
   ['hex','binary','ascii','rot13','urlencode','urldecode','caesar','xor','proto','json-format','json-minify','json-validate','api','case','graph','plot','waveform','simulate','sim','daily','mission','achievements','unlocked'].includes(c)||
   ['profile','xp','level','badges'].includes(c)||
   (['quiz'].includes(c)&&!!arg&&!['start','next','score','reset'].includes(arg));
 if(!should)return;
 e.preventDefault();e.stopImmediatePropagation();
 const v=input.value;input.value='';
 print('hb@intel:~$ '+v,'command');runExpansion(v);input.focus();
}
input.addEventListener('keydown',capture,true);
window.HBTerminalExpansion={version:'2.0',topics:topicCount,routes:routeCount,run:runExpansion};
})();
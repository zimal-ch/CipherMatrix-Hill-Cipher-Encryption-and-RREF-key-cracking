const $=id=>document.getElementById(id),A="ABCDEFGHIJKLMNOPQRSTUVWXYZ",m=x=>((x%26)+26)%26;
const KEYS={2:{v:[[3,3],[2,5]],b:[[2,4],[1,4]]},3:{v:[[6,24,1],[13,16,10],[20,17,15]],b:[[1,2,3],[4,5,6],[7,8,9]]}};
let n=3,last=null;
const det=M=>M.length==2?M[0][0]*M[1][1]-M[0][1]*M[1][0]:M[0].reduce((s,v,j)=>s+v*(M[1][(j+1)%3]*M[2][(j+2)%3]-M[1][(j+2)%3]*M[2][(j+1)%3]),0);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const modInv=a=>[...Array(26).keys()].find(x=>a*x%26==1);
const adj=M=>M.length==2?[[M[1][1],-M[0][1]],[-M[1][0],M[0][0]]]:M.map((r,i)=>r.map((_,j)=>M[(j+1)%3][(i+1)%3]*M[(j+2)%3][(i+2)%3]-M[(j+1)%3][(i+2)%3]*M[(j+2)%3][(i+1)%3]));
const inverse=M=>{const d=modInv(m(det(M)));return d===undefined?null:adj(M).map(r=>r.map(v=>m(v*d)))};
const show=M=>M.map(r=>"[ "+r.map(v=>String(v).padStart(3)).join(" ")+" ]").join("\n");
const clean=s=>s.toUpperCase().replace(/[^A-Z]/g,"");

// Standard PKCS#7 mod-26 padding: repeats the count letter (B=1, C=2, D=3) across all padded slots
const padText=(s,n)=>{const padLen=n-(s.length%n);return s+A[padLen].repeat(padLen)};
const unpadText=(s,n)=>{const padLen=A.indexOf(s[s.length-1]);if(padLen<1||padLen>n||s.slice(-padLen)!==A[padLen].repeat(padLen))return s;return s.slice(0,-padLen)};

const blocks=s=>Array.from({length:s.length/n},(_,i)=>[...s.slice(i*n,i*n+n)].map(c=>A.indexOf(c)));
const mul=(K,p)=>K.map(r=>r.reduce((s,v,j)=>s+v*p[j],0));
const run=(s,K)=>blocks(s).map(p=>mul(K,p).map(v=>A[m(v)]).join("")).join("");
const key=()=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>m(Math.trunc(+$("g"+i+j).value||0))));
function setKey(K){$("grid").style.gridTemplateColumns=`repeat(${n},auto)`;$("grid").innerHTML=K.map((r,i)=>r.map((v,j)=>`<input type="number" id="g${i}${j}" aria-label="row ${i+1} column ${j+1}" value="${v}">`).join("")).join("");diag()}
function diag(){const K=key(),d=det(K),r=m(d),I=inverse(K);$("diag").textContent=`det(K) = ${d}\ndet(K) mod 26 = ${r}\ngcd(${r}, 26) = ${gcd(r,26)}\n\n`+(I?`✔ INVERTIBLE (valid key)\n\nK⁻¹ mod 26:\n${show(I)}`:"✘ NOT INVERTIBLE (locked: cannot decrypt)");$("diag").style.color=I?"var(--ok)":"var(--bad)"}
function go(enc){const K=key(),I=inverse(K);let s=clean($("msg").value);
if(!I)return $("out").textContent="This key has no inverse mod 26. Load a valid key.";
if(!s)return $("out").textContent="Type at least one letter.";
if(!enc&&s.length%n)return $("out").textContent=`Ciphertext length must be a multiple of ${n}.`;
if(enc)s=padText(s,n);
const M=enc?K:I,r=run(s,M),finalOut=enc?r:unpadText(r,n),steps=blocks(s).map((p,i)=>{const raw=mul(M,p);return `${s.slice(i*n,i*n+n)} (${p}) → raw (${raw}) → mod 26 (${raw.map(m)}) → ${r.slice(i*n,i*n+n)}`});
$("out").textContent=`Result: ${finalOut}`+(enc?`\nPadded input: ${s}`:`\nRaw unlocked: ${r}`)+`\n\n${steps.join("\n")}`;
if(enc)last={p:s,c:r};
const p=blocks(s)[0],raw=mul(M,p),d=m(det(K));
$("hand").textContent=`1. Letters to numbers (A=0 ... Z=25)\n   ${s.slice(0,n)} → (${p})\n\n2. Determinant\n   det(K) = ${det(K)} ≡ ${d} (mod 26)\n\n3. Inverse of the determinant\n   ${d} × ${modInv(d)} = ${d*modInv(d)} ≡ 1 (mod 26)\n\n4. Adjugate of K\n${show(adj(K))}\n\n5. K⁻¹ = ${modInv(d)} × adj(K) mod 26\n${show(I)}\n\n6. Multiply by ${enc?"K":"K⁻¹"}\n${show(M)}\n   × (${p}) = (${raw})\n\n7. Reduce mod 26\n   (${raw.map(m)}) → ${r.slice(0,n)}`;
if(enc)chart()}
function chart(){const f=s=>[...A].map(c=>s.split(c).length-1),a=f(last.p),b=f(last.c),top=Math.max(...a,...b);$("chart").innerHTML=[...A].map((c,i)=>`<div class="col"><div class="bars" title="${c}: plain ${a[i]}, cipher ${b[i]}"><i style="height:${a[i]/top*100}%"></i><i style="height:${b[i]/top*100}%"></i></div>${c}</div>`).join("")}

// Gauss-Jordan mod 26 with row pivoting so any linearly independent subset succeeds
function solve(rows){rows=rows.map(r=>[...r]);for(let c=0;c<n;c++){for(let i=c+1;i<rows.length;i++)while(rows[i][c]){const q=Math.floor(rows[c][c]/rows[i][c]);rows[c]=rows[c].map((v,j)=>m(v-q*rows[i][j]));[rows[c],rows[i]]=[rows[i],rows[c]]}
if(!rows[c])return null;const v=modInv(rows[c][c]);if(v===undefined)return null;rows[c]=rows[c].map(x=>m(x*v));
rows.forEach((r,i)=>{if(i!=c){const f=r[c];rows[i]=r.map((x,j)=>m(x-f*rows[c][j]))}})}return rows}

$("crack").onclick=()=>{const p=clean($("kp").value),c=clean($("kc").value),len=Math.floor(Math.min(p.length,c.length)/n)*n,say=t=>$("hack").textContent=t;
if(len<n*n)return say(`Enter at least ${n*n} matching letters in both boxes.`);
const P=blocks(p.slice(0,len)),C=blocks(c.slice(0,len)),aug=P.map((r,i)=>[...r,...C[i]]),before=show(aug),R=solve(aug);
if(!R)return say("These blocks are not independent mod 26. Add one more block of "+n+" letters.");
if(R.slice(n).some(r=>r.some(v=>v)))return say("The texts do not match one key. Check alignment and key size.");
const K=R[0].slice(n).map((_,j)=>R.slice(0,n).map(r=>r[n+j])),I=inverse(K),full=clean($("full").value)||c.slice(0,len);
say(`[Pᵀ | Cᵀ]\n${before}\n\nRREF mod 26: [I | Kᵀ]\n${show(R.slice(0,n))}\n\nRecovered key K:\n${show(K)}\n\n`+(I&&full&&full.length%n==0?"Unlocked message:\n"+unpadText(run(full,I),n):"Add the full ciphertext (length a multiple of "+n+") to decrypt it."))};

// Smart auto-fill: picks the minimum number of letters (4 for 2x2, 9 for 3x3) that are linearly independent mod 26
$("fill").onclick=()=>{if(!last||last.p.length<n*n)return $("hack").textContent=`Encrypt a word or sentence with at least ${n*n} letters first.`;
let k=n*n;
while(k<last.p.length&&!solve(blocks(last.p.slice(0,k)).map((r,i)=>[...r,...blocks(last.c.slice(0,k))[i]])))k+=n;
$("kp").value=last.p.slice(0,k);$("kc").value=last.c.slice(0,k);$("full").value=last.c};

["Encrypt and decrypt","Hand math","Hack the cipher","Frequency chart"].forEach((t,i)=>{const b=document.createElement("button");b.textContent=t;if(!i)b.className="on";b.onclick=()=>document.querySelectorAll("nav button,section").forEach(e=>e.classList.toggle("on",e===b||e===document.querySelectorAll("section")[i]));document.querySelector("nav").append(b)});
$("size").onchange=e=>{n=+e.target.value;last=null;$("chart").innerHTML="";$("hand").textContent="Encrypt something in the first tab.";setKey(KEYS[n].v)};
$("grid").oninput=diag;$("valid").onclick=()=>setKey(KEYS[n].v);$("broken").onclick=()=>setKey(KEYS[n].b);
$("rand").onclick=()=>{let K;do K=Array.from({length:n},()=>Array.from({length:n},()=>Math.random()*26|0));while(!inverse(K));setKey(K)};
$("enc").onclick=()=>go(true);$("dec").onclick=()=>go(false);
$("swap").onclick=()=>{const r=$("out").textContent.match(/^Result: (\w+)/);if(r)$("msg").value=r[1]};
setKey(KEYS[3].v);

const $=id=>document.getElementById(id),v=id=>parseFloat($(id).value)||0;
const eur=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
const pct=n=>n.toLocaleString('es-ES',{maximumFractionDigits:1})+' %';
function show(rows,text,cls){$('out').innerHTML=rows.map((r,i)=>'<div><dt>'+r[0]+'</dt><dd'+(cls&&cls[i]?' class="'+cls[i]+'"':'')+'>'+r[1]+'</dd></div>').join('');$('res').hidden=false;window.summary=text}
function fail(m){$('err').textContent=m;$('res').hidden=true}
async function copySummary(){const b=$('copy');try{await navigator.clipboard.writeText(window.summary||'');b.textContent='Resumen copiado'}catch(e){b.textContent='No se pudo copiar'}setTimeout(()=>b.textContent='Copiar resumen',2000)}
document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());

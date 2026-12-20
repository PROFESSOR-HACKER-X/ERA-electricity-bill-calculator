let apps=[];const $=id=>document.getElementById(id);
const money=n=>$('cur').value+' '+n.toLocaleString(undefined,{maximumFractionDigits:2});
function calc(){const u=Math.max(0,+$('units').value||0),r=Math.max(0,+$('rate').value||0),
 f=Math.max(0,+$('fixed').value||0),t=Math.max(0,Math.min(100,+$('tax').value||0));
 const energy=u*r,tax=(energy+f)*t/100,total=energy+f+tax;
 $('energy').textContent=money(energy);$('taxAmt').textContent=money(tax);
 $('total').textContent=money(total);$('perDay').textContent=money(total/30);
 $('msg').textContent=u+' units × '+money(r)+' = '+money(energy)+', plus '+money(f)+' fixed and '+t+'% tax. Average '+(u/30).toFixed(1)+' units a day.';}
function appUnits(a){return a.watts*a.hours*30/1000;}
function renderApps(){const esc=s=>s.replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
 $('apps').innerHTML=apps.map((a,i)=>'<div class="item"><div class="grow"><b>'+esc(a.name)+'</b> <span class="muted">· '+a.watts+'W × '+a.hours+'h/day = '+appUnits(a).toFixed(1)+' units/month</span></div><button class="ghost" data-del="'+i+'">Remove</button></div>').join('')||'<p class="muted" style="margin:10px 0">No appliances added yet.</p>';
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{apps.splice(+b.dataset.del,1);renderApps();});}
$('calcBtn').onclick=calc;['units','rate','fixed','tax','cur'].forEach(id=>$(id).addEventListener('input',calc));
$('addAppBtn').onclick=()=>{const name=$('appName').value.trim()||'Appliance';
 apps.push({name,watts:Math.max(1,+$('watts').value||1),hours:Math.max(0,Math.min(24,+$('hours').value||0))});
 $('appName').value='';renderApps();};
$('useUnitsBtn').onclick=()=>{if(!apps.length){$('msg').textContent='Add an appliance first.';return;}
 const total=apps.reduce((a,x)=>a+appUnits(x),0);$('units').value=Math.round(total);calc();
 $('msg').textContent='Appliances use about '+total.toFixed(1)+' units a month. '+$('msg').textContent;};
$('clearAppsBtn').onclick=()=>{apps=[];renderApps();};
calc();renderApps();

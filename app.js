import {initGeoAuto,mountGeoAuto,suspendGeo,invalidateGeo} from './geo-auto.js';
import {sentinelActive,setSentinel} from './sentinel.js';
import {mountMuseum} from './museum.js';
import {decorateMenu,decoratePage} from './visual-icons.js';
import {personalities,personalityFor} from './ping-personalities.js';
import {mountRetrospective} from './retrospective.js';
import {mountComedyRoom} from './comedy-room.js';
import {mountCsv} from './csv-export.js';
import {mountMaintenance} from './maintenance.js';
import {mountNews} from './news.js';
import {mountDetective} from './detective.js';
import {mountProfileComparison} from './profile-comparison.js';
import {mountProtocols} from './protocols.js';
import {mountCoverage} from './coverage.js';
import {mountRecords} from './records.js';
import {mountCalendar} from './calendar.js';
import {historicalRatings,ratingSamples,ratingPeriods,formatRating,ratingLabels} from './ping-rating.js';
import {mountReport} from './reports.js';
import {bindFiles} from './files.js';
import {settings,ready,mountSettings,bindSettings,updateSettings} from './settings.js';
import {initProfiles,activeProfile,selectProfile,mountProfiles,deleteProfile} from './profiles.js';
import {resetProfile} from './monitor.js';
import {activeId} from './profiles.js';
import {mountNotes} from './notes.js';
import {mountCritical} from './critical-hours.js';
let refreshCritical=null;
import {mountComparisons} from './comparisons.js';
let refreshComparisons=null;
import {mountHistory} from './history.js';
let refreshHistory=null;
import {paintTimeline} from './timeline.js';
import {summarize,dayBounds} from './analytics.js';
import {list} from './database.js';
import {labels} from './states.js';
import {start,stop,snapshot,loadLatest,targets,measurementActivity,onMonitorHidden,onMonitorReturn,onMonitorPageHide} from './monitor.js';
import {initializeDatabase,databaseStatus,get,put} from './database.js';
import {themes,validTheme} from './themes.js';
import {groups,current} from './navigation.js';import {getMode,saveMode,getTheme,saveTheme} from './preferences.js';import {render} from './views.js';
const main=document.querySelector('main'),nav=document.querySelector('nav'),menu=document.querySelector('#menu'),mode=document.querySelector('#mode');
nav.innerHTML=groups.map(([label,items])=>`<details><summary>${label}</summary>${items.map(([key,name])=>`<a href="#${key}">${name}</a>`).join('')}${label==='Configurações'?`<button id="pwa-check" type="button">Atualizações</button><button id="pwa-install" type="button" hidden>Instalar Pingnet</button><button id="pwa-update" type="button" hidden>Aplicar atualização</button><p id="pwa-status" role="status" aria-live="polite">Preparando funcionamento offline…</p>`:''}</details>`).join('');
nav.insertAdjacentHTML('beforeend',`<details><summary>Arquivo</summary><button id="file-save" type="button">Salvar</button><button id="file-open" type="button">Abrir</button><a href="#imprimir">Imprimir</a><a href="#csv">Exportar CSV</a><input id="file-input" type="file" accept=".json,application/json" hidden><p id="file-status" role="status"></p></details>`);bindFiles(nav);decorateMenu(nav);
function close(focus=false){nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');if(focus)menu.focus()}
let changingConnection=false;
async function changeConnection(id,guard=null,remove=false){
 if(changingConnection||document.querySelector('#profile-editor:not([hidden])')&&guard)throw Error('Conclua a edição do perfil antes da troca automática.');
 if(!remove&&id===activeId())return;
 changingConnection=true;if(!guard)suspendGeo(true);
 const wasRunning=snapshot().running;
 try{await stop(remove?'profile-delete':'profile-switch');if(guard&&!guard())throw Error('Localização alterada; troca cancelada.');if(remove)await deleteProfile(id);else await selectProfile(id);await resetProfile(wasRunning);show();}
 catch(e){await resetProfile(wasRunning);throw e;}
 finally{changingConnection=false;if(!guard)suspendGeo(false);}
}
document.addEventListener('pingnet:profiles-changed',invalidateGeo);
document.addEventListener('pingnet:restore-start',()=>suspendGeo(true));
document.addEventListener('pingnet:restore-end',()=>suspendGeo(false));
function show(focus=false){const key=current();refreshHistory=null;refreshComparisons=null;refreshCritical=null;main.innerHTML=render(key);refreshHomeDate();const heading=main.querySelector("h1");if(heading&&key!=="minha-conexao"&&!["manual","sobre","configuracoes","comparar-perfis","manutencao"].includes(key)){const badge=document.createElement("small");badge.className="active-profile";badge.textContent=activeProfile().name;heading.append(badge);}if(key==='minha-conexao')mountProfiles(main,id=>changeConnection(id),id=>changeConnection(id,null,true));if(key==='anotacoes')mountNotes(main);if(key==='imprimir'||key==='dossie')mountReport(main,key==='dossie');if(key==='calendario')mountCalendar(main);if(key==='recordes')mountRecords(main);if(key==='cobertura')mountCoverage(main);if(key==='protocolos')mountProtocols(main);if(key==='comparar-perfis')mountProfileComparison(main);if(key==='detective')mountDetective(main);if(key==='news')mountNews(main);if(key==='retrospectiva')mountRetrospective(main);if(key==='manutencao')mountMaintenance(main);if(key==='csv')mountCsv(main);if(key==='comedy-club')mountComedyRoom(main);if(key==='museu')mountMuseum(main);if(key==='historico')refreshHistory=mountHistory(main);if(key==='comparativos')refreshComparisons=mountComparisons(main);if(key==='horarios-criticos')refreshCritical=mountCritical(main);main.dataset.page=key;const role=personalityFor(key);if(role&&heading){const r=personalities[role],b=document.createElement('button');b.type='button';b.className='ping-role-button';b.dataset.pingRole=role;b.title='Conversar com Ping '+r.name;b.setAttribute('aria-label',b.title);const img=document.createElement('img');img.src=`assets/emoji_u${r.props[0]}_3d.webp`;img.alt='';b.append(img);heading.append(b);const status=document.createElement('span');status.id='ping-role-status';status.className='ping-sr';status.setAttribute('role','status');heading.after(status);}main.scrollTop=0;for(const a of nav.querySelectorAll('a')){if(a.hash===`#${key}`)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}close();syncAppearance();if(key==='configuracoes'){refreshDatabase();syncFull();mountSettings(main);mountGeoAuto(main);syncMonitorSettings();}if(key==='inicio'){selectHomeTab(0);renderMonitor();refreshAnalytics();refreshRatingAverages();}if(key==='linha-do-tempo'){const input=main.querySelector('#timeline-date');const d=new Date();input.value=input.max=localDate(d);}if(key==='inicio'||key==='linha-do-tempo')refreshTimeline();decoratePage(main,key);if(focus)main.focus()}
function apply(m){document.documentElement.dataset.mode=m;mode.textContent=m==='dark'?'☀':'☾';mode.setAttribute('aria-pressed',String(m==='dark'));syncAppearance();mode.setAttribute('aria-label',m==='dark'?'Ativar modo claro':'Ativar modo escuro')}
function toggle(){const m=document.documentElement.dataset.mode==='dark'?'light':'dark';apply(m);saveMode(m);persistAppearance()}
menu.addEventListener('click',()=>{if(!nav.hidden){close(true);return}nav.hidden=false;menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fechar menu');const active=nav.querySelector('[aria-current=page]');if(active){active.closest('details').open=true;active.focus()}else nav.querySelector('summary').focus()});mode.addEventListener('click',toggle);main.addEventListener('click',e=>{if(e.target.closest('[data-action=mode]'))toggle()});nav.addEventListener('click',e=>{if(e.target.closest('a')?.hash===location.hash){close();main.focus()}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden)close(true)});document.addEventListener('click',e=>{if(!nav.hidden&&!nav.contains(e.target)&&!menu.contains(e.target))close()});window.addEventListener('hashchange',()=>show(true));function syncAppearance(){const root=document.documentElement;const t=themes.find(t=>t.id===root.dataset.theme);document.querySelector('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--bg').trim();for(const radio of main.querySelectorAll('input[name=theme]'))radio.checked=radio.value===root.dataset.theme;const status=main.querySelector('#appearance-status');if(status)status.textContent=`Tema ${t?.name||'Café'} · modo ${root.dataset.mode==='dark'?'escuro':'claro'}.`}
main.addEventListener('change',e=>{if(e.target.matches('input[name=theme]')&&validTheme(e.target.value)){document.documentElement.dataset.theme=e.target.value;const saved=saveTheme(e.target.value);persistAppearance();syncAppearance();if(!saved)main.querySelector('#appearance-status').textContent+=' Não foi possível guardar a preferência.';}});
const initial=getTheme();document.documentElement.dataset.theme=validTheme(initial)?initial:'cafe';apply(getMode());

const full=document.querySelector('#fullscreen'),fullStatus=document.querySelector('#pwa-status');
function syncFull(){full.textContent=document.fullscreenElement?'⤢':'⛶';full.setAttribute('aria-pressed',String(!!document.fullscreenElement));full.title=document.fullscreenElement?'Sair da tela cheia':'Tela cheia';full.setAttribute('aria-label',full.title);full.disabled=!document.fullscreenEnabled&&!document.fullscreenElement;for(const b of main.querySelectorAll('[data-action=fullscreen]')){b.disabled=full.disabled;b.textContent=full.title;}}
full.addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();close()}catch{fullStatus.textContent='Não foi possível alterar a tela cheia.'}});main.addEventListener('click',e=>{if(e.target.closest('[data-action=fullscreen]'))full.click()});document.addEventListener('fullscreenchange',syncFull);syncFull();

let appearanceRevision=0;
async function persistAppearance(){appearanceRevision++;try{await put('preferences',{id:'appearance',theme:document.documentElement.dataset.theme,mode:document.documentElement.dataset.mode});}catch(e){console.error('Pingnet: preferências IndexedDB',e);const el=document.querySelector('#database-status');if(el)el.textContent='Não foi possível guardar no banco local.'}}
async function refreshDatabase(){const el=document.querySelector('#database-status');if(!el)return;try{const c=await databaseStatus();el.textContent=`Banco disponível · ${c.profiles} perfil(is) · ${c.measurements} medições · ${c.sessions} sessões · ${c.events} acontecimentos · ${c.notes} anotações.`}catch(e){el.textContent='Banco indisponível: '+e.message}}
main.addEventListener('click',e=>{if(e.target.closest('[data-action=database]'))refreshDatabase()});
(async()=>{const revision=appearanceRevision;try{await initializeDatabase();const pref=await get('preferences','appearance');if(revision!==appearanceRevision)return;if(pref){document.documentElement.dataset.theme=validTheme(pref.theme)?pref.theme:'cafe';apply(pref.mode==='dark'?'dark':'light');saveTheme(document.documentElement.dataset.theme);saveMode(document.documentElement.dataset.mode)}else await persistAppearance();await refreshDatabase()}catch(e){console.error('Pingnet: banco local',e);await refreshDatabase()}})();

function renderMonitor(){
 const box=main.querySelector('#monitor-results');if(!box)return;
 const {running,latest,error,recent}=snapshot();const valid=[9,32,33].includes(latest?.version)&&Number.isFinite(latest.completedAt);const fresh=valid&&running&&Date.now()-latest.completedAt<90000;
 main.querySelector('#connection-state').textContent=fresh?(labels[latest.assessment?.state]||labels.unknown):running?labels.waiting:'Monitoramento inativo';
 main.querySelector('#monitor-status').textContent=error||(!fresh&&valid?'Última rodada registrada': '');
 const time=main.querySelector('#last-update');if(valid){const d=new Date(latest.completedAt);time.dateTime=d.toISOString();time.textContent=(d.toDateString()===new Date().toDateString()?'':d.toLocaleDateString('pt-BR')+' · ')+d.toLocaleTimeString('pt-BR',{hour12:false});}else{time.textContent='—';time.removeAttribute('datetime');}
 box.replaceChildren();for(const t of targets){const card=document.createElement('div');card.className='metric';card.dataset.serverId=t.id;const led=document.createElement('span');led.className='server-led';led.setAttribute('role','img');const lit=measurementActivity()?.targetId===t.id;led.classList.toggle('lit',lit);led.setAttribute('aria-label',lit?'Ciclo de monitoramento ativo':'Ciclo de monitoramento inativo');const label=document.createElement('small'),value=document.createElement('strong');label.textContent=t.name;const r=recent.find(x=>x.target===t.id);value.textContent=r?.result==='verified'?r.ms+' ms':r?.result==='opaque'?r.ms+' ms*':'—';card.title=r?.result==='verified'?'Resposta verificada na última rodada':r?.result==='opaque'?'Alcance HTTP opaco; status não verificável':r?'Resposta não verificada':'Aguardando coleta';card.setAttribute('aria-label',t.name+': '+(value.textContent==='—'?card.title:value.textContent));const stamp=document.createElement('small');stamp.textContent=r?new Date(r.at).toLocaleTimeString('pt-BR')+(Date.now()-r.at>90000?' · anterior':''):'Aguardando';card.append(led,label,value,stamp);box.append(card)}
}
document.addEventListener('pingnet:monitor',renderMonitor);window.addEventListener('pagehide',onMonitorPageHide);window.addEventListener('pageshow',e=>{if(e.persisted)onMonitorReturn()});document.addEventListener('visibilitychange',()=>{if(document.hidden)onMonitorHidden();else onMonitorReturn()});document.addEventListener('resume',onMonitorReturn);initProfiles().then(()=>{show();return loadLatest()}).then(()=>ready).then(()=>{if(settings().autoCollect)start();return initGeoAuto((id,guard)=>changeConnection(id,guard));}).catch(e=>{main.textContent="Não foi possível iniciar os perfis: "+e.message;});setInterval(renderMonitor,10000);

async function refreshAnalytics(){
 const panel=main.querySelector('#analytics-status');if(!panel)return;
 try{const [from,to]=dayBounds();const rows=await list('measurements',{index:'profileTime',range:IDBKeyRange.bound([activeId(),from-90000],[activeId(),to]),limit:Infinity});if(!panel.isConnected)return;
 const a=summarize(rows,from,Math.min(to,Date.now()+1));const fmt=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:1});const pct=n=>n===null?'—':fmt(n)+'%';const duration=n=>Math.floor(n/60000)+' min '+Math.floor(n%60000/1000)+' s';
 const vals=[a.mean===null?'—':Math.round(a.mean)+' ms',pct(a.stability),a.total?fmt(a.falls):'—',a.observed?duration(a.down):'—',a.observed?duration(a.longest):'—',a.total?fmt(a.slow):'—'];
 vals.forEach((v,i)=>main.querySelector('#stat-'+i).textContent=v);
 [fmt(a.total),fmt(a.ok),fmt(a.failed),pct(a.valid)].forEach((v,i)=>main.querySelector('#collect-'+i).textContent=v);
 const bar=main.querySelector('#collection-bar');bar.children[0].style.width=(a.valid??0)+'%';bar.children[1].style.width=(a.total?100-a.valid:0)+'%';bar.setAttribute('aria-label',a.total?pct(a.valid)+' de respostas válidas':'Sem coletas');panel.textContent=a.observed?'Tempo classificado: '+duration(a.observed)+' (estimado).':'Sem intervalo classificado suficiente.';
 }catch(e){if(panel.isConnected)panel.textContent='Não foi possível calcular os indicadores locais.';console.error(e);}
}
document.addEventListener('pingnet:monitor',refreshAnalytics);setInterval(refreshAnalytics,60000);

function localDate(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
async function refreshTimeline(){const el=main.querySelector('[data-timeline]');if(!el)return;const input=main.querySelector('#timeline-date');const value=input?.value;const date=value?new Date(value+'T00:00:00'):new Date();if(!Number.isFinite(+date))return;const [from,to]=dayBounds(date);try{const rows=await list('measurements',{index:'profileTime',range:IDBKeyRange.bound([activeId(),from-90000],[activeId(),to+90000]),limit:Infinity});if(el.isConnected&&input?.value===value)paintTimeline(el,rows,from,to);}catch(e){if(el.isConnected)el.querySelector('.timeline-info').textContent='Não foi possível ler as medições.';}}
main.addEventListener('change',e=>{if(e.target.id==='timeline-date')refreshTimeline()});document.addEventListener('pingnet:monitor',refreshTimeline);setInterval(refreshTimeline,60000);

document.addEventListener('pingnet:monitor',()=>refreshHistory?.());

document.addEventListener('pingnet:monitor',()=>refreshComparisons?.());

document.addEventListener('pingnet:monitor',()=>refreshCritical?.());

main.addEventListener('click',e=>{if(e.target.matches('input[name=theme]')&&validTheme(e.target.value))document.dispatchEvent(new CustomEvent('pingnet:theme-selected',{detail:{theme:e.target.value}}));});

bindSettings(main);function syncMonitorSettings(){const el=main.querySelector('#settings-monitor');if(el){const s=snapshot();el.textContent=s.error||(s.running?(s.hidden?'Monitoramento em segundo plano, sujeito a suspensão':'Monitoramento ativo'):'Monitoramento pausado ou encerrado');}}document.addEventListener('pingnet:monitor',syncMonitorSettings);main.addEventListener('click',e=>{if(e.target.closest('[data-action=start-monitor]'))start();if(e.target.closest('[data-action=stop-monitor]'))stop('manual');});

main.addEventListener("click",e=>{const a=e.target.closest("[data-manual-anchor]");if(!a)return;e.preventDefault();const h=document.getElementById(a.dataset.manualAnchor);if(h){h.focus({preventScroll:true});h.scrollIntoView({block:"start"});}});

var ratingBusy=false;
function refreshHomeDate(){const node=main.querySelector('#home-date');if(!node)return;const d=new Date();const day=String(d.getDate()).padStart(2,'0'),month=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'][d.getMonth()],year=d.getFullYear();node.textContent=`${day}-${month}-${year}`;node.dateTime=`${year}-${String(d.getMonth()+1).padStart(2,'0')}-${day}`;}
async function refreshRatingAverages(){refreshHomeDate();const el=main.querySelector('.rating-averages');if(!el||ratingBusy)return;ratingBusy=true;const profile=activeId(),now=Date.now(),starts=[...ratingPeriods(now),0];const labels=[...ratingLabels(now),"Todo o histórico do perfil"];const d=new Date(now);const month=d.toLocaleDateString('pt-BR',{month:'long'});const tags=['hoje',labels[1].split(' (')[0].split('/')[0].toLowerCase(),month,String(d.getFullYear()),"tudo"];el.querySelectorAll('.rating-card').forEach((card,i)=>{card.querySelector('.rating-tag').textContent=tags[i];card.setAttribute('aria-label',labels[i]);});try{const rows=await list('measurements',{index:'profileTime',range:IDBKeyRange.bound([profile,0],[profile,now]),limit:Infinity});if(!el.isConnected||profile!==activeId())return;historicalRatings(rows,profile,now+1,starts).forEach(({value,count},i)=>{const node=el.querySelector('#rating-average-'+i);node.textContent=formatRating(value);node.title=count+' notas válidas';});}catch(e){console.error(e);if(el.isConnected)el.querySelectorAll('strong').forEach(n=>n.textContent='—');}finally{ratingBusy=false;}}
setInterval(refreshRatingAverages,60000);

const silentButton=document.querySelector('#silent');
function syncSilent(){const on=settings().silent;silentButton.setAttribute('aria-pressed',String(on));silentButton.setAttribute('aria-label',on?'Desativar modo silencioso':'Ativar modo silencioso');silentButton.title=on?'Modo silencioso ativo':'Ativar modo silencioso';const check=main.querySelector('[data-setting="silent"]');if(check)check.checked=on;}
document.addEventListener('pingnet:settings',syncSilent);ready.then(()=>{syncSilent();silentButton.disabled=false;});silentButton.addEventListener('click',async()=>{try{await updateSettings({silent:!settings().silent});}catch(e){console.error(e);alert('Não foi possível guardar o modo silencioso.');}});

// Floating quick controls; no changes to header flow.
const quickToggle=document.querySelector('#quick-toggle'),quickPanel=document.querySelector('#quick-panel'),quickStatus=document.querySelector('#quick-status'),quickSentinel=document.querySelector('#quick-sentinel'),quickTheme=document.querySelector('#quick-theme'),quickSave=document.querySelector('#quick-save');
function quickOpen(on,focus=false){quickPanel.inert=!on;quickPanel.classList.toggle('open',on);quickToggle.textContent=on?'›':'‹';quickToggle.setAttribute('aria-expanded',String(on));quickToggle.title=on?'Fechar atalhos':'Abrir atalhos';quickToggle.setAttribute('aria-label',quickToggle.title);if(on)close();if(focus)quickToggle.focus();}
quickToggle.addEventListener('click',()=>quickOpen(quickPanel.inert));
document.addEventListener('click',e=>{if(!quickPanel.inert&&!quickPanel.contains(e.target)&&!quickToggle.contains(e.target))quickOpen(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!quickPanel.inert)quickOpen(false,true);});window.addEventListener('hashchange',()=>quickOpen(false));
function syncQuickSentinel(){quickSentinel.setAttribute('aria-pressed',String(sentinelActive()));quickSentinel.title=sentinelActive()?'Desativar Sentinela':'Ativar Sentinela';quickSentinel.setAttribute('aria-label',quickSentinel.title);}
quickSentinel.addEventListener('click',()=>setSentinel(!sentinelActive()));document.addEventListener('pingnet:sentinel',syncQuickSentinel);syncQuickSentinel();
quickTheme.addEventListener('click',()=>{const i=themes.findIndex(t=>t.id===document.documentElement.dataset.theme),t=themes[(i+1)%themes.length];document.documentElement.dataset.theme=t.id;const saved=saveTheme(t.id);persistAppearance();syncAppearance();quickStatus.textContent='Tema '+t.name+(saved?'':' · preferência local não guardada');document.dispatchEvent(new CustomEvent('pingnet:theme-selected',{detail:{theme:t.id}}));});
const originalSave=document.querySelector('#file-save'),originalStatus=document.querySelector('#file-status');quickSave.addEventListener('click',()=>{if(!originalSave.disabled){quickStatus.textContent='Salvando…';originalSave.click();}});new MutationObserver(()=>{quickSave.disabled=originalSave.disabled;quickStatus.textContent=originalStatus.textContent;}).observe(originalStatus,{childList:true,subtree:true,characterData:true});new MutationObserver(()=>{quickSave.disabled=originalSave.disabled;}).observe(originalSave,{attributes:true,attributeFilter:['disabled']});

const quickRestore=document.querySelector('#quick-open'),originalOpen=document.querySelector('#file-open');
quickRestore.addEventListener('click',()=>{if(!originalOpen.disabled)originalOpen.click();});
new MutationObserver(()=>{quickRestore.disabled=originalOpen.disabled;}).observe(originalOpen,{attributes:true,attributeFilter:['disabled']});
document.querySelector('#quick-profile').addEventListener('click',()=>{quickOpen(false);if(location.hash!=='#minha-conexao')location.hash='minha-conexao';else main.focus();});
let activityFrame=0;
function paintMeasurement(){
 cancelAnimationFrame(activityFrame);activityFrame=0;
 const bar=main.querySelector('#measure-bar');if(!bar)return;syncServerLeds();
 const a=measurementActivity(),now=performance.now();
 const value=a?Math.max(0,Math.min(100,100*(now-a.start)/Math.max(1,a.next-a.start))):0;
 bar.firstElementChild.style.width=value+'%';
 bar.classList.toggle('overdue',!!a&&value>=100);
 bar.setAttribute('aria-label',!a?'Monitoramento aguardando ou inativo':a.phase==='measuring'?'Medindo: '+a.target:a.phase==='recording'?'Registrando medição':'Aguardando próxima medição');
 bar.setAttribute('aria-valuenow',String(Math.round(value)));
 if(a&&!document.hidden)activityFrame=requestAnimationFrame(paintMeasurement);
}
function syncServerLeds(){const a=measurementActivity();for(const card of main.querySelectorAll('#monitor-results [data-server-id]')){const led=card.querySelector('.server-led');const lit=a?.targetId===card.dataset.serverId;led.classList.toggle('lit',lit);led.setAttribute('aria-label',lit?'Ciclo de monitoramento ativo':'Ciclo de monitoramento inativo');}}
document.addEventListener('pingnet:measurement-activity',syncServerLeds);document.addEventListener('visibilitychange',syncServerLeds);
document.addEventListener('pingnet:measurement-activity',paintMeasurement);window.addEventListener('hashchange',paintMeasurement);document.addEventListener('visibilitychange',paintMeasurement);setInterval(()=>{if(!activityFrame)paintMeasurement();},1000);

let chartSequence=0;
async function refreshLiveChart(){const el=main.querySelector('#live-chart');if(!el)return;const seq=++chartSequence,profile=activeId();try{const rows=await list('measurements',{index:'profileTime',range:IDBKeyRange.bound([profile,0],[profile,Number.MAX_SAFE_INTEGER]),limit:120});if(!el.isConnected||seq!==chartSequence||profile!==activeId())return;const data=rows.slice().sort((a,b)=>a.completedAt-b.completedAt).slice(-60);if(!data.length){el.textContent='Aguardando medições reais.';return;}const scores=new Map([...ratingSamples(rows,profile,Date.now()+1)].map(x=>[x.at,x.n]));const max=Math.max(100,...data.flatMap(r=>(r.results||[]).filter(x=>x.result==='verified').map(x=>x.ms)));const top=Math.ceil(max/100)*100;const w=660,h=240,base=205,step=580/60;let svg='<svg viewBox="0 0 660 240" role="img" aria-label="Gráfico das últimas medições de latência e nota">';for(let i=0;i<=4;i++){const y=base-i*45;svg+=`<path d="M40 ${y}H620" stroke="currentColor" opacity=".15"/><text x="35" y="${y+4}" text-anchor="end">${Math.round(top*i/4)}</text><text x="625" y="${y+4}">${i*2.5}</text>`;}let prev=null;data.forEach((r,i)=>{const x=40+(60-data.length+i)*step;const good=(r.results||[]).filter(v=>v.result==='verified'&&Number.isFinite(v.ms));if(good.length){const ms=good.reduce((a,v)=>a+v.ms,0)/good.length;const bh=180*ms/top;const level=ms<=50?1:ms<=100?2:ms<=200?3:ms<=400?4:5;svg+=`<rect x="${x}" y="${base-bh}" width="${step*.7}" height="${bh}" fill="var(--chart-latency-${level})"><title>${ms.toFixed(1)} ms · ${["Excelente","Boa","Regular","Ruim","Crítica"][level-1]}</title></rect>`;}else svg+=`<text x="${x}" y="${base-3}" style="fill:var(--chart-failure)">×</text>`;const n=scores.get(r.completedAt);if(n!==undefined){const pt=[x+step*.35,base-n*18];if(prev)svg+=`<path d="M${prev.join(' ')}L${pt.join(' ')}" stroke="var(--chart-note)" stroke-width="2" fill="none"/>`;svg+=`<circle cx="${pt[0]}" cy="${pt[1]}" r="2" fill="var(--chart-note)"/>`;prev=pt;}else prev=null;});svg+=`<text x="40" y="230">${new Date(data[0].completedAt).toLocaleTimeString('pt-BR')}</text><text x="620" y="230" text-anchor="end">${new Date(data.at(-1).completedAt).toLocaleTimeString('pt-BR')}</text></svg>`;el.innerHTML=svg;}catch(e){if(el.isConnected)el.textContent='Não foi possível ler as medições.';}}
function selectHomeTab(i){for(const b of main.querySelectorAll('[data-home-tab]')){const on=Number(b.dataset.homeTab)===i;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;main.querySelector('#home-pane-'+b.dataset.homeTab).hidden=!on;}if(i===1)refreshLiveChart();}
main.addEventListener('click',e=>{const b=e.target.closest('[data-home-tab]');if(b)selectHomeTab(Number(b.dataset.homeTab));});
main.addEventListener('keydown',e=>{const b=e.target.closest('[data-home-tab]');if(!b||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const i=e.key==='Home'?0:e.key==='End'?2:(Number(b.dataset.homeTab)+(e.key==='ArrowRight'?1:2))%3;selectHomeTab(i);main.querySelector('#home-tab-'+i).focus();});
document.addEventListener('pingnet:monitor',refreshLiveChart);

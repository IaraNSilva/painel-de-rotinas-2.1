/* ====== ROTINAS — definição (ATUALIZADO) ====== */
const ROTINAS = [
  {
    nome: "Movimentar (verificar) - alternância 6+6",
    dias: ["qua"],
    grupoA: [
      "[JEF] Processo migrado - Migração concluída",
      "[JEF] Cumprimento de sentença - Cumprir",
      "[JEF] Expediente - Com manifestação",
      "[JEF] Expediente - Sem manifestação",
      "[JEF] Expediente de contrarrazões de recurso - Com manifestação",
      "[JEF] Expediente de recurso - Com manifestação",
    ],
    grupoB: [
      "[JEF] Expediente de obrigação de fazer - Sem manifestação",
      "[JEF] Expediente de obrigação de fazer - Com manifestação",
      "[JEF] Obrigação de fazer - Intimar",
      "[JEF] Remessa para TR - Remeter",
      "[JEF] Secretaria - Documento assinado - Verificar",
      "[JEF] DJEN - Analisar falha",
    ],
  },
  {
    nome: "RPV-PRC (ter/qui)",
    dias: ["ter", "qui"],
    itens: [
      "[JEF] RPV-PRC - Expediente - Com manifestação",
      "[JEF] RPV-PRC - Expediente - Sem manifestação",
      "[JEF] RPV-PRC - Revisar comunicação",
      "[JEF] RPV-PRC - Autuar requisitório",
    ],
  },
  {
    nome: "Secretaria (seg)",
    dias: ["seg"],
    itens: [
      "[JEF] Secretaria - Recebidos do magistrado com pendência de intimação",
      "[JEF] Secretaria - Recebidos do magistrado sem intimação - Urgente",
    ],
  },
  {
    nome: "Secretaria (qua)",
    dias: ["qua"],
    itens: [
      "[JEF] Secretaria - Recebidos do magistrado sem intimação",
    ],
  },
  {
    nome: "Controlar (quinzenal - sextas PAR)",
    dias: ["sex"],
    controlarQuinzenal: true,
    itens: [
      "[JEF] Controle de prazo - Em curso",
      "[JEF] Controle de prazo para contrarrazões de recurso - Em curso",
      "[JEF] Controle de prazo para contrarrazões dos embargos - Em curso",
      "[JEF] Controle de prazo para obrigação de fazer - Em curso",
      "[JEF] Controle de prazo para recurso - Em curso",
      "[JEF] Remessa para TR - Aguardar obrigação de fazer",
      "[JEF] RPV-PRC - Controle de prazo - Em curso",
      "[JEF] Secretaria - Aguardar obrigação de fazer",
      "[JEF] RPV-PRC - Elaborar comunicação",
    ],
  },
  {
    nome: "Arquivar/TR - Segunda",
    dias: ["seg"],
    itens: [
      "[JEF] Arquivamento - analisar nova petição",
      "[JEF] Arquivar - Analisar conclusão aberta",
      "[JEF] Devolvidos da TR",
      "[JEF] DJEN - Aguardar publicação",
      "[JEF] Recebidos da TR",
    ],
  },
  {
    nome: "Arquivar/TR - Terça/Quinta",
    dias: ["ter","qui"],
    itens: [
      "[JEF] Arquivamento - analisar nova petição",
      "[JEF] Arquivar - Analisar conclusão aberta",
      "[JEF] Devolvidos da TR",
      "[JEF] DJEN - Aguardar publicação",
      "[JEF] Recebidos da TR",
      "[JEF] Remessa para TR - analisar pendência",
      "[JEF] Remessa para TR - analisar perícia",
      "[JEF] Remessa para TR - Fechar expediente",
      "[JEF] Remessa para TR - Aguardar obrigação de fazer",
      "[JEF] Remessa para TR - Remeter",
      "[JEF] Trânsito em julgado - Certificar",
    ],
  },
  {
    nome: "Elaborar - Segunda",
    dias: ["seg"],
    itens: [
      "[JEF] Comunicação - elaborar",
      "[JEF] Cálculo - Elaborar",
      "[JEF] Elaborar documento",
    ],
  },
  {
    nome: "Elaborar - Terça",
    dias: ["ter"],
    itens: [
      "[JEF] Cálculo - Elaborar",
      "[JEF] RPV-PRC - Elaborar",
    ],
  },
  {
    nome: "Elaborar - Quarta",
    dias: ["qua"],
    itens: [
      "[JEF] Cálculo - Elaborar",
    ],
  },
  {
    nome: "Elaborar - Quinta",
    dias: ["qui"],
    itens: [
      "[JEF] RPV-PRC - Elaborar",
    ],
  },
  {
    nome: "Analisar",
    dias: ["sex"],
    itens: [
      "[JEF] Analisar - Secretaria",
      "[JEF] Comunicação - Expediente físico - Não devolvidos",
      "[JEF] Comunicação - Pendência na seleção de partes",
      "[JEF] Comunicação automática - Analisar falha",
      "[JEF] Comunicação - Expediente físico - Informar prazo",
      "[JEF] Comunicação - Expediente físico - Não cumpridos",
      "[JEF] Comunicação - Expediente físico - Aguardar",
      "[JEF] Devolvidos da contadoria externa",
      "[JEF] Devolvidos do CEJUSC - Tramitação externa",
      "[JEF] Convênios - Consultar SISBAJUD",
      "[JEF] Secretaria - Documento assinado",
      "[JEF] Secretaria - Documento assinado - Verificar",
    ],
  },
];

/* ====== Utilitários ====== */
const DOW = ["dom","seg","ter","qua","qui","sex","sab"];
const fmtISO = d => {
  const t=new Date(d); return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
};
function weekNumberISO(date){
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay()||7; d.setUTCDate(d.getUTCDate()+4-dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(),0,1));
  return Math.ceil(((d-yearStart)/86400000+1)/7);
}
const isWeekEven = (date)=> weekNumberISO(date)%2===0;

/* ====== Estado + storage ====== */
const state = {
  viewDate:new Date(),
  selectedDate:new Date(),
  controlarMode: localStorage.getItem("controlarMode") || "auto",
};
const loadDone = iso => JSON.parse(localStorage.getItem("done:"+iso) || "{}");
const saveDone = (iso,map)=> localStorage.setItem("done:"+iso, JSON.stringify(map));

/* ====== CONTROLAR regra ====== */
function shouldShowControlar(date){
  if(state.controlarMode==="odd") return !isWeekEven(date);
  return isWeekEven(date);
}

/* ====== tarefas por dia ====== */
function tarefasDoDia(date){
  const dia = DOW[date.getDay()];
  const even = isWeekEven(date);
  const out=[];
  for(const r of ROTINAS){
    if(!r.dias.includes(dia)) continue;
    if(r.controlarQuinzenal && !shouldShowControlar(date)) continue;
    if(r.grupoA && r.grupoB && dia==="qua"){
      out.push({rotina:r.nome,itens: even? r.grupoA : r.grupoB});
    }else{
      out.push({rotina:r.nome,itens:r.itens});
    }
  }
  return out;
}

/* ====== DOM refs ====== */
const monthTitle=document.getElementById("monthTitle");
const grid=document.getElementById("grid");
const dayTitle=document.getElementById("dayTitle");
const taskList=document.getElementById("taskList");
const modeSel=document.getElementById("controlarMode");
const baseBtn=document.getElementById("setBaseBtn");
const baseInfo=document.getElementById("baseInfo");
const pendingBtn=document.getElementById("pendingBtn");
const pendingModal=document.getElementById("pendingModal");
const pendingBackdrop=document.getElementById("pendingBackdrop");
const closePending=document.getElementById("closePending");
const pendingList=document.getElementById("pendingList");
const rangeInfo=document.getElementById("rangeInfo");
const rangeButtons=document.querySelectorAll(".rangeBtn");
const exportBtn=document.getElementById("exportBtn");
const importInput=document.getElementById("importInput");

/* ====== Navegação ====== */
document.getElementById("todayBtn").onclick=()=>{state.viewDate=new Date();renderCalendar();};
document.getElementById("prevBtn").onclick=()=>{const d=new Date(state.viewDate);d.setMonth(d.getMonth()-1);state.viewDate=d;renderCalendar();};
document.getElementById("nextBtn").onclick=()=>{const d=new Date(state.viewDate);d.setMonth(d.getMonth()+1);state.viewDate=d;renderCalendar();};

modeSel.value=state.controlarMode;
updateBaseInfo();
modeSel.addEventListener("change",()=>{
  state.controlarMode=modeSel.value;
  localStorage.setItem("controlarMode",state.controlarMode);
  renderCalendar();
  if(state.selectedDate) renderTasks(state.selectedDate);
});
if(baseBtn){
  baseBtn.addEventListener("click",()=>{
    alert("No modo automático, o CONTROLAR aparece nas sextas-feiras PAR.\nSe preferir ver nas ímpares, use o seletor e escolha “semanas ÍMPAR”.");
  });
}
function updateBaseInfo(){
  if(!baseInfo) return;
  baseInfo.textContent = state.controlarMode==="odd" ? "Exibindo CONTROLAR nas sextas ÍMPAR" : "Automático: exibindo CONTROLAR nas sextas PAR";
}

/* ====== Render calendário ====== */
function renderCalendar(){
  const y=state.viewDate.getFullYear(), m=state.viewDate.getMonth();
  const first=new Date(y,m,1), firstDow=first.getDay(), prev=(firstDow+7)%7;
  const start=new Date(y,m,1-prev);
  monthTitle.textContent=new Date(y,m,1).toLocaleDateString("pt-BR",{month:"long",year:"numeric"});
  grid.innerHTML="";
  for(let i=0;i<42;i++){
    const d=new Date(start); d.setDate(start.getDate()+i);
    const cell=document.createElement("div"); cell.className="cell";
    if(d.getMonth()!==m) cell.style.opacity="0.45";
    const num=document.createElement("div"); num.className="num"; num.textContent=d.getDate(); cell.appendChild(num);

    // packs & totals
    const packs=tarefasDoDia(d);
    const total = packs.reduce((a,p)=> a + (p.itens?.length||0), 0);
    // concluídas do dia (para indicador)
    const doneMap = loadDone(fmtISO(d));
    let doneCount=0;
    packs.forEach(p=>(p.itens||[]).forEach(t=>{ if(doneMap[`${p.rotina}::${t}`]) doneCount++; }));

    if(total>0){
      const hint=document.createElement("div"); hint.className="hint";
      const txt=document.createElement("div"); txt.style.fontSize="11px"; txt.style.color="var(--muted)";
      txt.textContent = `${doneCount}/${total}`;
      hint.appendChild(txt);

      const hasCtrl = packs.some(p=>(p.rotina||"").toLowerCase().includes("controlar"));
      if(hasCtrl){ const chip=document.createElement("span"); chip.className="chip"; chip.textContent="CTRL"; hint.appendChild(chip); }

      const dots=Math.min(4, Math.ceil(total/3));
      for(let j=0;j<dots;j++){const dot=document.createElement("div");dot.className="dot";hint.appendChild(dot);}
      cell.appendChild(hint);

      if(doneCount===total && total>0) cell.classList.add("complete");
    }

    if(fmtISO(d)===fmtISO(new Date())) cell.style.outline="2px solid var(--accent)";
    cell.onclick=()=>{
      state.selectedDate=d;
      document.querySelectorAll(".cell.selected").forEach(el=>el.classList.remove("selected"));
      cell.classList.add("selected");
      renderTasks(d);
    };
    grid.appendChild(cell);
  }
}

/* ====== Render tarefas ====== */
function renderTasks(date){
  const iso=fmtISO(date);
  dayTitle.textContent = `${date.toLocaleDateString("pt-BR",{weekday:"long"})} — ${date.toLocaleDateString("pt-BR")} (Sem. ${weekNumberISO(date)} ${isWeekEven(date)?"PAR":"ÍMPAR"})`;
  const packs=tarefasDoDia(date);
  taskList.innerHTML="";
  if(packs.length===0){ taskList.innerHTML='<p class="muted">Sem rotinas configuradas para este dia.</p>'; return; }
  const done=loadDone(iso);

  packs.forEach((p,pi)=>{
    const h4=document.createElement("h4"); h4.textContent=p.rotina; taskList.appendChild(h4);
    (p.itens||[]).forEach((txt,ti)=>{
      const id=`${pi}-${ti}`, key=`${p.rotina}::${txt}`;
      const row=document.createElement("div"); row.className="task";
      const cb=document.createElement("input"); cb.type="checkbox"; cb.id=id; cb.checked=!!done[key];
      if(cb.checked) row.classList.add("done");
      cb.onchange=()=>{ done[key]=cb.checked; saveDone(iso,done); row.classList.toggle("done",cb.checked); renderCalendar(); };
      const label=document.createElement("label"); label.htmlFor=id; label.innerHTML=`<span class="t">${txt}</span><small>${p.rotina}</small>`;
      // clique simples: copiar
      label.addEventListener("click",(ev)=>{
        if(ev.detail===1){ navigator.clipboard?.writeText(txt); row.classList.add("copied"); setTimeout(()=>row.classList.remove("copied"),600); }
      });
      // duplo clique: urgente (vermelho)
      label.addEventListener("dblclick",(ev)=>{ row.classList.toggle("urgent"); });

      row.appendChild(cb); row.appendChild(label); taskList.appendChild(row);
    });
  });
}

/* ====== Pendências ====== */
const startOfMonth=d=> new Date(d.getFullYear(), d.getMonth(), 1);
const endOfYesterday=()=>{const t=new Date();t.setHours(0,0,0,0);t.setDate(t.getDate()-1);return t;};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const daysDiff=(a,b)=>{const A=new Date(a.getFullYear(),a.getMonth(),a.getDate());const B=new Date(b.getFullYear(),b.getMonth(),b.getDate());return Math.floor((B-A)/86400000);};
function getRange(mode){ const end=endOfYesterday(); let start; if(mode==="7") start=addDays(end,-6); else if(mode==="30") start=addDays(end,-29); else start=startOfMonth(new Date()); return [start,end]; }
function collectPending(rangeMode="month"){
  const [start,end]=getRange(rangeMode);
  if(rangeInfo) rangeInfo.textContent=`${start.toLocaleDateString("pt-BR")} — ${end.toLocaleDateString("pt-BR")}`;
  const pend=[];
  for(let d=new Date(start); d<=end; d=addDays(d,1)){
    const packs=tarefasDoDia(d); if(!packs.length) continue;
    const iso=fmtISO(d), done=loadDone(iso), age=daysDiff(d,new Date());
    packs.forEach(p=> (p.itens||[]).forEach(txt=>{ const key=`${p.rotina}::${txt}`; if(!done[key]) pend.push({iso,date:new Date(d),weekday:d.toLocaleDateString("pt-BR",{weekday:"long"}),rotina:p.rotina,titulo:txt,ageDays:age}); }));
  }
  pend.sort((a,b)=> b.ageDays-a.ageDays || a.date-b.date);
  return pend;
}
function ageClass(d){ if(d>=14) return "danger"; if(d>=7) return "warn"; return "ok"; }
function renderPendingList(items){
  if(!pendingList) return; pendingList.innerHTML="";
  if(!items.length){ pendingList.innerHTML='<p class="muted">Nenhuma pendência no período escolhido 🎉</p>'; return; }
  items.forEach(it=>{
    const div=document.createElement("div"); div.className="pItem";
    const age=document.createElement("div"); age.className=`pAge ${ageClass(it.ageDays)}`; age.textContent=`${it.ageDays}d`; div.appendChild(age);
    const body=document.createElement("div");
    const title=document.createElement("div"); title.className="pTitle"; title.textContent=it.titulo;
    const meta=document.createElement("div"); meta.className="pMeta"; meta.textContent=`${it.weekday} — ${it.iso} · ${it.rotina}`;
    body.appendChild(title); body.appendChild(meta); div.appendChild(body);
    const go=document.createElement("button"); go.className="pGo"; go.textContent="Ir para o dia";
    go.onclick=()=>{ state.viewDate=new Date(it.date); renderCalendar(); const cells=[...document.querySelectorAll("#grid .cell")]; const target=cells.find(c=>{const n=c.querySelector(":scope .num"); return n && n.textContent==String(it.date.getDate()) && c.style.opacity!=="0.45";}); if(target) target.click(); pendingModal.classList.add("hidden"); };
    div.appendChild(go); pendingList.appendChild(div);
  });
}
function openPendingModal(mode="month"){ renderPendingList(collectPending(mode)); pendingModal.classList.remove("hidden"); }
if(pendingBtn) pendingBtn.addEventListener("click",()=>openPendingModal("month"));
if(pendingBackdrop) pendingBackdrop.addEventListener("click",()=>pendingModal.classList.add("hidden"));
if(closePending) closePending.addEventListener("click",()=>pendingModal.classList.add("hidden"));
if(rangeButtons?.length) rangeButtons.forEach(b=> b.addEventListener("click",()=>openPendingModal(b.dataset.range)) );

/* ====== Exportar / Importar histórico ====== */
function exportHistory(){
  const all = {};
  for(let i=0;i<localStorage.length;i++){
    const k = localStorage.key(i);
    if(k && k.startsWith("done:")) all[k] = JSON.parse(localStorage.getItem(k));
  }
  const blob = new Blob([JSON.stringify(all,null,2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href=url; a.download="painel-rotinas-historico.json"; a.click();
  URL.revokeObjectURL(url);
}
function importHistory(file){
  const r = new FileReader();
  r.onload = () => {
    try{
      const data = JSON.parse(r.result);
      Object.entries(data).forEach(([k,v])=>{ if(k.startsWith("done:")) localStorage.setItem(k, JSON.stringify(v)); });
      alert("Histórico importado com sucesso!");
      renderCalendar();
      if(state.selectedDate) renderTasks(state.selectedDate);
    }catch(e){ alert("Arquivo inválido."); }
  };
  r.readAsText(file);
}
exportBtn?.addEventListener("click", exportHistory);
importInput?.addEventListener("change", (e)=>{
  const f=e.target.files?.[0]; if(f) importHistory(f);
  e.target.value="";
});

/* ====== Inicialização ====== */
renderCalendar();
renderTasks(state.selectedDate);

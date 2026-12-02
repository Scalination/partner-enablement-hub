"use strict";
const {tasks,initial,normalize,progress,toggle}=HubModel;
const key="peh-v01";
let completed=initial.slice(),current="overview",filter="All",expanded=null;
try{const saved=localStorage.getItem(key);if(saved!==null)completed=normalize(JSON.parse(saved));}catch(e){}
const root=document.getElementById("view");
function save(){try{localStorage.setItem(key,JSON.stringify(completed));}catch(e){}}
function announce(msg){document.getElementById("announcement").textContent=msg;}
function bar(p){return '<div class="bar" role="progressbar" aria-label="Illustrative readiness" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p.score+'"><span style="width:'+p.score+'%"></span></div>'}
function metric(label,value,detail){return '<div class="metric"><small>'+label+'</small><strong>'+value+'</strong><small>'+detail+'</small></div>'}
function advisor(p){const n=p.next;return n?'<div class="advisor-content"><span class="tag">NEXT BEST ACTION · '+n.stage.toUpperCase()+'</span><h3>'+n.title+'</h3><p>'+n.description+'</p><div class="mini-facts"><div><small>Suggested owner</small><strong>'+n.owner+'</strong></div><div><small>Estimated effort</small><strong>'+n.effort+'</strong></div></div><div class="callout"><strong>Why this matters</strong><p>Supports '+n.outcome.toLowerCase()+'. This is your earliest incomplete milestone.</p></div><button class="primary" data-task="'+n.id+'">Review action →</button></div>':'<div class="callout"><h3>Demo plan complete</h3><p>All readiness milestones are marked complete. Delivery and measurement are planned modules; no certification or customer outcome is implied.</p></div>'}
function stages(p){return '<div class="stage-grid">'+p.stages.map((s,i)=>'<button class="stage-card" data-stage="'+s.stage+'"><span class="stage-number">'+String(i+1).padStart(2,"0")+'</span><strong>'+s.stage+'</strong><span class="stage-status '+(s.status==="Complete"?"done":"")+'">'+s.status+'</span><small>'+(s.total?s.completed+' / '+s.total+' milestones':"Future module")+'</small></button>').join("")+'</div>'}
function taskRows(items){if(!items.length)return '<p class="empty">This stage is reserved for a future release. No tasks are available yet.</p>';return items.map(t=>{const done=completed.includes(t.id),open=expanded===t.id;return '<article class="task-row"><div class="task-main"><input type="checkbox" id="step-'+t.id+'" data-step="'+t.id+'" '+(done?"checked":"")+'><label for="step-'+t.id+'"><strong>'+t.title+'</strong><small>'+t.stage+' · '+t.owner+' · '+t.effort+'</small></label><button class="detail-button" data-detail="'+t.id+'" aria-expanded="'+open+'" aria-controls="detail-'+t.id+'">'+(open?"Hide":"Details")+'</button></div><div id="detail-'+t.id+'" class="task-detail" '+(open?"":"hidden")+'><p>'+t.description+'</p><dl><dt>Illustrative evidence</dt><dd>'+t.evidence+'</dd><dt>Intended outcome</dt><dd>'+t.outcome+'</dd></dl><p class="meta">Checking this task simulates completion; evidence is not actually submitted or reviewed.</p></div></article>'}).join("")}
function render(){
 const p=progress(completed),labels={overview:"Overview",enablement:"Enablement journey",advisor:"Partner advisor"};
 document.getElementById("crumb").textContent=labels[current];
 document.querySelectorAll("[data-view]").forEach(b=>{if(b.dataset.view===current)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 if(current==="overview"){
 root.innerHTML='<div class="page-heading"><div><span class="tag">PARTNER WORKSPACE / OVERVIEW</span><h1>Good to see you, Summit.</h1><p class="sub">Build a delivery-ready AI services practice, one measurable milestone at a time.</p></div><span class="status-chip">● Fictional partner</span></div><section class="hero"><div><span class="pill">PRACTICE ENABLEMENT PLAN</span><h2>From capability to customer impact.</h2><p>'+(p.next?'Your next milestone: '+p.next.title:'Your demo readiness plan is complete.')+'</p><button class="primary" data-go="enablement">Open action plan →</button></div><div class="readiness-ring" style="--readiness:'+p.score+'%"><div><strong>'+p.score+'%</strong><small>Readiness</small></div></div></section><div class="grid metric-grid">'+metric("Illustrative partner tier","Select","Fixed example · not official status")+metric("Milestones completed",p.count+" / "+p.total,"Demo plan progress")+metric("Open actions",p.total-p.count,"Remaining readiness milestones")+metric("Practice focus","AI services","Enterprise knowledge workflows")+'</div><section class="panel journey"><div class="section-head"><div><h2>Partner activation journey</h2><p class="sub">Select a stage to explore its milestones.</p></div><span class="tag">'+p.count+' of '+p.total+' complete</span></div>'+stages(p)+'</section><div class="columns dashboard-columns"><section class="panel"><div class="section-head"><h2>Priority actions</h2><button class="text-button" data-go="enablement">View all →</button></div>'+taskRows(tasks.filter(t=>!completed.includes(t.id)).slice(0,3))+(p.count===p.total?'<p>All five demo actions complete.</p>':'')+'</section><section class="panel advisor-panel"><div class="section-head"><h2>✧ Partner advisor</h2><span class="status-chip">Simulated</span></div>'+advisor(p)+'</section></div>';
 }else if(current==="enablement"){
 const list=tasks.filter(t=>filter==="All"||t.stage===filter);
 root.innerHTML='<span class="tag">PRACTICE DEVELOPMENT</span><h1>Enablement journey</h1><p class="sub">Review actions, evidence expectations and intended outcomes. Mark fictional milestones complete to explore the workflow.</p><section class="panel journey">'+stages(p)+'</section><div class="columns"><section class="panel"><div class="section-head"><h2>Action plan</h2><label class="filter-label">Stage <select id="stage-filter">'+["All",...HubModel.stages].map(s=>'<option '+(s===filter?"selected":"")+'>'+s+'</option>').join("")+'</select></label></div>'+taskRows(list)+'</section><section class="panel advisor-panel"><h2>Practice readiness</h2><strong class="large-score">'+p.score+'%</strong>'+bar(p)+'<p class="meta">Five equally weighted demonstration milestones. Tier status does not change automatically.</p><h2>Next best action</h2>'+advisor(p)+'</section></div>';
 }else{
 root.innerHTML='<span class="tag">RULE-BASED DEMO · NO LIVE AI</span><h1>Partner advisor</h1><p class="sub">Context-aware guidance driven by your fictional practice readiness, with transparent recommendation logic.</p><div class="columns" style="margin-top:24px"><section class="panel advisor-panel"><h2>Recommended action</h2>'+advisor(p)+'</section><section class="panel"><h2>Recommendation context</h2><div class="mini-facts"><div><small>Partner</small><strong>Summit Consulting</strong></div><div><small>Practice</small><strong>AI services</strong></div><div><small>Readiness</small><strong>'+p.score+'%</strong></div><div><small>Completed</small><strong>'+p.count+' / '+p.total+'</strong></div></div><div class="callout"><strong>How it works</strong><p>The advisor identifies the first incomplete milestone in the defined sequence. It does not use a live model or claim to validate capabilities.</p></div></section></div>';
 }
}
function go(view,stage="All",task=null){current=view;filter=stage;expanded=task;render();document.getElementById("main").focus();}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
root.addEventListener("click",e=>{
 const btn=e.target.closest("button");if(!btn)return;
 if(btn.dataset.go){go(btn.dataset.go);return}
 if(btn.dataset.stage){go("enablement",btn.dataset.stage);return}
 if(btn.dataset.task){const t=tasks.find(t=>t.id===btn.dataset.task);if(t)go("enablement",t.stage,t.id);return}
 if(btn.dataset.detail){expanded=expanded===btn.dataset.detail?null:btn.dataset.detail;render();root.querySelector('[data-detail="'+btn.dataset.detail+'"]')?.focus();}
});
root.addEventListener("change",e=>{
 if(e.target.id==="stage-filter"){filter=e.target.value;expanded=null;render();document.getElementById("stage-filter")?.focus();return}
 const id=e.target.dataset.step;if(!id)return;
 completed=toggle(completed,id,e.target.checked);save();render();
 (document.getElementById("step-"+id)||root.querySelector("[data-step]")||document.getElementById("main")).focus();
 announce("Readiness updated to "+progress(completed).score+" percent.");
});
document.getElementById("reset").addEventListener("click",()=>{if(!window.confirm("Reset fictional demo progress to the starting state?"))return;completed=initial.slice();save();go("overview");announce("Demo reset to initial state.");});
render();

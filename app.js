"use strict";
const {tasks,progress}=HubModel;
const W=HubWorkflow,key="peh-v03-actions";
let workflowState=W.seed(),current="overview",filter="All",expanded=null;
try{const saved=localStorage.getItem(key);if(saved!==null)workflowState=W.normalize(JSON.parse(saved));}catch(e){}
let completed=W.checked(workflowState);
const root=document.getElementById("view");
function save(){try{localStorage.setItem(key,JSON.stringify(workflowState));}catch(e){}}
function apply(result){if(!result.ok)return false;workflowState=result.state;completed=W.checked(workflowState);save();return true;}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function taskName(id){return tasks.find(t=>t.id===id)?.title||id;}
function announce(msg){document.getElementById("announcement").textContent=msg;}
function bar(p){return '<div class="bar" role="progressbar" aria-label="Illustrative readiness" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p.score+'"><span style="width:'+p.score+'%"></span></div>'}
function metric(label,value,detail){return '<div class="metric"><small>'+label+'</small><strong>'+value+'</strong><small>'+detail+'</small></div>'}
function advisor(p){const n=p.next;return n?'<div class="advisor-content"><span class="tag">NEXT BEST ACTION · '+n.stage.toUpperCase()+'</span><h3>'+n.title+'</h3><p>'+n.description+'</p><div class="mini-facts"><div><small>Suggested owner</small><strong>'+n.owner+'</strong></div><div><small>Estimated effort</small><strong>'+n.effort+'</strong></div></div><div class="callout"><strong>Why this matters</strong><p>Supports '+n.outcome.toLowerCase()+'. This is your earliest incomplete milestone. Complete its required action before checking it off.</p></div><button class="primary" data-task="'+n.id+'">Review action →</button></div>':'<div class="callout"><h3>Demo plan complete</h3><p>All readiness milestones are marked complete. Delivery and measurement are planned modules; no certification or customer outcome is implied.</p></div>'}
function stages(p){return '<div class="stage-grid">'+p.stages.map((s,i)=>'<button class="stage-card" data-stage="'+s.stage+'"><span class="stage-number">'+String(i+1).padStart(2,"0")+'</span><strong>'+s.stage+'</strong><span class="stage-status '+(s.status==="Complete"?"done":"")+'">'+s.status+'</span><small>'+(s.total?s.completed+' / '+s.total+' milestones':"Future module")+'</small></button>').join("")+'</div>'}
function evidenceList(id){
 const r=workflowState[id],c=W.configs[id];if(!r)return "";
 return '<dl class="evidence-list">'+c.fields.map(f=>'<dt>'+esc(f.label)+'</dt><dd>'+esc(r.data[f.id]||"—")+'</dd>').join("")+'</dl>';
}
function actionForm(t){
 const c=W.configs[t.id],r=workflowState[t.id],blocking=W.blocked(workflowState,t.id);
 if(blocking.length)return '<div class="callout"><strong>Prerequisites</strong><p>Check off '+blocking.map(taskName).map(esc).join(", ")+' before starting this action.</p></div>';
 if(r?.status==="passed")return '<div class="callout"><strong>Action accepted</strong><p>'+(r.checked?"Milestone checked off.":"You can now check off this milestone.")+'</p></div>'+evidenceList(t.id);
 if(r?.status==="review")return '<div class="callout"><strong>Awaiting internal review</strong><p>The milestone remains locked until the simulated program administrator approves the submission.</p><button class="text-button" data-go="internal">Open internal review →</button></div>'+evidenceList(t.id);
 return (r?.status==="revision"?'<div class="callout"><strong>Revision requested</strong><p>'+esc(r.note)+'</p></div>':"")+'<form class="action-form" data-action="'+t.id+'"><span class="tag">'+c.type+'</span><h3>'+c.cta+'</h3>'+(c.lesson?'<div class="lesson"><strong>Mini lesson · text-based training</strong><p><a class="resource-link" href="https://academy.openai.com/public/courses/ai-foundations-dnq5w" target="_blank" rel="noopener noreferrer">Open official OpenAI AI Foundations course ↗</a></p>'+c.lesson.map(x=>'<p>'+esc(x)+'</p>').join("")+'<small>Read the lesson, then answer both questions correctly.</small></div>':"")+'<p class="meta">Enter fictional sample information only. No actual booking, external submission or certification takes place.</p>'+c.fields.map(f=>{
 const val=r?.data[f.id]||"",id="field-"+t.id+"-"+f.id;
 return '<div class="field"><label for="'+id+'">'+esc(f.label)+'</label>'+(f.options?'<select required id="'+id+'" data-field="'+f.id+'"><option value="">Choose an answer</option>'+f.options.map(v=>'<option '+(v===val?"selected":"")+' value="'+esc(v)+'">'+esc(v)+'</option>').join("")+'</select>':f.number?'<input required type="number" min="'+f.min+'" max="'+f.max+'" step="1" id="'+id+'" data-field="'+f.id+'" value="'+esc(val)+'">':'<textarea required minlength="'+(f.min||1)+'" maxlength="1000" rows="3" id="'+id+'" data-field="'+f.id+'">'+esc(val)+'</textarea>')+'</div>';
 }).join("")+'<p class="form-error" role="alert"></p><button class="primary" type="submit">'+(c.review?"Submit for review":"Complete action")+'</button></form>';
}
function taskRows(items){
 if(!items.length)return '<p class="empty">This stage is reserved for a future release. No tasks are available yet.</p>';
 return items.map(t=>{
 const done=completed.includes(t.id),open=expanded===t.id,status=W.status(workflowState,t.id),canCheck=workflowState[t.id]?.status==="passed"&&!W.blocked(workflowState,t.id).length;
 return '<article class="task-row"><div class="task-main"><input type="checkbox" id="step-'+t.id+'" data-step="'+t.id+'" '+(done?"checked":"")+' '+(canCheck?"":"disabled")+' aria-describedby="status-'+t.id+'"><label for="step-'+t.id+'"><strong>'+t.title+'</strong><small>'+t.stage+' · '+W.configs[t.id].type+' · '+t.effort+'</small><span id="status-'+t.id+'" class="action-status">'+status+'</span></label><button class="detail-button" data-detail="'+t.id+'" aria-expanded="'+open+'" aria-controls="detail-'+t.id+'">'+(open?"Hide":done?"Review":"Open action →")+'</button></div><div id="detail-'+t.id+'" class="task-detail" '+(open?"":"hidden")+'><p>'+t.description+'</p><dl><dt>Intended outcome</dt><dd>'+t.outcome+'</dd></dl>'+actionForm(t)+'</div></article>';
 }).join("");
}
function internalPanel(p){
 const stats=W.stats(workflowState),pending=tasks.filter(t=>workflowState[t.id]?.status==="review");
 return '<span class="tag">VENDOR WORKSPACE · SIMULATED INTERNAL VIEW</span><h1>Program performance &amp; reviews</h1><p class="sub">Track actionable enablement KPIs and review submissions. Metrics reflect the single fictional Summit Consulting workspace in this browser.</p><div class="grid metric-grid">'+metric("Readiness",p.score+"%","Checked milestones / assigned milestones")+metric("Actions accepted",stats.passed+" / "+stats.total,"Accepted or passed actions")+metric("Pending reviews",stats.pending,"Submitted, not yet accepted")+metric("Blocked actions",stats.blocked,"Prerequisites incomplete")+'</div><div class="columns"><section class="panel"><h2>Partner readiness by stage</h2><p class="sub">Summit Consulting · '+programState.tier+' (illustrative)</p>'+p.stages.map(stage=>'<div class="kpi-row"><strong>'+stage.stage+'</strong><span>'+stage.status+'</span><div class="bar"><span style="width:'+(stage.total?Math.round(stage.completed/stage.total*100):0)+'%"></span></div><small>'+(stage.total?stage.completed+" / "+stage.total:"Future module")+'</small></div>').join("")+'<div class="callout"><strong>Program intervention</strong><p>'+(p.next?'Next incomplete milestone: '+p.next.title:'All current milestones checked off.')+'</p><p>Revision requests: '+stats.revision+'</p></div></section><section class="panel"><h2>Review queue</h2><p class="sub">Review fictional submitted evidence; approval unlocks partner check-off.</p>'+(pending.length?pending.map(t=>'<article class="review-card"><span class="tag">'+t.stage+' · '+W.configs[t.id].type+'</span><h3>'+t.title+'</h3>'+evidenceList(t.id)+'<label for="review-note-'+t.id+'">Revision feedback (optional)</label><textarea id="review-note-'+t.id+'" rows="2" maxlength="1000" placeholder="What should be revised?"></textarea><div class="actions"><button class="primary" data-review="'+t.id+'" data-decision="approve" '+(W.blocked(workflowState,t.id).length?"disabled":"")+'>Approve</button><button class="secondary" data-review="'+t.id+'" data-decision="revise" '+(W.blocked(workflowState,t.id).length?"disabled":"")+'>Request revision</button></div></article>').join(""):'<p class="empty">No submissions awaiting review. Submit an action from the partner workspace to see it here.</p>')+'</section></div><section class="panel journey"><h2>Commercial and customer outcomes</h2><p>See the services program performance section below for fictional co-sell, deployment and adoption metrics.</p><p class="meta">This is a demonstration role switch, not access-controlled administration. No real partner records or network requests.</p></section>';
}
// All names and roles below are fictional demonstration contacts.
const contacts=[
 {initials:"AM",name:"Alex Morgan",role:"Partner enablement manager",focus:"Primary relationship owner",help:"Onboarding, enablement roadmap and program navigation.",stage:"Orient"},
 {initials:"JL",name:"Jordan Lee",role:"Technical enablement lead",focus:"Proof of concept and architecture",help:"Use-case scoping, sandbox development, evaluations and technical guidance.",stage:"Build"},
 {initials:"TC",name:"Taylor Chen",role:"Partner development manager",focus:"Commercial activation",help:"Service packaging, go-to-market planning and co-sell readiness.",stage:"Activate"},
 {initials:"RP",name:"Riley Patel",role:"Customer adoption lead",focus:"Deployment and value realization",help:"Deployment planning, adoption and outcome measurement.",stage:"Validate"}
];
function teamCards(){return '<div class="team-grid">'+contacts.map(c=>'<article class="contact-card"><div class="contact-heading"><span class="contact-avatar" aria-hidden="true">'+c.initials+'</span><div><h3>'+c.name+'</h3><small>'+c.role+'</small></div></div><span class="tag">'+c.focus+'</span><p>'+c.help+'</p><button class="text-button" data-stage="'+c.stage+'">View related milestones →</button></article>').join("")+'</div>'}
function pocPanel(p){
 const path=["poc_scope","lab","review","gtm"].map(id=>tasks.find(t=>t.id===id));
 return '<section class="panel"><div class="section-head"><h2>Proof of concept brief</h2><span class="status-chip">Illustrative</span></div><h3>Enterprise knowledge assistant</h3><p class="sub">Help employees find grounded answers in a controlled set of synthetic documents.</p><dl class="brief-grid"><div><dt>Business objective</dt><dd>Reduce time spent finding internal information.</dd></div><div><dt>Scope</dt><dd>40 sample questions; synthetic documents; sandbox only.</dd></div><div><dt>Success criteria</dt><dd>At least 85% grounded answers (34 of 40), with sources and escalation when uncertain.</dd></div><div><dt>Governance</dt><dd>Review access, data handling, unsafe outputs and human oversight before deployment.</dd></div><div><dt>Partner owner</dt><dd>Practice lead</dd></div><div><dt>Enablement support</dt><dd>Jordan Lee · Technical enablement lead (fictional)</dd></div></dl><p class="meta">Example acceptance target, not a measured result or an official program requirement. No real customer data or deployment.</p></section><section class="panel journey"><h2>PoC to commercial service</h2><p class="sub">Each action leads to the next part of the partner journey.</p><div class="poc-path">'+path.map((t,i)=>'<button class="stage-card" data-task="'+t.id+'"><span class="stage-number">'+String(i+1).padStart(2,"0")+' · '+t.stage+'</span><strong>'+t.title+'</strong><span class="stage-status '+(completed.includes(t.id)?"done":"")+'">'+(completed.includes(t.id)?"Complete":"Open")+'</span><small>'+t.outcome+'</small></button>').join("")+'</div></section>';
}

function render(){
 const p=progress(completed),labels={overview:"Overview",enablement:"Enablement journey",advisor:"Partner advisor",team:"Enablement team",poc:"Proof of concept",internal:"Internal program view",learning:"Learning & competencies",solutions:"Solution library",sales:"Field workspace",opportunities:"Joint opportunities",delivery:"Customer outcomes",tiers:"Services tiers",programs:"Program designer",assigned:"Assigned programs"};
 document.getElementById("crumb").textContent=labels[current];
 document.querySelectorAll("[data-view]").forEach(b=>{if(b.dataset.view===current)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 if(programViews[current]){root.innerHTML=programViews[current]();return;}
 if(current==="overview"){
 root.innerHTML='<div class="page-heading"><div><span class="tag">PARTNER WORKSPACE / OVERVIEW</span><h1>Good to see you, Summit.</h1><p class="sub">Build a delivery-ready AI services practice, one measurable milestone at a time.</p></div><span class="status-chip">● Fictional partner</span></div><section class="hero"><div><span class="pill">PRACTICE ENABLEMENT PLAN</span><h2>From capability to customer impact.</h2><p>'+(p.next?'Your next milestone: '+p.next.title:'Your demo readiness plan is complete.')+'</p><button class="primary" data-go="enablement">Open action plan →</button></div><div class="readiness-ring" style="--readiness:'+p.score+'%"><div><strong>'+p.score+'%</strong><small>Readiness</small></div></div></section><div class="grid metric-grid">'+metric("Illustrative partner tier",programState.tier,"Demo progression · not official status")+metric("Milestones completed",p.count+" / "+p.total,"Demo plan progress")+metric("Open actions",p.total-p.count,"Remaining readiness milestones")+metric("Practice focus","AI services","Enterprise knowledge workflows")+'</div><section class="panel journey"><div class="section-head"><div><h2>Partner activation journey</h2><p class="sub">Select a stage to explore its milestones.</p></div><span class="tag">'+p.count+' of '+p.total+' complete</span></div>'+stages(p)+'</section><div class="columns dashboard-columns"><section class="panel"><div class="section-head"><h2>Priority actions</h2><button class="text-button" data-go="enablement">View all →</button></div>'+(p.count===p.total?'<p>All demo actions complete.</p>':taskRows(tasks.filter(t=>!completed.includes(t.id)).slice(0,3)))+'</section><section class="panel advisor-panel"><div class="section-head"><h2>✧ Partner advisor</h2><span class="status-chip">Simulated</span></div>'+advisor(p)+'</section></div><section class="panel journey"><div class="section-head"><div><h2>Proof of concept</h2><p>Enterprise knowledge assistant · sample scope and acceptance criteria.</p></div><button class="text-button" data-go="poc">Open PoC workspace →</button></div></section><section class="panel journey"><div class="section-head"><div><h2>Your enablement team</h2><p class="sub">Find the right support for every stage.</p></div><button class="text-button" data-go="team">View team →</button></div>'+teamCards()+'</section>';
 }else if(current==="enablement"){
 const list=tasks.filter(t=>filter==="All"||t.stage===filter);
 root.innerHTML='<span class="tag">PRACTICE DEVELOPMENT</span><h1>Enablement journey</h1><p class="sub">Complete each required activity, obtain simulated review where required, then check off the milestone.</p><section class="panel journey">'+stages(p)+'</section><div class="columns"><section class="panel"><div class="section-head"><h2>Action plan</h2><label class="filter-label">Stage <select id="stage-filter">'+["All",...HubModel.stages].map(s=>'<option '+(s===filter?"selected":"")+'>'+s+'</option>').join("")+'</select></label></div>'+taskRows(list)+'</section><section class="panel advisor-panel"><h2>Practice readiness</h2><strong class="large-score">'+p.score+'%</strong>'+bar(p)+'<p class="meta">Six equally weighted demonstration milestones. Only accepted actions that are checked off count toward readiness.</p><h2>Next best action</h2>'+advisor(p)+'</section></div>';
 }else if(current==="internal"){
 root.innerHTML=internalPanel(p)+programKPIs();
 }else if(current==="team"){
 root.innerHTML='<span class="tag">PARTNER SUPPORT</span><h1>Your enablement team</h1><p class="sub">Dedicated support across onboarding, technical readiness, commercialization and adoption. These are fictional contacts; no messages are sent.</p><section class="panel journey">'+teamCards()+'</section>';
 }else if(current==="poc"){
 root.innerHTML='<span class="tag">ORIENT → BUILD → VALIDATE → ACTIVATE</span><h1>Proof of concept</h1><p class="sub">Establish a measurable use case early, build it safely, validate results and package the proven approach into a service.</p><div class="poc-workspace">'+pocPanel(p)+'</div>';
 }else{
 root.innerHTML='<span class="tag">RULE-BASED DEMO · NO LIVE AI</span><h1>Partner advisor</h1><p class="sub">Context-aware guidance driven by your fictional practice readiness, with transparent recommendation logic.</p><div class="columns" style="margin-top:24px"><section class="panel advisor-panel"><h2>Recommended action</h2>'+advisor(p)+'</section><section class="panel"><h2>Recommendation context</h2><div class="mini-facts"><div><small>Partner</small><strong>Summit Consulting</strong></div><div><small>Practice</small><strong>AI services</strong></div><div><small>Readiness</small><strong>'+p.score+'%</strong></div><div><small>Completed</small><strong>'+p.count+' / '+p.total+'</strong></div></div><div class="callout"><strong>How it works</strong><p>The advisor identifies the first incomplete milestone in the defined sequence. It does not use a live model or claim to validate capabilities.</p></div></section></div>';
 }
}
function go(view,stage="All",task=null){current=view;filter=stage;expanded=task;render();document.getElementById("main").focus();}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
root.addEventListener("click",e=>{
 const btn=e.target.closest("button");if(!btn)return;
 if(btn.dataset.review){
 const result=W.decide(workflowState,btn.dataset.review,btn.dataset.decision==="approve",document.getElementById("review-note-"+btn.dataset.review)?.value);
 if(apply(result)){render();document.getElementById("main").focus();announce(result.message);}else announce(result.error);return;
 }
 if(btn.dataset.program){programApply(btn.dataset.program,{id:btn.dataset.id,approve:btn.dataset.approve==="true"});return;}
 if(btn.dataset.go){go(btn.dataset.go);return}
 if(btn.dataset.stage){go("enablement",btn.dataset.stage);return}
 if(btn.dataset.task){const t=tasks.find(t=>t.id===btn.dataset.task);if(t)go("enablement",t.stage,t.id);return}
 if(btn.dataset.detail){expanded=expanded===btn.dataset.detail?null:btn.dataset.detail;render();root.querySelector('[data-detail="'+btn.dataset.detail+'"]')?.focus();}
});
root.addEventListener("change",e=>{
 if(e.target.id==="stage-filter"){filter=e.target.value;expanded=null;render();document.getElementById("stage-filter")?.focus();return}
 const id=e.target.dataset.step;if(!id)return;
 const result=W.toggle(workflowState,id,e.target.checked);if(!apply(result)){e.target.checked=completed.includes(id);announce(result.error);return;}render();
 (document.getElementById("step-"+id)||root.querySelector("[data-step]")||document.getElementById("main")).focus();
 announce("Readiness updated to "+progress(completed).score+" percent.");
});
root.addEventListener("submit",e=>{
 const form=e.target;if(form.dataset.programForm){e.preventDefault();const data=Object.fromEntries(new FormData(form));data.id=form.dataset.id;const result=programApply(form.dataset.programForm,data);if(!result.ok){const err=form.querySelector(".form-error");if(err)err.textContent=result.error;}return;}
 const formAction=form.dataset.action;if(!formAction)return;e.preventDefault();
 const data={};form.querySelectorAll("[data-field]").forEach(f=>data[f.dataset.field]=f.value);
 const result=W.submit(workflowState,form.dataset.action,data);
 if(!apply(result)){const error=form.querySelector(".form-error");if(error)error.textContent=result.error;announce(result.error);return;}
 render();document.getElementById("step-"+form.dataset.action)?.focus();announce(result.message);
});
document.getElementById("reset").addEventListener("click",()=>{if(!window.confirm("Reset fictional demo progress to the starting state?"))return;workflowState=W.seed();completed=W.checked(workflowState);save();programReset();go("overview");announce("Demo reset to initial state.");});
render();

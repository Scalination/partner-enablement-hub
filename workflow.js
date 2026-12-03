"use strict";
// Action completion and approval are illustrative browser-local workflows, not authentication.
const HubWorkflow = (() => {
  const configs={
    orientation:{type:"Questionnaire",cta:"Complete practice questionnaire",fields:[{id:"industry",label:"Target industry",options:["Manufacturing","Healthcare","Financial services","Technology"]},{id:"service",label:"Planned AI service",options:["Knowledge assistant","Document automation","Workflow automation"]},{id:"goal",label:"Business goal (fictional)",min:12}]},
    poc_scope:{type:"Research meeting",cta:"Record PoC discovery meeting",review:true,fields:[{id:"meeting",label:"Simulated meeting outcome",options:["Scope and owner agreed","Follow-up research required"]},{id:"objective",label:"Agreed business problem and scope",min:20},{id:"criteria",label:"Proposed measurable acceptance criteria",min:15},{id:"owner",label:"Fictional accountable owner",options:["Practice lead","Technical lead"]}]},
    foundations:{type:"Training + quiz",cta:"Take training and knowledge check",lesson:["Ground answers in approved sources; acknowledge uncertainty and escalate when appropriate.","Test in a controlled environment with synthetic data. Review access, privacy and safety before real deployment."],fields:[{id:"q1",label:"If the assistant lacks supporting evidence, what should it do?",options:["Invent a plausible answer","Acknowledge uncertainty and escalate","Ignore source access controls"],answer:"Acknowledge uncertainty and escalate"},{id:"q2",label:"Which data is appropriate for this demo lab?",options:["Unapproved customer files","Synthetic documents","Personal employee records"],answer:"Synthetic documents"}]},
    lab:{type:"PoC submission",cta:"Submit prototype evidence",review:true,requires:["poc_scope","foundations"],fields:[{id:"prototype",label:"Describe the fictional prototype and what was demonstrated",min:20},{id:"tests",label:"Evaluation approach and observed limitations (fictional)",min:20},{id:"data",label:"Demo data handling",options:["Synthetic documents only"]}]},
    review:{type:"Technical validation",cta:"Submit validation report",review:true,requires:["lab"],fields:[{id:"answers",label:"Correct grounded answers out of 40 (fictional)",number:true,min:0,max:40},{id:"controls",label:"Safety, access and escalation review",min:20},{id:"decision",label:"Proposed decision",options:["Proceed to service packaging","Revise and retest"]}]},
    gtm:{type:"Commercial questionnaire",cta:"Submit service offer",review:true,requires:["review"],fields:[{id:"offer",label:"Proposed service and target customer",min:20},{id:"value",label:"Business value and discovery approach",min:20},{id:"plan",label:"First engagement and next steps",min:15}]}
  };
  const seed=()=>({orientation:{status:"passed",checked:true,data:{industry:"Manufacturing",service:"Knowledge assistant",goal:"Reduce time spent finding internal information."},note:"Seeded fictional questionnaire example."}});
  function normalize(value){
    if(!value||typeof value!=="object"||Array.isArray(value))return seed();
    const out={};
    for(const id of Object.keys(configs)){
      const r=value[id];if(!r||!["passed","review","revision"].includes(r.status)||!r.data||typeof r.data!=="object")continue;
      const data={};for(const f of configs[id].fields){if(typeof r.data[f.id]==="string")data[f.id]=r.data[f.id].slice(0,1000);}
      out[id]={status:r.status,checked:r.status==="passed"&&r.checked===true,data,note:typeof r.note==="string"?r.note.slice(0,1000):""};
    }
    return out;
  }
  const checked=s=>Object.keys(configs).filter(id=>s[id]?.status==="passed"&&s[id]?.checked===true);
  function blocked(s,id){return (configs[id]?.requires||[]).filter(k=>!checked(s).includes(k));}
  function submit(s,id,data){
    const c=configs[id];if(!c)return {ok:false,error:"Unknown action."};
    if(s[id]?.status==="passed"||s[id]?.status==="review")return {ok:false,error:"This action has already been submitted."};
    if(blocked(s,id).length)return {ok:false,error:"Complete prerequisite milestones first."};
    const clean={};
    for(const f of c.fields){
      const v=String(data[f.id]??"").trim().slice(0,1000);
      if(!v||f.options&&!f.options.includes(v)||f.number&&(!/^\d+$/.test(v)||Number(v)<f.min||Number(v)>f.max)||!f.number&&!f.options&&v.length<(f.min||1))return {ok:false,error:"Complete every field using the stated requirements."};
      if(f.answer&&v!==f.answer)return {ok:false,error:"Knowledge check not passed. Review the lesson and try again."};
      clean[f.id]=v;
    }
    if(id==="poc_scope"&&clean.meeting!=="Scope and owner agreed")return {ok:false,error:"Record agreement on scope and owner before submitting."};
    if(id==="review"&&(Number(clean.answers)<34||clean.decision!=="Proceed to service packaging"))return {ok:false,error:"The example PoC needs at least 34 of 40 grounded answers and a proceed recommendation. Revise and retest."};
    return {ok:true,state:{...s,[id]:{status:c.review?"review":"passed",checked:false,data:clean,note:""}},message:c.review?"Submitted for simulated internal review.":"Action passed. You can now check off the milestone."};
  }
  function decide(s,id,approve,note){
    if(!configs[id]?.review||s[id]?.status!=="review"||blocked(s,id).length)return {ok:false,error:"No eligible review."};
    return {ok:true,state:{...s,[id]:{...s[id],status:approve?"passed":"revision",checked:false,note:approve?"Approved in demo review.":String(note||"Revise the evidence and resubmit.").slice(0,1000)}},message:approve?"Approved. The partner can now check off this milestone.":"Revision requested."};
  }
  function toggle(s,id,value){
    if(!configs[id]||s[id]?.status!=="passed"||blocked(s,id).length)return {ok:false,error:"Complete the required action and any review first."};
    const next={...s,[id]:{...s[id],checked:!!value}};
    if(!value){let changed=true;while(changed){changed=false;for(const k of Object.keys(configs)){if(next[k]?.checked&&blocked(next,k).length){next[k]={...next[k],checked:false};changed=true;}}}}
    return {ok:true,state:next};
  }
  function status(s,id){if(checked(s).includes(id))return "Complete";if(blocked(s,id).length)return "Blocked";const r=s[id];return r?.status==="passed"?"Ready to check off":r?.status==="review"?"Awaiting review":r?.status==="revision"?"Revision requested":"Action required";}
  function stats(s){const ids=Object.keys(configs);return {completed:checked(s).length,passed:ids.filter(id=>s[id]?.status==="passed").length,pending:ids.filter(id=>s[id]?.status==="review").length,blocked:ids.filter(id=>status(s,id)==="Blocked").length,revision:ids.filter(id=>s[id]?.status==="revision").length,total:ids.length};}
  return {configs,seed,normalize,checked,blocked,submit,decide,toggle,status,stats};
})();
if(typeof module!=="undefined")module.exports=HubWorkflow;

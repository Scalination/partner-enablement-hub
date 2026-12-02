"use strict";
// Fictional demonstration criteria, not official partner requirements.
const HubModel = (() => {
  const stages=["Orient","Build","Validate","Activate","Deliver","Measure"];
  const tasks=[
    {id:"orientation",stage:"Orient",title:"Establish practice focus",description:"Identify target industries, services and customer use cases.",evidence:"Sample practice charter with target segments and service offerings.",outcome:"Focused partner practice",owner:"Practice lead",effort:"30 min"},
    {id:"poc_scope",stage:"Orient",title:"Establish proof of concept",description:"Agree on a first AI use case, business objective, sponsor, scope, test data and measurable acceptance criteria with the enablement team.",evidence:"Illustrative PoC brief: enterprise knowledge assistant; synthetic documents only; target at least 85% grounded answers on 40 sample questions; review security, access and escalation before any deployment.",outcome:"Agreed proof-of-concept plan",owner:"Practice lead + technical enablement lead",effort:"60 min"},
    {id:"foundations",stage:"Build",title:"Complete AI foundations",description:"Review responsible deployment principles and core AI capabilities.",evidence:"Sample learning completion record and knowledge assessment.",outcome:"Shared delivery baseline",owner:"Learning lead",effort:"2 hours"},
    {id:"lab",stage:"Build",title:"Build the proof of concept",description:"Implement the agreed enterprise knowledge assistant PoC in a sandbox with synthetic data.",evidence:"Sample prototype, lab output, evaluation results and documented limitations.",outcome:"Repeatable solution capability",owner:"Technical lead",effort:"4 hours"},
    {id:"review",stage:"Validate",title:"Validate PoC and delivery approach",description:"Evaluate the PoC against agreed success criteria and review deployment readiness, safety and governance controls.",evidence:"Sample evaluation report against the 85% target, risk register, access review and go/no-go recommendation.",outcome:"Delivery readiness",owner:"Delivery lead",effort:"2 hours"},
    {id:"gtm",stage:"Activate",title:"Prepare go-to-market playbook",description:"Package the validated PoC into a repeatable service offer and define the customer value proposition and first-engagement plan.",evidence:"Sample service offer, discovery guide and mutual action plan.",outcome:"Commercial activation",owner:"Commercial lead",effort:"90 min"}
  ];
  const initial=["orientation","foundations"];
  function normalize(value){return [...new Set((Array.isArray(value)?value:initial).filter(id=>tasks.some(t=>t.id===id)))];}
  function progress(value){
    const done=new Set(normalize(value));
    const count=done.size;
    const next=tasks.find(t=>!done.has(t.id))||null;
    return {count,total:tasks.length,score:Math.round(100*count/tasks.length),next,stages:stages.map(stage=>{
      const items=tasks.filter(t=>t.stage===stage);const completed=items.filter(t=>done.has(t.id)).length;
      return {stage,total:items.length,completed,status:!items.length?"Planned":completed===items.length?"Complete":completed?"In progress":"Not started"};
    })};
  }
  function toggle(value,id,checked){const done=new Set(normalize(value));if(tasks.some(t=>t.id===id)){if(checked)done.add(id);else done.delete(id)}return normalize([...done]);}
  return {stages,tasks,initial,normalize,progress,toggle};
})();
if(typeof module!=="undefined")module.exports=HubModel;

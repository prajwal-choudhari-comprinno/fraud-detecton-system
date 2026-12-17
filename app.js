const alerts=[
  {id:"FD-2026-1842",customer:"Rahul Sharma",account:"•• 4821",scenario:"Potential account takeover",risk:"Critical",score:92,amount:"₹8.60L",time:"2 min ago",icon:"security"},
  {id:"FD-2026-1839",customer:"Meera Nair",account:"•• 7314",scenario:"Common beneficiary",risk:"Critical",score:89,amount:"₹12.40L",time:"8 min ago",icon:"account_tree"},
  {id:"FD-2026-1836",customer:"Vikram Patel",account:"•• 1058",scenario:"Rapid transactions",risk:"Critical",score:87,amount:"₹4.25L",time:"14 min ago",icon:"bolt"},
  {id:"FD-2026-1831",customer:"Arjun Reddy",account:"•• 6290",scenario:"Unusual geography",risk:"High",score:78,amount:"₹2.15L",time:"21 min ago",icon:"location_on"},
  {id:"FD-2026-1828",customer:"Sara Khan",account:"•• 9043",scenario:"Unusual amount pattern",risk:"High",score:74,amount:"₹6.80L",time:"27 min ago",icon:"payments"},
];
alerts.push(
  {id:"FD-2026-1825",customer:"Kavita Iyer",account:"•• 3827",scenario:"Potential account takeover",risk:"Critical",score:86,amount:"₹5.40L",time:"34 min ago",icon:"security"},
  {id:"FD-2026-1822",customer:"Dev Malhotra",account:"•• 1169",scenario:"Rapid transactions",risk:"Critical",score:84,amount:"₹3.75L",time:"41 min ago",icon:"bolt"},
  {id:"FD-2026-1818",customer:"Nisha Rao",account:"•• 7740",scenario:"Unusual geography",risk:"Critical",score:82,amount:"₹9.10L",time:"49 min ago",icon:"location_on"},
  {id:"FD-2026-1814",customer:"Aarav Joshi",account:"•• 2291",scenario:"Common beneficiary",risk:"Critical",score:81,amount:"₹7.20L",time:"56 min ago",icon:"account_tree"},
  {id:"FD-2026-1810",customer:"Ritu Menon",account:"•• 6582",scenario:"Potential account takeover",risk:"Critical",score:80,amount:"₹4.90L",time:"1 hr ago",icon:"security"},
  {id:"FD-2026-1807",customer:"Kabir Sethi",account:"•• 4530",scenario:"Rapid transactions",risk:"High",score:72,amount:"₹2.30L",time:"1 hr ago",icon:"bolt"},
  {id:"FD-2026-1804",customer:"Tara Bose",account:"•• 3371",scenario:"Unusual amount pattern",risk:"High",score:70,amount:"₹3.65L",time:"1 hr ago",icon:"payments"},
  {id:"FD-2026-1801",customer:"Neil D'Souza",account:"•• 5422",scenario:"Unusual geography",risk:"High",score:68,amount:"₹1.80L",time:"1 hr ago",icon:"location_on"},
  {id:"FD-2026-1797",customer:"Pooja Shah",account:"•• 9802",scenario:"Common beneficiary",risk:"High",score:66,amount:"₹5.25L",time:"2 hr ago",icon:"account_tree"},
  {id:"FD-2026-1792",customer:"Ishaan Gupta",account:"•• 1044",scenario:"Rapid transactions",risk:"High",score:64,amount:"₹2.05L",time:"2 hr ago",icon:"bolt"},
  {id:"FD-2026-1789",customer:"Sana Qureshi",account:"•• 6158",scenario:"Unusual amount pattern",risk:"High",score:62,amount:"₹1.95L",time:"2 hr ago",icon:"payments"},
  {id:"FD-2026-1784",customer:"Manav Kulkarni",account:"•• 8073",scenario:"Unusual geography",risk:"High",score:60,amount:"₹3.15L",time:"2 hr ago",icon:"location_on"},
  {id:"FD-2026-1779",customer:"Diya Fernandes",account:"•• 2934",scenario:"Common beneficiary",risk:"High",score:58,amount:"₹1.25L",time:"3 hr ago",icon:"account_tree"},
  {id:"FD-2026-1775",customer:"Rohan Bhat",account:"•• 7301",scenario:"Unusual amount pattern",risk:"Medium",score:49,amount:"₹86K",time:"3 hr ago",icon:"payments"},
  {id:"FD-2026-1771",customer:"Aditi Sen",account:"•• 3096",scenario:"Unusual geography",risk:"Medium",score:46,amount:"₹64K",time:"3 hr ago",icon:"location_on"},
  {id:"FD-2026-1768",customer:"Sameer Lal",account:"•• 4650",scenario:"Rapid transactions",risk:"Medium",score:43,amount:"₹42K",time:"4 hr ago",icon:"bolt"},
  {id:"FD-2026-1764",customer:"Mira Thomas",account:"•• 8722",scenario:"Unusual amount pattern",risk:"Medium",score:41,amount:"₹58K",time:"4 hr ago",icon:"payments"},
  {id:"FD-2026-1760",customer:"Adil Khan",account:"•• 5591",scenario:"Unusual geography",risk:"Low",score:28,amount:"₹18K",time:"5 hr ago",icon:"location_on"},
  {id:"FD-2026-1756",customer:"Leela Das",account:"•• 1027",scenario:"Unusual amount pattern",risk:"Low",score:21,amount:"₹12K",time:"5 hr ago",icon:"payments"},
);
const approvals=[
  {id:"FD-2026-1842",customer:"Rahul Sharma",action:"Restrict transactions",reason:"Potential account takeover",age:"Requested 12 min ago"},
  {id:"FD-2026-1839",customer:"Meera Nair",action:"Block account",reason:"Common beneficiary pattern",age:"Requested 31 min ago"},
  {id:"FD-2026-1831",customer:"Arjun Reddy",action:"Restrict transactions",reason:"Unusual geography",age:"Requested 48 min ago"},
];
let currentApproval=null;
let nextCaseNumber=1843;
let queueFilter="All";
let feedPaused=false;
const checklistState={};
const noteState={};
const caseActivity={};
let customRules=[];
let currentCaseId=alerts[0].id;
let transactionTotal=18432;
const feedTransactions=[
  {time:"10:42:18",customer:"R. Sharma · 4821",channel:"UPI",amount:"₹3.20L",result:"Critical alert",risk:"Critical"},
  {time:"10:41:52",customer:"M. Nair · 7314",channel:"IMPS",amount:"₹84.5K",result:"Baseline matched",risk:"Cleared"},
  {time:"10:41:37",customer:"V. Patel · 1058",channel:"NEFT",amount:"₹1.45L",result:"Velocity rule",risk:"High"},
  {time:"10:40:09",customer:"S. Khan · 9043",channel:"Card",amount:"₹12.8K",result:"Baseline matched",risk:"Cleared"},
];
const graphEntityDetails={
  account:{icon:"credit_card",title:"Account",description:"Primary account associated with this alert. Account number is masked."},
  device:{icon:"devices",title:"Unfamiliar device",description:"Device not observed in the customer's recent synthetic transaction history."},
  linkedAccount:{icon:"account_balance",title:"Related account",description:"Synthetic account linked through shared beneficiary activity."},
  beneficiary:{icon:"business",title:"Shared beneficiary",description:"Beneficiary received transfers from multiple accounts during the review window."},
  transaction:{icon:"payments",title:"Flagged transfers",description:"Three synthetic transfers were grouped for velocity and amount review."},
};
function showView(name){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  const map={dashboard:"dashboardView",queue:"queueView",case:"caseView",approvals:"approvalsView",cases:"casesView",rules:"rulesView"};
  document.getElementById(map[name]).classList.add("active");
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.view===name));
  window.scrollTo(0,0);
}
function renderAlerts(){
  document.getElementById("criticalAlerts").innerHTML=alerts.slice(0,3).map(a=>`
    <div class="alert-row" data-alert="${a.id}">
      <div class="alert-icon"><span class="material-symbols-rounded" aria-hidden="true">${a.icon}</span></div><div><strong>${a.customer} · ${a.account}</strong><span>${a.scenario} · ${a.time}</span></div>
      <div class="amount"><strong>${a.amount}</strong><span>Transaction amount</span></div>
      <span class="severity-badge ${a.risk.toLowerCase()}">${a.risk}</span><span class="material-symbols-rounded alert-chevron" aria-hidden="true">chevron_right</span>
    </div>`).join("");
  document.querySelectorAll(".alert-row").forEach(r=>r.addEventListener("click",()=>openCase(r.dataset.alert)));
}
function renderQueue(filter="All",query=""){
  queueFilter=filter;
  let rows=alerts.filter(a=>filter==="All"||a.risk===filter).filter(a=>`${a.customer} ${a.scenario} ${a.id}`.toLowerCase().includes(query.toLowerCase()));
  if(document.getElementById("sortQueue").value==="time") rows=rows.slice().sort((a,b)=>ageInMinutes(a.time)-ageInMinutes(b.time));
  else rows=rows.slice().sort((a,b)=>b.score-a.score);
  document.getElementById("queueTable").innerHTML=rows.map(a=>`
    <tr data-alert="${a.id}"><td><strong>${a.id}</strong></td><td><strong>${a.customer}</strong><br><span>${a.account}</span></td><td>${a.scenario}</td>
    <td class="table-risk"><strong>${a.score}/100</strong><span>${a.risk}</span></td><td><strong>${a.amount}</strong></td><td><span class="severity-badge ${statusClass(a)}">${a.status||"In review"}</span></td><td><span class="material-symbols-rounded" aria-hidden="true">chevron_right</span></td></tr>`).join("")||`<tr><td colspan="7"><div class="table-empty">No alerts match those filters.</div></td></tr>`;
  document.querySelectorAll("#queueTable tr").forEach(r=>r.addEventListener("click",()=>openCase(r.dataset.alert)));
}
function ageInMinutes(value){
  if(value==="just now")return 0;
  const amount=Number(value.match(/\d+/)?.[0]||0);
  return value.includes("hr")?amount*60:amount;
}
function statusClass(alert){
  if(alert.status==="False positive")return "resolved";
  if(alert.status==="Approval recorded"||alert.status==="Approval rejected")return "reviewed";
  return alert.risk.toLowerCase();
}
function openCase(id){
  const alert=alerts.find(a=>a.id===id)||alerts[0];
  currentCaseId=alert.id;
  document.getElementById("caseTitle").textContent=alert.scenario;
  document.getElementById("riskScore").textContent=alert.score;
  document.querySelector(".case-heading .eyebrow").textContent=`CASE ${alert.id}`;
  document.getElementById("caseSummary").textContent=`${alert.scenario} detected for ${alert.customer}. Review the risk indicators, transaction context and linked entities before taking any action.`;
  const riskPanel=document.querySelector(".risk-score-panel");
  const riskBadge=riskPanel.querySelector(".severity-badge");
  riskPanel.dataset.risk=alert.risk;
  riskBadge.className=`severity-badge ${alert.risk.toLowerCase()}`;
  riskBadge.textContent=alert.risk;
  const dispositionButton=document.getElementById("closeFalsePositive");
  dispositionButton.disabled=alert.status==="False positive";
  dispositionButton.textContent=alert.status==="False positive"?"False positive recorded":"Mark false positive";
  const approvalButton=document.getElementById("requestApproval");
  approvalButton.disabled=alert.status==="False positive"||alert.status==="Approval recorded"||alert.status==="Approval rejected"||Boolean(alert.approvalRequested);
  approvalButton.textContent=alert.status==="False positive"?"Case closed":alert.status==="Approval recorded"||alert.status==="Approval rejected"?"Decision recorded":alert.approvalRequested?"Approval requested":"Request approval";
  renderWorkflow(alert);
  renderCaseWorkspace();
  selectGraphEntity("customer");
  showView("case");
}
function renderWorkflow(alert){
  const resolved=["False positive","Approval recorded","Approval rejected"].includes(alert.status);
  const stage=resolved?3:alert.approvalRequested?2:1;
  const steps=[
    ["notifications_active","Alert raised"],
    ["manage_search","Investigation"],
    [alert.approvalRequested?"hourglass_top":"gavel",alert.approvalRequested?"Approval":"Decision"],
    [resolved?"task_alt":"flag","Resolution"],
  ];
  document.getElementById("workflowStepper").innerHTML=steps.map(([icon,label],index)=>`
    <li class="${index<stage?"complete":index===stage?"current":""}" ${index===stage?'aria-current="step"':""}>
      <span class="step-icon material-symbols-rounded" aria-hidden="true">${icon}</span><span class="step-label">${label}</span>
    </li>`).join("");
}
function selectGraphEntity(entity){
  const alert=alerts.find(item=>item.id===currentCaseId)||alerts[0];
  const customerNode=document.querySelector('[data-entity="customer"]');
  customerNode.setAttribute("aria-label",`Customer ${alert.customer}`);
  customerNode.querySelector(".node-label").textContent=alert.customer;
  const detail=entity==="customer"
    ?{icon:"person",title:`Customer · ${alert.customer}`,description:`Account ${alert.account} · 5 connected entities in this synthetic case.`}
    :{...graphEntityDetails[entity]};
  if(entity==="account")detail.title=`Account · ${alert.account}`;
  if(entity==="transaction")detail.description=`${alert.amount} total across three synthetic transfers in this review window.`;
  document.querySelectorAll(".graph-node").forEach(node=>{
    const selected=node.dataset.entity===entity;
    node.classList.toggle("selected",selected);
    node.setAttribute("aria-pressed",String(selected));
  });
  document.getElementById("entityIcon").textContent=detail.icon;
  document.getElementById("entityName").textContent=detail.title;
  document.getElementById("entityDescription").textContent=detail.description;
}
function logCaseActivity(id,message){
  caseActivity[id]??=[];
  caseActivity[id].unshift({message,time:new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})});
}
function renderCases(){
  document.getElementById("casesTable").innerHTML=alerts.slice(0,4).map((a,i)=>`<tr data-alert="${a.id}"><td><strong>${a.id}</strong></td><td>${a.customer}</td><td>${a.scenario}</td><td>${["Anita Kapoor","Rohan Mehta","Priya Singh"][i%3]}</td><td><span class="severity-badge ${a.status?statusClass(a):i===3?"medium":"high"}">${a.status|| (i===3?"Awaiting review":"In investigation")}</span></td><td>${a.time}</td></tr>`).join("");
  document.querySelectorAll("#casesTable tr").forEach(r=>r.addEventListener("click",()=>openCase(r.dataset.alert)));
}
function renderApprovals(){
  document.getElementById("approvalList").innerHTML=approvals.map((a,i)=>`
    <div class="approval-row"><div class="alert-icon"><span class="material-symbols-rounded" aria-hidden="true">task_alt</span></div><div><strong>${a.action}</strong><span>${a.customer} · ${a.id}</span></div><div><strong>${a.reason}</strong><span>${a.age}</span></div>
    <div class="approval-actions"><button class="secondary reject" data-reject="${i}">Reject</button><button class="primary approve" data-approve="${i}">Review decision</button></div></div>`).join("")||`<div class="empty-state"><span class="material-symbols-rounded" aria-hidden="true">check_circle</span><strong>All caught up</strong><p>There are no pending action approvals.</p></div>`;
  document.querySelectorAll("[data-approve],[data-reject]").forEach(b=>b.addEventListener("click",()=>openApproval(Number(b.dataset.approve??b.dataset.reject),b.dataset.reject!==undefined)));
}
function updateCounts(){
  document.getElementById("navApprovalCount").textContent=approvals.length;
  document.getElementById("navQueueCount").textContent=alerts.length;
  document.getElementById("activeAlertMetric").textContent=alerts.filter(alert=>alert.status!=="False positive").length;
  document.querySelectorAll(".tabs button").forEach(button=>{
    const count=button.dataset.filter==="All"?alerts.length:alerts.filter(alert=>alert.risk===button.dataset.filter).length;
    button.querySelector("b").textContent=count;
  });
  updateRiskDistribution(document.getElementById("riskRange").value==="week");
}
function updateRiskDistribution(weekly=false){
  const active=alerts.filter(alert=>alert.status!=="False positive");
  const values=weekly?[44,54,30,18]:["Critical","High","Medium","Low"].map(risk=>active.filter(alert=>alert.risk===risk).length);
  const total=values.reduce((sum,value)=>sum+value,0);
  const segments=[];
  let end=0;
  const colors=["var(--critical)","#d49427","var(--medium)","var(--safe)"];
  values.forEach((value,index)=>{
    const next=end+(total?value/total*100:0);
    segments.push(`${colors[index]} ${end}% ${next}%`);
    end=next;
    document.querySelectorAll(".legend strong")[index].textContent=value;
  });
  document.querySelector(".donut strong").textContent=total;
  document.querySelector(".donut").style.background=`conic-gradient(${segments.join(",")})`;
}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(showToast.timeout);showToast.timeout=setTimeout(()=>t.classList.remove("show"),2600)}
function openModal(id){const el=document.getElementById(id);el.classList.add("open");el.setAttribute("aria-hidden","false");setTimeout(()=>el.querySelector("input,button")?.focus(),50)}
function closeModal(id){const el=document.getElementById(id);el.classList.remove("open");el.setAttribute("aria-hidden","true")}
function openApproval(index,reject=false){
  currentApproval={index,reject};
  const approval=approvals[index];
  document.getElementById("approvalTitle").textContent=reject?"Reject recommended action?":"Approve recommended action?";
  document.getElementById("approvalDetails").innerHTML=`<strong>${approval.action}</strong><br>${approval.customer} · ${approval.id}<br><span>${approval.reason}</span>`;
  document.getElementById("confirmApproval").textContent=reject?"Record rejection":"Record approval";
  openModal("approvalModal");
}
function exportCsv(){
  const rows=[["Alert ID","Customer","Scenario","Risk","Risk score","Amount","Last updated"],...alerts.map(a=>[a.id,a.customer,a.scenario,a.risk,a.score,a.amount,a.time])];
  const csv=rows.map(row=>row.map(value=>`"${String(value).replaceAll('"','""')}"`).join(",")).join("\r\n");
  const link=document.createElement("a");link.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));link.download="securebank-fraud-alerts.csv";link.click();URL.revokeObjectURL(link.href);showToast("Report exported as CSV");
}
function renderSearch(query=""){
  const term=query.trim().toLowerCase();
  const matches=alerts.filter(a=>!term||`${a.customer} ${a.scenario} ${a.id}`.toLowerCase().includes(term)).slice(0,6);
  document.getElementById("searchResults").innerHTML=matches.length?matches.map(a=>`<button class="search-result" data-alert="${a.id}"><span class="result-mark material-symbols-rounded" aria-hidden="true">search</span><span><strong>${a.customer} · ${a.scenario}</strong><small>${a.id} · ${a.risk} risk · ${a.amount}</small></span><kbd><span class="material-symbols-rounded" aria-hidden="true">keyboard_return</span></kbd></button>`).join(""):`<div class="no-results">No matching alerts. Try a customer name or case ID.</div>`;
  document.querySelectorAll(".search-result").forEach(row=>row.addEventListener("click",()=>{closeModal("searchModal");openCase(row.dataset.alert)}));
}
function renderCaseWorkspace(){
  const alert=alerts.find(item=>item.id===currentCaseId)||alerts[0];
  if(!caseActivity[currentCaseId])caseActivity[currentCaseId]=[{message:"Alert received from synthetic monitoring",time:alert.time}];
  const state=checklistState[currentCaseId]||{};
  document.querySelectorAll("[data-check]").forEach(box=>{box.checked=Boolean(state[box.dataset.check])});
  const done=Object.values(state).filter(Boolean).length;
  document.getElementById("checklistProgress").textContent=`${done} of 3 complete`;
  const notes=noteState[currentCaseId]||[];
  const noteList=document.getElementById("caseNotes");
  noteList.replaceChildren();
  notes.slice().reverse().forEach(note=>{
    const item=document.createElement("article");
    item.className="case-note";
    const meta=document.createElement("span");meta.textContent=`Anita Kapoor · ${note.time}`;
    const text=document.createElement("p");text.textContent=note.text;
    item.append(meta,text);noteList.append(item);
  });
  const timeline=document.getElementById("caseTimeline");
  timeline.replaceChildren();
  caseActivity[currentCaseId].forEach(event=>{
    const item=document.createElement("div");item.className="timeline-event";
    const marker=document.createElement("i");marker.setAttribute("aria-hidden","true");
    const detail=document.createElement("div");
    const message=document.createElement("strong");message.textContent=event.message;
    const time=document.createElement("small");time.textContent=event.time;
    detail.append(message,time);item.append(marker,detail);timeline.append(item);
  });
}
function exportCaseReport(){
  const alert=alerts.find(item=>item.id===currentCaseId)||alerts[0];
  const notes=noteState[currentCaseId]||[];
  const checklist=checklistState[currentCaseId]||{};
  const state=alert.status|| (alert.approvalRequested?"Awaiting approval":"In investigation");
  const report=[
    "SecureBank Fraud Operations · Synthetic data report",
    `Case: ${alert.id}`,
    `Customer: ${alert.customer} · Account: ${alert.account}`,
    `Scenario: ${alert.scenario}`,
    `Risk: ${alert.risk} (${alert.score}/100)`,
    `Amount: ${alert.amount}`,
    `Status: ${state}`,
    `Generated: ${new Date().toLocaleString("en-IN")}`,
    "",
    "Investigation checklist:",
    `- Customer history reviewed: ${checklist.history?"Yes":"No"}`,
    `- Beneficiary and linked accounts verified: ${checklist.beneficiary?"Yes":"No"}`,
    `- Decision context recorded: ${checklist.context?"Yes":"No"}`,
    "",
    "Investigator notes:",
    ...(notes.length?notes.map(note=>`- ${note.time}: ${note.text}`):["- No notes recorded."]),
    "",
    "This report contains synthetic data. No bank action was executed.",
  ].join("\n");
  const url=URL.createObjectURL(new Blob([report],{type:"text/plain;charset=utf-8"}));
  const link=document.createElement("a");link.href=url;link.download=`${alert.id}-report.txt`;link.click();
  setTimeout(()=>URL.revokeObjectURL(url),0);
  showToast("Case report downloaded");
}
function loadCustomRules(){
  const saved=sessionStorage.getItem("fraud-custom-rules");
  if(!saved)return [];
  try{
    const rules=JSON.parse(saved);
    if(!Array.isArray(rules))throw new TypeError("Saved rules must be a list.");
    return rules.filter(rule=>rule&&typeof rule.id==="string"&&typeof rule.name==="string"&&typeof rule.description==="string"&&typeof rule.settingLabel==="string"&&typeof rule.settingValue==="string"&&Number.isFinite(Number(rule.contribution)));
  }catch(error){
    console.error("Could not load saved rules.",error);
    showToast("Saved rules could not be loaded.");
    return [];
  }
}
function bindRuleCard(card,key){
  const input=card.querySelector('input[type="checkbox"]');
  const saved=sessionStorage.getItem(key);
  if(saved!==null)input.checked=saved==="true";
  const state=card.querySelector(".rule-state");
  const description=card.querySelector(".rule-control small");
  const update=()=>{
    state.textContent=input.checked?"Enabled":"Paused";
    state.dataset.enabled=String(input.checked);
    description.textContent=`${input.checked?"Enabled":"Paused"} for this browser session`;
  };
  update();
  input.addEventListener("change",()=>{
    sessionStorage.setItem(key,String(input.checked));
    update();
    showToast(`${card.querySelector("h2").textContent} ${input.checked?"enabled":"paused"} for this browser session`);
  });
}
function appendCustomRule(rule){
  const card=document.createElement("article");
  card.className="panel rule-card";
  card.dataset.customRule=rule.id;
  const title=document.createElement("h2");title.textContent=rule.name;
  const description=document.createElement("p");description.textContent=rule.description;
  const setting=document.createElement("div");setting.className="rule-setting";
  const settingName=document.createElement("span");settingName.textContent=rule.settingLabel;
  const settingValue=document.createElement("strong");settingValue.textContent=rule.settingValue;
  setting.append(settingName,settingValue);
  const contribution=document.createElement("div");contribution.className="rule-setting rule-contribution-setting";
  const contributionName=document.createElement("span");contributionName.textContent="Risk contribution";
  const contributionValue=document.createElement("strong");contributionValue.textContent=`${rule.contribution} points`;
  contribution.append(contributionName,contributionValue);
  const control=document.createElement("div");control.className="rule-control";
  const stateGroup=document.createElement("div");
  const state=document.createElement("strong");state.className="rule-state";
  const helper=document.createElement("small");
  stateGroup.append(state,helper);
  const label=document.createElement("label");label.className="toggle";
  const checkbox=document.createElement("input");checkbox.type="checkbox";checkbox.checked=true;checkbox.setAttribute("aria-label",`Enable ${rule.name} rule`);
  const track=document.createElement("i");
  label.append(checkbox,track);control.append(stateGroup,label);
  card.append(title,description,setting,contribution,control);
  document.querySelector(".rule-grid").append(card);
  bindRuleCard(card,`fraud-custom-rule-${rule.id}`);
}
function renderFeed(){
  document.getElementById("feedRows").innerHTML=feedTransactions.slice(0,6).map(item=>`<tr><td>${item.time}</td><td><strong>${item.customer}</strong></td><td>${item.channel}</td><td><strong>${item.amount}</strong></td><td><span class="feed-result ${item.risk.toLowerCase().replace(" ","-")}">${item.result}</span></td></tr>`).join("");
}
function simulateTransaction(){
  if(feedPaused)return;
  const names=["A. Desai · 4102","K. Iyer · 3827","N. Rao · 7740","D. Malhotra · 1169","M. Kulkarni · 8073"];
  const channels=["UPI","IMPS","NEFT","Card","Netbanking"];
  const flagged=Math.random()<.23;
  const time=new Date().toLocaleTimeString("en-IN",{hour12:false});
  const amount=`₹${(Math.random()*1.8+.2).toFixed(2)}L`;
  feedTransactions.unshift({time,customer:names[Math.floor(Math.random()*names.length)],channel:channels[Math.floor(Math.random()*channels.length)],amount,result:flagged?"Velocity check · review":"Baseline matched",risk:flagged?"High":"Cleared"});
  feedTransactions.splice(6);
  transactionTotal++;
  document.getElementById("transactionMetric").textContent=transactionTotal.toLocaleString("en-IN");
  document.getElementById("feedUpdated").textContent=`Last event ${time}`;
  renderFeed();
}
document.querySelectorAll(".nav-item").forEach(n=>n.addEventListener("click",()=>showView(n.dataset.view)));
document.querySelectorAll("[data-view-link]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.viewLink)));
document.querySelectorAll(".tabs button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tabs button").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderQueue(b.dataset.filter,document.getElementById("queueSearch").value)}));
document.getElementById("queueSearch").addEventListener("input",e=>renderQueue(document.querySelector(".tabs button.active").dataset.filter,e.target.value));
document.getElementById("sortQueue").addEventListener("change",()=>renderQueue(queueFilter,document.getElementById("queueSearch").value));
document.getElementById("exportQueue").addEventListener("click",exportCsv);
["newCaseBtn","newCaseBtn2"].forEach(id=>document.getElementById(id).addEventListener("click",()=>openModal("caseModal")));
document.getElementById("requestApproval").addEventListener("click",()=>{
  const id=document.querySelector(".case-heading .eyebrow").textContent.replace("CASE ","");
  const alert=alerts.find(a=>a.id===id)||alerts[0];
  if(alert.approvalRequested||alert.status==="False positive")return;
  alert.approvalRequested=true;
  approvals.unshift({id:alert.id,customer:alert.customer,action:"Restrict transactions",reason:alert.scenario,age:"Requested just now"});
  logCaseActivity(alert.id,"Action request sent for human approval");
  renderApprovals();updateCounts();openCase(alert.id);showToast("Sent to the approval queue for human review");
});
document.getElementById("closeFalsePositive").addEventListener("click",()=>{
  const alert=alerts.find(item=>item.id===currentCaseId);
  if(!alert)return;
  alert.status="False positive";
 logCaseActivity(alert.id,"Case closed with false-positive disposition");
  renderQueue(queueFilter,document.getElementById("queueSearch").value);renderCases();updateCounts();
  const button=document.getElementById("closeFalsePositive");button.textContent="False positive recorded";button.disabled=true;
  const approvalButton=document.getElementById("requestApproval");approvalButton.textContent="Case closed";approvalButton.disabled=true;
 renderWorkflow(alert);renderCaseWorkspace();
  showToast(`False-positive disposition recorded for ${alert.id}`);
});
document.getElementById("exportCaseReport").addEventListener("click",exportCaseReport);
document.getElementById("exportDashboard").addEventListener("click",exportCsv);
document.getElementById("newRuleBtn").addEventListener("click",()=>openModal("ruleModal"));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-backdrop").forEach(backdrop=>backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal(backdrop.id)}));
document.getElementById("caseForm").addEventListener("submit",e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget);
  const customer=String(data.get("customer")).trim();
  const risk=String(data.get("risk"));
  const alert={id:`FD-2026-${nextCaseNumber++}`,customer,account:"•• 0000",scenario:String(data.get("scenario")),risk,score:risk==="Critical"?88:risk==="High"?76:54,amount:String(data.get("amount")).trim(),time:"just now",icon:"add"};
  logCaseActivity(alert.id,"Case created by Anita Kapoor");
  alerts.unshift(alert);renderAlerts();renderQueue(queueFilter,document.getElementById("queueSearch").value);renderCases();updateCounts();
  e.currentTarget.reset();closeModal("caseModal");openCase(alert.id);showToast("Case created and added to the alert queue");
});
document.getElementById("ruleForm").addEventListener("submit",e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const data=new FormData(form);
  const rule={
    id:`${Date.now()}-${customRules.length+1}`,
    name:String(data.get("name")).trim(),
    description:String(data.get("description")).trim(),
    settingLabel:String(data.get("settingLabel")).trim(),
    settingValue:String(data.get("settingValue")).trim(),
    contribution:Number(data.get("contribution")),
  };
  if(!rule.name||!rule.description||!rule.settingLabel||!rule.settingValue||!Number.isInteger(rule.contribution)||rule.contribution<1||rule.contribution>100){
    showToast("Complete each field with a valid value");
    return;
  }
  customRules.push(rule);
  sessionStorage.setItem("fraud-custom-rules",JSON.stringify(customRules));
  appendCustomRule(rule);
  form.reset();
  closeModal("ruleModal");
  showToast(`${rule.name} added for this browser session`);
});
document.getElementById("confirmApproval").addEventListener("click",()=>{
  if(!currentApproval)return;
  const {index,reject}=currentApproval;const request=approvals[index];
  approvals.splice(index,1);
  const alert=alerts.find(item=>item.id===request.id);
  if(alert){alert.status=reject?"Approval rejected":"Approval recorded";alert.approvalRequested=false;logCaseActivity(alert.id,reject?"Supervisor rejected the action request":"Supervisor recorded approval · no bank action executed");renderQueue(queueFilter,document.getElementById("queueSearch").value);renderCases()}
  renderApprovals();updateCounts();closeModal("approvalModal");
  showToast(reject?`Rejection recorded for ${request.id}`:`Approval recorded for ${request.id} · No action executed`);
  currentApproval=null;
});
document.getElementById("cancelApproval").addEventListener("click",()=>closeModal("approvalModal"));
document.querySelectorAll("[data-check]").forEach(box=>box.addEventListener("change",()=>{
  checklistState[currentCaseId]??={};
  checklistState[currentCaseId][box.dataset.check]=box.checked;
  if(box.checked)logCaseActivity(currentCaseId,`Checklist completed: ${box.closest("label").querySelector("b").textContent}`);
  renderCaseWorkspace();
}));
document.getElementById("addCaseNote").addEventListener("click",()=>{
  const input=document.getElementById("caseNote");const text=input.value.trim();
  if(!text){showToast("Add a note before saving");input.focus();return}
  noteState[currentCaseId]??=[];
  noteState[currentCaseId].push({text,time:new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})});
  logCaseActivity(currentCaseId,"Investigator note added");
  input.value="";renderCaseWorkspace();showToast("Note added to the case audit trail");
});
document.querySelectorAll(".graph-node").forEach(node=>{
  node.addEventListener("click",()=>selectGraphEntity(node.dataset.entity));
  node.addEventListener("keydown",event=>{
    if(event.key==="Enter"||event.key===" "){event.preventDefault();selectGraphEntity(node.dataset.entity)}
  });
});
document.getElementById("feedToggle").addEventListener("click",()=>{
  feedPaused=!feedPaused;
  document.getElementById("feedState").textContent=feedPaused?"Simulation paused":"Simulation running";
  document.querySelector("#feedToggle span").textContent=feedPaused?"Resume feed":"Pause feed";
  document.getElementById("feedToggle").classList.toggle("paused",feedPaused);
  document.querySelector(".feed-live-dot").classList.toggle("paused",feedPaused);
});
document.querySelectorAll(".rule-grid .rule-card").forEach((card,index)=>bindRuleCard(card,`fraud-rule-${index}`));
customRules=loadCustomRules();
customRules.forEach(appendCustomRule);
document.getElementById("notificationTrigger").addEventListener("click",()=>document.getElementById("notificationPopover").classList.toggle("open"));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>{document.getElementById("notificationPopover").classList.remove("open");showView(b.dataset.go)}));
document.getElementById("searchTrigger").addEventListener("click",()=>{renderSearch("");openModal("searchModal")});
document.getElementById("globalSearch").addEventListener("input",e=>renderSearch(e.target.value));
document.addEventListener("keydown",e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();renderSearch("");openModal("searchModal")}
  if(e.key==="Escape"){document.querySelectorAll(".modal-backdrop.open").forEach(m=>closeModal(m.id));document.getElementById("notificationPopover").classList.remove("open")}
});
document.addEventListener("click",e=>{if(!e.target.closest(".top-actions"))document.getElementById("notificationPopover").classList.remove("open")});
document.getElementById("riskRange").addEventListener("change",e=>{
  updateRiskDistribution(e.target.value==="week");
});
const activityRange=document.getElementById("activityRange");
activityRange.addEventListener("change",e=>{
  const weekly=e.target.value==="Last 7 days";
  const values=weekly?[42,48,38,55,46,68,61]:[64,52,73,45,79,61,88];
  document.querySelectorAll(".bar-group").forEach((group,i)=>{group.querySelector("i").style.height=`${values[i]}%`;group.querySelectorAll("i")[1].style.height=`${values[i]*.7}%`});
});
document.getElementById("comparisonWeekLink").addEventListener("click",()=>{
  activityRange.value="Last 7 days";
  activityRange.dispatchEvent(new Event("change",{bubbles:true}));
  document.getElementById("activityPanel").scrollIntoView({
    behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",
    block:"start",
  });
  activityRange.focus({preventScroll:true});
});
const transactions=[
  ["10:42:18","Shiva Business Ltd.","UPI","₹3.20L","Flagged"],
  ["10:38:06","Shiva Business Ltd.","IMPS","₹2.80L","Flagged"],
  ["10:31:52","Shiva Business Ltd.","NEFT","₹2.60L","Flagged"],
  ["09:54:11","Metro Power & Utilities","Netbanking","₹18.4K","Cleared"],
  ["09:42:37","Green Valley Supplies","UPI","₹42.6K","Cleared"],
  ["09:18:04","Shiva Business Ltd.","IMPS","₹1.95L","Flagged"],
  ["08:56:29","Citywide Logistics","NEFT","₹76.2K","Cleared"],
  ["08:34:12","Shiva Business Ltd.","UPI","₹1.40L","Flagged"],
  ["08:09:45","Brightstar Retail","Card","₹12.8K","Cleared"],
  ["07:52:18","Metro Power & Utilities","Netbanking","₹24.1K","Cleared"],
  ["07:31:56","Shiva Business Ltd.","IMPS","₹92.0K","Flagged"],
  ["07:12:33","Northline Services","UPI","₹8.4K","Cleared"],
  ["06:48:09","Shiva Business Ltd.","NEFT","₹64.5K","Flagged"],
  ["06:27:41","Green Valley Supplies","UPI","₹31.2K","Cleared"],
  ["06:04:17","Citywide Logistics","IMPS","₹56.8K","Cleared"],
  ["05:42:52","Shiva Business Ltd.","UPI","₹38.0K","Flagged"],
  ["05:19:36","Brightstar Retail","Card","₹6.2K","Cleared"],
  ["04:57:11","Northline Services","NEFT","₹18.7K","Cleared"],
];
let showAllTransactions=false;
const transactionTableBody=document.getElementById("caseTransactions");
const viewAllTransactionsButton=document.getElementById("viewAllTransactions");
function renderCaseTransactions(){
  const visibleTransactions=showAllTransactions?transactions:transactions.slice(0,4);
  transactionTableBody.replaceChildren(...visibleTransactions.map(([time,merchant,channel,amount,status])=>{
    const row=document.createElement("tr");
    const timeCell=document.createElement("td");timeCell.textContent=time;
    const merchantCell=document.createElement("td");const merchantName=document.createElement("strong");merchantName.textContent=merchant;merchantCell.append(merchantName);
    const channelCell=document.createElement("td");channelCell.textContent=channel;
    const amountCell=document.createElement("td");const amountValue=document.createElement("strong");amountValue.textContent=amount;amountCell.append(amountValue);
    const statusCell=document.createElement("td");const statusBadge=document.createElement("span");statusBadge.className=`severity-badge ${status==="Flagged"?"critical":"medium"}`;statusBadge.textContent=status;statusCell.append(statusBadge);
    row.append(timeCell,merchantCell,channelCell,amountCell,statusCell);
    return row;
  }));
  viewAllTransactionsButton.setAttribute("aria-expanded",String(showAllTransactions));
  viewAllTransactionsButton.querySelector(".transaction-view-label").textContent=showAllTransactions?"Show fewer":`View all ${transactions.length}`;
  viewAllTransactionsButton.querySelector(".material-symbols-rounded").textContent=showAllTransactions?"arrow_upward":"arrow_forward";
}
viewAllTransactionsButton.addEventListener("click",()=>{
  showAllTransactions=!showAllTransactions;
  renderCaseTransactions();
});
renderCaseTransactions();
const chart=document.getElementById("barChart");
const bars=[42,48,38,55,46,68,61];
chart.innerHTML=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i)=>`<div class="bar-group" style="position:relative"><i style="height:${bars[i]}%"></i><i style="height:${bars[i]*.7}%"></i><span>${d}</span></div>`).join("");
renderAlerts();renderQueue();renderCases();renderApprovals();updateCounts();
renderFeed();
setInterval(simulateTransaction,6000);

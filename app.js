const cleanZero=n=>n==null?n:(Object.is(Number(n),-0)||Math.abs(Number(n))<0.0000000001?0:Number(n));
const fmt=n=>n==null?"—":cleanZero(n).toFixed(1);
const pp=n=>n==null?"—":`${cleanZero(n)>=0?"+":""}${cleanZero(n).toFixed(1)} pp`;
function pacePairDisplay(recent,required){
  recent=cleanZero(recent); required=cleanZero(required);
  if(recent==null||required==null)return {recent:fmt(recent),required:fmt(required),digits:1};
  let digits=1;
  if(recent.toFixed(1)===required.toFixed(1) && Math.abs(recent-required)>0.0000001) digits=2;
  const f=n=>{const v=cleanZero(n);return Math.abs(v)<0.5*Math.pow(10,-digits)?(0).toFixed(digits):v.toFixed(digits)};
  return {recent:f(recent),required:f(required),digits};
}
const ns="http://www.w3.org/2000/svg";
const el=(tag,attrs={},text="")=>{const n=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,v);if(text)n.textContent=text;return n};
function card(label,value,sub=""){return `<div class="card"><div class="label">${label}</div><div class="value">${value}</div><div class="sub">${sub}</div></div>`}
function lineChart(svg,obs,{future=false,minY=0,maxY=100,compareObs=null,compareName=""}={}){
  svg.innerHTML=""; const W=1100,H=390,m={l:58,r:45,t:24,b:48}, iw=W-m.l-m.r,ih=H-m.t-m.b;
  const x=y=>m.l+(y-2015)/(2030-2015)*iw, yy=v=>m.t+(maxY-v)/(maxY-minY)*ih;
  for(let v=Math.ceil(minY/5)*5;v<=maxY;v+=5){svg.append(el("line",{x1:m.l,y1:yy(v),x2:W-m.r,y2:yy(v),class:"grid"}));svg.append(el("text",{x:m.l-10,y:yy(v)+4,"text-anchor":"end",class:"tick"},v+"%"))}
  for(let y=2015;y<=2024;y++){
    svg.append(el("text",{x:x(y),y:H-16,"text-anchor":"middle",class:"tick year-tick"},y));
  }
  if(future) svg.append(el("text",{x:x(2030),y:H-16,"text-anchor":"middle",class:"tick year-tick"},2030));
  const tooltip=el("g",{class:"chart-tooltip",visibility:"hidden"});
  const tipBg=el("rect",{rx:6,ry:6,width:118,height:48,class:"tooltip-bg"});
  const tipYear=el("text",{x:10,y:19,class:"tooltip-year"});
  const tipValue=el("text",{x:10,y:38,class:"tooltip-value"});
  tooltip.append(tipBg,tipYear,tipValue); svg.append(tooltip);
  const showTip=(d,cx,cy)=>{
    tipYear.textContent=String(d.year);
    tipValue.textContent=`${fmt(d.value_percent)}%`;
    let tx=cx+10, ty=cy-58;
    if(tx+118>W-m.r) tx=cx-128;
    if(ty<m.t) ty=cy+10;
    tooltip.setAttribute("transform",`translate(${tx},${ty})`);
    tooltip.setAttribute("visibility","visible");
    svg.append(tooltip);
  };
  const hideTip=()=>tooltip.setAttribute("visibility","hidden");
  const draw=(rows,color,width=4,dash="")=>{
    const pts=rows.filter(d=>d.value_percent!=null).map(d=>`${x(d.year)},${yy(d.value_percent)}`).join(" ");
    svg.append(el("polyline",{points:pts,fill:"none",stroke:color,"stroke-width":width,"stroke-linejoin":"round","stroke-linecap":"round","stroke-dasharray":dash}));
    rows.filter(d=>d.value_percent!=null).forEach(d=>{
      const cx=x(d.year),cy=yy(d.value_percent);
      svg.append(el("circle",{cx,cy,r:3.7,fill:color}));
      const hit=el("circle",{cx,cy,r:10,fill:"transparent",class:"hover-target",tabindex:"0","aria-label":`${d.year}: ${fmt(d.value_percent)} percent`});
      hit.addEventListener("mouseenter",()=>showTip(d,cx,cy));
      hit.addEventListener("mouseleave",hideTip);
      hit.addEventListener("focus",()=>showTip(d,cx,cy));
      hit.addEventListener("blur",hideTip);
      svg.append(hit);
    });
  };
  draw(obs,"#2878b5",4);
  if(compareObs) draw(compareObs,"#c46a2b",3.5);
  svg.append(tooltip);
  if(future){
    const cur=DATA.global.state.current_2024_percent, recent=DATA.global.derived.recent_pace_2020_2024_pp_per_year, req=DATA.global.derived.required_pace_2024_2030_pp_per_year;
    const reqPts=[],diagPts=[];for(let y=2024;y<=2030;y++){reqPts.push(`${x(y)},${yy(cur+req*(y-2024))}`);diagPts.push(`${x(y)},${yy(cur+recent*(y-2024))}`)}
    svg.append(el("polyline",{points:reqPts.join(" "),fill:"none",stroke:"#d4a400","stroke-width":"4","stroke-dasharray":"9 7"}));
    svg.append(el("polyline",{points:diagPts.join(" "),fill:"none",stroke:"#929daa","stroke-width":"3","stroke-dasharray":"3 7"}));
    svg.append(el("text",{x:x(2030)-3,y:yy(100)-10,"text-anchor":"end",class:"label-svg"},"100% benchmark"));
    svg.append(el("text",{x:x(2030)-3,y:yy(Math.min(100,cur+recent*6))+20,"text-anchor":"end",class:"label-svg"},`${fmt(Math.min(100,cur+recent*6))}% pace diagnostic`));
  }
}
function scatter(svg,geos){
  svg.innerHTML="";const W=1100,H=460,m={l:72,r:50,t:35,b:65},iw=W-m.l-m.r,ih=H-m.t-m.b;
  const x=v=>m.l+(v-45)/(100-45)*iw,y=v=>m.t+(55-v)/(55-20)*ih;
  [50,60,70,80,90,100].forEach(v=>{svg.append(el("line",{x1:x(v),y1:m.t,x2:x(v),y2:H-m.b,class:"grid"}));svg.append(el("text",{x:x(v),y:H-35,"text-anchor":"middle",class:"tick"},v+"%"))});
  [20,30,40,50].forEach(v=>{svg.append(el("line",{x1:m.l,y1:y(v),x2:W-m.r,y2:y(v),class:"grid"}));svg.append(el("text",{x:m.l-12,y:y(v)+4,"text-anchor":"end",class:"tick"},"+"+v))});
  svg.append(el("text",{x:W/2,y:H-8,"text-anchor":"middle",class:"label-svg"},"2024 electricity access (%) → current state"));
  svg.append(el("text",{x:18,y:H/2,transform:`rotate(-90 18 ${H/2})`,"text-anchor":"middle",class:"label-svg"},"2015–2024 change (percentage points) → progress"));
  geos.forEach((g,i)=>{const cx=x(g.state.current_2024_percent),cy=y(g.derived.change_2015_2024_pp);svg.append(el("circle",{cx,cy,r:9,fill:i===0?"#fcc30b":"#168b8c",stroke:"#fff","stroke-width":"3"}));svg.append(el("text",{x:cx+12,y:cy-11,class:"country-label"},g.display_name));});
}
function assessmentStatus(g){
  const d=g.derived;
  if(g.state.current_2024_percent>=100 || d.remaining_gap_to_100_pp===0) return "Benchmark reached";
  if(d.recent_pace_sufficient_for_2030===true) return "On pace for 2030";
  if(d.recent_pace_sufficient_for_2030===false) return "More progress needed for 2030";
  return "2030 assessment unavailable";
}
function assessmentExplanation(g){
  const d=g.derived, name=displayName(g);
  if(g.state.current_2024_percent>=100 || d.remaining_gap_to_100_pp===0)
    return `${name} reached the 100% analytical benchmark in 2024. No additional pace is required to reach it.`;
  const p=pacePairDisplay(d.recent_pace_2020_2024_pp_per_year,d.required_pace_2024_2030_pp_per_year);
  if(d.recent_pace_sufficient_for_2030===true)
    return `${name}'s recent observed pace is ${p.recent} pp/year. Reaching the benchmark by 2030 requires ${p.required} pp/year, so the recent pace is on track to close the remaining gap.`;
  if(d.recent_pace_sufficient_for_2030===false)
    return `${name}'s recent observed pace is ${p.recent} pp/year. Reaching the benchmark by 2030 requires ${p.required} pp/year, so more progress is needed to close the remaining gap.`;
  return `A 2030 pace assessment is not available for ${name}.`;
}

// Semantic Translation Layer v0.1
// Analytics determines the mathematical relationship. This layer determines
// how that relationship can be expressed accurately and naturally to a reader.
const SUBJECT_TYPES=Object.freeze({
  GEOGRAPHY:"GEOGRAPHY",
  GLOBAL:"GLOBAL",
  REGION:"REGION",
  SUBREGION:"SUBREGION",
  ANALYTICAL_GROUP:"ANALYTICAL_GROUP"
});
function subjectType(g){
  // The current Explorer contract can authoritatively identify Global.
  // Other aggregate types are reserved until the data contract supplies them.
  return g.display_name==="World" ? SUBJECT_TYPES.GLOBAL : SUBJECT_TYPES.GEOGRAPHY;
}
function levelPhrase(g,{sentenceStart=false}={}){
  const t=subjectType(g);
  if(t===SUBJECT_TYPES.GLOBAL) return sentenceStart?"The global electricity-access level":"the global electricity-access level";
  if(t===SUBJECT_TYPES.REGION) return sentenceStart?"The regional electricity-access level":"the regional electricity-access level";
  if(t===SUBJECT_TYPES.SUBREGION) return sentenceStart?"The subregional electricity-access level":"the subregional electricity-access level";
  if(t===SUBJECT_TYPES.ANALYTICAL_GROUP) return sentenceStart?"The group electricity-access level":"the group electricity-access level";
  return displayName(g);
}
function relationSentence(primary,comparison,difference,year,{opening=false}={}){
  if(difference==null) return "";
  const pType=subjectType(primary), cType=subjectType(comparison);
  const magnitude=fmt(Math.abs(difference));
  if(difference===0){
    if(pType===SUBJECT_TYPES.GLOBAL) return `${levelPhrase(primary,{sentenceStart:true})} and ${levelPhrase(comparison)} were the same in ${year}.`;
    if(cType===SUBJECT_TYPES.GLOBAL) return `${displayName(primary)} and ${levelPhrase(comparison)} were the same in ${year}.`;
    return `${displayName(primary)} and ${displayName(comparison)} were at the same level in ${year}.`;
  }
  const direction=difference>0?"above":"below";
  if(pType===SUBJECT_TYPES.GLOBAL){
    return `${levelPhrase(primary,{sentenceStart:true})} was ${magnitude} percentage points ${direction} ${levelPhrase(comparison)} in ${year}.`;
  }
  if(cType===SUBJECT_TYPES.GLOBAL){
    return `${displayName(primary)} was ${magnitude} percentage points ${direction} ${levelPhrase(comparison)} in ${year}.`;
  }
  const relative=difference>0?"ahead of":"behind";
  return `${displayName(primary)} ${opening?"began":"was"} ${magnitude} percentage points ${relative} ${displayName(comparison)} in ${year}.`;
}
function changeSentence(primary,comparison,primaryChange,comparisonChange){
  if(primaryChange==null||comparisonChange==null) return "";
  const pType=subjectType(primary), cType=subjectType(comparison);
  const pChange=`${Math.abs(primaryChange).toFixed(1)} percentage points`;
  const cChange=`${Math.abs(comparisonChange).toFixed(1)} percentage points`;
  const pVerb=primaryChange>=0?"increased":"decreased";
  const cVerb=comparisonChange>=0?"increase":"decrease";
  if(pType===SUBJECT_TYPES.GLOBAL){
    return `Globally, electricity access ${pVerb} by ${pChange} from 2015 to 2024, compared with a ${cChange} ${cVerb} for ${displayName(comparison)}.`;
  }
  if(cType===SUBJECT_TYPES.GLOBAL){
    return `${displayName(primary)} ${pVerb} by ${pChange} from 2015 to 2024, compared with a ${cChange} ${cVerb} globally.`;
  }
  return `${displayName(primary)} ${pVerb} by ${pChange} from 2015 to 2024, compared with a ${cChange} ${cVerb} for ${displayName(comparison)}.`;
}
function gapSentence(primary,comparison,pattern){
  const pType=subjectType(primary), cType=subjectType(comparison);
  if(pattern!=="CONVERGED"&&pattern!=="DIVERGED") return "";
  const direction=pattern==="CONVERGED"?"narrower":"wider";
  if(pType===SUBJECT_TYPES.GLOBAL||cType===SUBJECT_TYPES.GLOBAL){
    const geo=pType===SUBJECT_TYPES.GLOBAL?comparison:primary;
    return `The gap between ${displayName(geo)} and the global level was ${direction} in 2024 than in 2015.`;
  }
  return `The absolute gap between ${displayName(primary)} and ${displayName(comparison)} was ${direction} in 2024 than in 2015.`;
}
function crossingSentence(primary,comparison,crossings){
  if(!crossings?.length) return "";
  const intervals=crossings.map(x=>x.between.join("–")).join(", ");
  if(subjectType(primary)===SUBJECT_TYPES.GLOBAL||subjectType(comparison)===SUBJECT_TYPES.GLOBAL){
    const geo=subjectType(primary)===SUBJECT_TYPES.GLOBAL?comparison:primary;
    return `${displayName(geo)} and the global level crossed within ${intervals}.`;
  }
  return `${displayName(primary)} and ${displayName(comparison)} crossed within ${intervals}.`;
}

function comparisonMeaning(primary,comparison,c){
  if(!c) return "";
  const a=c.difference_primary_minus_comparison_pp["2015"];
  const b=c.difference_primary_minus_comparison_pp["2024"];
  const pattern=c.gap_pattern_2015_2024;
  const pType=subjectType(primary), cType=subjectType(comparison);

  if(pattern==="CONVERGED"){
    if(pType===SUBJECT_TYPES.GLOBAL||cType===SUBJECT_TYPES.GLOBAL){
      const geo=pType===SUBJECT_TYPES.GLOBAL?comparison:primary;
      return `<strong>${displayName(geo)} has substantially narrowed the electricity-access gap with the global level.</strong>`;
    }
    return `<strong>The electricity-access gap between ${displayName(primary)} and ${displayName(comparison)} narrowed substantially from 2015 to 2024.</strong>`;
  }
  if(pattern==="DIVERGED"){
    if(pType===SUBJECT_TYPES.GLOBAL||cType===SUBJECT_TYPES.GLOBAL){
      const geo=pType===SUBJECT_TYPES.GLOBAL?comparison:primary;
      return `<strong>The electricity-access gap between ${displayName(geo)} and the global level widened from 2015 to 2024.</strong>`;
    }
    return `<strong>The electricity-access gap between ${displayName(primary)} and ${displayName(comparison)} widened from 2015 to 2024.</strong>`;
  }
  if(a!=null&&b!=null&&Math.sign(a)!==Math.sign(b)&&a!==0&&b!==0){
    return `<strong>The relationship between ${levelPhrase(primary)} and ${levelPhrase(comparison)} changed over the observed period.</strong>`;
  }
  return `<strong>${displayName(primary)} and ${displayName(comparison)} show a meaningful difference in their observed electricity-access histories.</strong>`;
}

function comparisonNarrative(primary,comparison,c){
  if(!c) return "";
  const a=c.difference_primary_minus_comparison_pp["2015"];
  const b=c.difference_primary_minus_comparison_pp["2024"];
  const ch=c.change_2015_2024_pp;
  return [
    comparisonMeaning(primary,comparison,c),
    relationSentence(primary,comparison,a,2015,{opening:true}),
    relationSentence(primary,comparison,b,2024),
    changeSentence(primary,comparison,ch.primary,ch.comparison),
    crossingSentence(primary,comparison,c.crossings),
    gapSentence(primary,comparison,c.gap_pattern_2015_2024)
  ].filter(Boolean).join(" ");
}

function updateGeo(g,compare=null){
  document.getElementById("geoCards").innerHTML=
    card("2015 baseline",`${fmt(g.state.baseline_2015_percent)}%`,"Source-backed observation")+
    card("2024 state",`${fmt(g.state.current_2024_percent)}%`,"Current year in this prototype")+
    card("Change since 2015",pp(g.derived.change_2015_2024_pp),"Progress, not current state")+
    card("Remaining gap",`${fmt(g.derived.remaining_gap_to_100_pp)} pp`,"To 100% analytical benchmark");
  document.getElementById("geoChartTitle").textContent=compare?`${displayName(g)} vs. ${displayName(compare)}: annual history`:`${displayName(g)}: annual history`;
  const allObs=compare?[...g.observations,...compare.observations]:g.observations;
  const vals=allObs.map(o=>o.value_percent).filter(v=>v!=null), lo=Math.max(0,Math.floor((Math.min(...vals)-8)/5)*5);
  lineChart(document.getElementById("geoChart"),g.observations,{minY:lo,maxY:100,compareObs:compare?.observations||null,compareName:compare?displayName(compare):""});
  document.getElementById("geoLegend").innerHTML=`<span class="geo-key"><i style="background:#2878b5"></i>${displayName(g)}</span>`+(compare?`<span class="geo-key"><i style="background:#c46a2b"></i>${displayName(compare)}</span>`:"");
  const d=g.derived;
  const explanation=assessmentExplanation(g);
  const primaryPace=pacePairDisplay(d.recent_pace_2020_2024_pp_per_year,d.required_pace_2024_2030_pp_per_year);
  document.getElementById("assessment").innerHTML=`<div class="status">${assessmentStatus(g)}</div><div class="explain">${explanation}</div>
    <div class="metric-row"><span>Recent pace, 2020–2024 (pp/yr)</span><b>${primaryPace.recent} pp/yr</b></div>
    <div class="metric-row"><span>Required pace, 2024–2030 (pp/yr)</span><b>${primaryPace.required} pp/yr</b></div>
    <div class="metric-row"><span>Simple 2030 diagnostic</span><b>${d.simple_linear_2030_diagnostic_percent==null?"Not applicable":fmt(d.simple_linear_2030_diagnostic_percent)+"%"}</b></div>
    <p style="margin-top:15px"><strong>Not a forecast.</strong> This diagnostic simply extends the observed 2020–2024 pace.</p>`;
  const ca=document.getElementById("comparisonAssessment");
  if(compare){
    const c=COMPARISONS.get(`${g.geography_id}|||${compare.geography_id}`);
    const narrative=comparisonNarrative(g,compare,c);
    ca.innerHTML=`<div class="compare-box"><div class="comparison-product"><div class="comparison-product-label">Comparison insight</div><h4>What stands out</h4><p class="comparison-insight">${narrative}</p><div class="comparison-caution"><span class="caution-mark">*</span><p><strong>Descriptive, not causal.</strong> This comparison summarizes observed measurements and deterministic analytics. It does not explain why these changes occurred.</p></div></div><div class="comparison-table-section"><h4>Side-by-side comparison</h4><table class="comparison-table">
      <tr><th>Measure</th><th>${displayName(g)}</th><th>${displayName(compare)}</th></tr>
      <tr><td>2024 access</td><td>${fmt(g.state.current_2024_percent)}%</td><td>${fmt(compare.state.current_2024_percent)}%</td></tr>
      <tr><td>Change since 2015</td><td>${pp(g.derived.change_2015_2024_pp)}</td><td>${pp(compare.derived.change_2015_2024_pp)}</td></tr>
      ${(()=>{const gp=pacePairDisplay(g.derived.recent_pace_2020_2024_pp_per_year,g.derived.required_pace_2024_2030_pp_per_year),cp=pacePairDisplay(compare.derived.recent_pace_2020_2024_pp_per_year,compare.derived.required_pace_2024_2030_pp_per_year);return `<tr><td>Recent pace</td><td>${gp.recent} pp/yr</td><td>${cp.recent} pp/yr</td></tr><tr><td>Required pace</td><td>${gp.required} pp/yr</td><td>${cp.required} pp/yr</td></tr>`})()}
      <tr><td>2030 assessment</td><td>${assessmentStatus(g)}</td><td>${assessmentStatus(compare)}</td></tr>
    </table></div></div>`;
  } else ca.innerHTML="";
}
const displayName=g=>g.display_name==="World"?"Global":g.display_name;
let DATA, COMPARISONS, STATE_PROGRESS_DATA, DISCOVERY_2030_DATA, EQUITY_DATA;
async function loadComparisonAnalytics(){
 const response=await fetch("data/sdg7_comparison_analytics_v0.1.json.gz");
 if(!response.ok) throw new Error(`Comparison analytics load failed: ${response.status}`);
 if(typeof DecompressionStream!=="function") throw new Error("Please open the Explorer in a current version of Edge, Chrome, Firefox, or Safari.");
 const stream=response.body.pipeThrough(new DecompressionStream("gzip"));
 return new Response(stream).json();
}
Promise.all([
 fetch("data/sdg7_explorer_v0.1.json").then(r=>{if(!r.ok) throw new Error(`Explorer contract load failed: ${r.status}`); return r.json()}),
 loadComparisonAnalytics(),
 fetch("data/sdg7_state_vs_progress_v0.1.json").then(r=>{if(!r.ok) throw new Error(`State vs. Progress load failed: ${r.status}`); return r.json()}),
 fetch("data/sdg7_2030_discovery_v0.1.json").then(r=>{if(!r.ok) throw new Error(`2030 Discovery load failed: ${r.status}`); return r.json()}),
 fetch("data/sdg7_equity_access_contract_v0.2.json").then(r=>{if(!r.ok) throw new Error(`Equity & Access load failed: ${r.status}`); return r.json()})
]).then(([d,cdata,svpdata,p2030data,equitydata])=>{
 DATA=d;
 STATE_PROGRESS_DATA=svpdata;
 DISCOVERY_2030_DATA=p2030data;
 EQUITY_DATA=equitydata;
 COMPARISONS=new Map(cdata.comparisons.map(c=>[`${c.primary_geography_id}|||${c.comparison_geography_id}`,c]));
 const g=d.global,der=g.derived;
 document.getElementById("globalCards").innerHTML=
   card("2015",`${fmt(g.state.baseline_2015_percent)}%`,"Global electricity access")+
   card("2024",`${fmt(g.state.current_2024_percent)}%`,"Global electricity access")+
   card("Recent pace",`${fmt(der.recent_pace_2020_2024_pp_per_year)} pp/yr`,"Observed 2020–2024")+
   card("Required pace",`${fmt(der.required_pace_2024_2030_pp_per_year)} pp/yr`,"To reach 100% by 2030");
 lineChart(document.getElementById("globalChart"),g.observations,{future:true,minY:85,maxY:100});
 document.getElementById("globalInsight").innerHTML=`At the recent pace, progress is <strong>not sufficient</strong> to reach the 100% analytical benchmark by 2030. The required pace is about <strong>${(der.required_pace_2024_2030_pp_per_year/der.recent_pace_2020_2024_pp_per_year).toFixed(1)}×</strong> the recent pace.`;
 // Legacy five-example scatter replaced by State vs. Progress Explorer.
 const select=document.getElementById("geoSelect"), compareSelect=document.getElementById("compareSelect");
 const all=d.geographies.filter(x=>x.location==="ALLAREA");
 const globalGeo=all.find(x=>x.display_name==="World");
 const rest=all.filter(x=>x.display_name!=="World").sort((a,b)=>a.display_name.localeCompare(b.display_name));
 const geos=[globalGeo,...rest];
 const fillSelect=s=>geos.forEach(x=>{const o=document.createElement("option");o.value=x.geography_id;o.textContent=displayName(x);s.append(o)});
 fillSelect(select);fillSelect(compareSelect);
 select.value=geos.find(x=>x.display_name==="Rwanda").geography_id;
 compareSelect.value=globalGeo.geography_id;
 let compareOn=false;
 const render=()=>{const primary=geos.find(x=>x.geography_id===select.value);let comp=compareOn?geos.find(x=>x.geography_id===compareSelect.value):null;if(comp&&comp.geography_id===primary.geography_id)comp=null;updateGeo(primary,comp)};
 render();
 select.addEventListener("change",render); compareSelect.addEventListener("change",render);
 document.getElementById("compareToggle").addEventListener("click",()=>{compareOn=true;document.getElementById("compareControls").hidden=false;document.getElementById("clearCompare").hidden=false;document.getElementById("compareToggle").hidden=true;render()});
 document.getElementById("clearCompare").addEventListener("click",()=>{compareOn=false;document.getElementById("compareControls").hidden=true;document.getElementById("clearCompare").hidden=true;document.getElementById("compareToggle").hidden=false;render()});
 const lim=d.methodology.limitations.map(x=>`<li>${x}</li>`).join("");
 initStateProgress();
 init2030Discovery();
 initEquityAccess();
 document.getElementById("methodology").innerHTML=`<p><strong>Benchmark:</strong> ${d.methodology.benchmark_percent}% (${d.methodology.benchmark_type}).</p><p><strong>Recent pace window:</strong> ${d.methodology.recent_pace_window}. <strong>Target year:</strong> ${d.methodology.target_year}.</p><ul>${lim}</ul>`;
}).catch(e=>{document.body.innerHTML=`<main><h1>Could not load Explorer data</h1><p>${e}</p><p>Serve this folder with a local web server rather than opening index.html directly.</p></main>`});


let svpPoints=[], svpSelected=null, svpComparison=null, svpCompareMode=false;
let svpView=null, svpDrag=null, svpChartGeom=null;

function fullSVPView(){
  const rows=STATE_PROGRESS_DATA.records.filter(r=>r.eligible_for_plot);
  const vals=rows.map(r=>r.change_2015_2024_pp);
  return {xmin:Math.min(-5,Math.floor(Math.min(...vals)/5)*5),xmax:Math.max(55,Math.ceil(Math.max(...vals)/5)*5),ymin:0,ymax:100};
}
function initStateProgress(){
  if(!STATE_PROGRESS_DATA)return;
  const canvas=document.getElementById("svpChart"); if(!canvas)return;
  svpView=fullSVPView(); drawStateProgress();

  canvas.addEventListener("pointerdown",e=>{
    if(e.button!==0)return;
    const p=svpPointer(e,canvas); svpDrag={start:p,current:p,moved:false};
    canvas.setPointerCapture?.(e.pointerId);
  });
  canvas.addEventListener("pointermove",e=>{
    const p=svpPointer(e,canvas);
    if(svpDrag){
      svpDrag.current=p;
      if(Math.hypot(p.cssX-svpDrag.start.cssX,p.cssY-svpDrag.start.cssY)>6) svpDrag.moved=true;
      if(svpDrag.moved) drawStateProgress();
      return;
    }
    showSVPHover(p,canvas);
  });
  canvas.addEventListener("pointerleave",()=>{if(!svpDrag) hideSVPTooltip();});
  canvas.addEventListener("pointerup",e=>{
    if(!svpDrag)return;
    const p=svpPointer(e,canvas), drag=svpDrag; svpDrag=null;
    if(drag.moved){ applySVPZoom(drag.start,p); drawStateProgress(); hideSVPTooltip(); return; }
    const hit=nearestSVPPoint(p.backX,p.backY,14);
    if(hit) selectSVPPoint(hit.r);
    drawStateProgress();
  });

  document.getElementById("svpResetZoom")?.addEventListener("click",()=>{svpView=fullSVPView();drawStateProgress();syncSVPControls();});
  document.getElementById("svpCompareAnother")?.addEventListener("click",()=>{
    if(!svpSelected)return; svpCompareMode=true; svpComparison=null; syncSVPControls(); drawStateProgress();
  });
  document.getElementById("svpClearSelection")?.addEventListener("click",()=>{
    svpSelected=null;svpComparison=null;svpCompareMode=false;renderSVPEmpty();drawStateProgress();syncSVPControls();
  });
  document.getElementById("svpOpenGeo")?.addEventListener("click",openSVPSelectionInStory);
  window.addEventListener("resize",drawStateProgress);
  syncSVPControls();
}
function svpPointer(e,c){
  const r=c.getBoundingClientRect();
  const cssX=e.clientX-r.left, cssY=e.clientY-r.top;
  return {cssX,cssY,backX:cssX*(c.width/r.width),backY:cssY*(c.height/r.height)};
}
function nearestSVPPoint(x,y,radius){
  let best=null,bd=radius*radius;
  for(const p of svpPoints){const d=(p.x-x)**2+(p.y-y)**2;if(d<bd){bd=d;best=p;}}
  return best;
}
function showSVPHover(p,canvas){
  const hit=nearestSVPPoint(p.backX,p.backY,13), tip=document.getElementById("svpTooltip");
  if(!tip)return;
  if(!hit){tip.hidden=true;canvas.style.cursor="crosshair";return;}
  tip.innerHTML=`<strong>${hit.r.presentation_name}</strong><br>${fmt(hit.r.access_2024_percent)}% access in 2024<br>${pp(hit.r.change_2015_2024_pp)} since 2015`;
  tip.hidden=false;
  tip.style.left=Math.min(p.cssX+12,canvas.getBoundingClientRect().width-210)+"px";
  tip.style.top=Math.max(4,p.cssY-56)+"px";
  canvas.style.cursor="pointer";
}
function hideSVPTooltip(){const t=document.getElementById("svpTooltip");if(t)t.hidden=true;}
function selectSVPPoint(r){
  if(!svpSelected || (!svpCompareMode && !svpComparison)){
    svpSelected=r; svpComparison=null; svpCompareMode=false; renderSVPDetail(r);
  } else if(svpCompareMode){
    if(r.geography_id===svpSelected.geography_id)return;
    svpComparison=r; svpCompareMode=false; renderSVPDetail(svpSelected);
  } else {
    svpSelected=r; svpComparison=null; renderSVPDetail(r);
  }
  syncSVPControls();
}
function syncSVPControls(){
  const reset=document.getElementById("svpResetZoom"),cmp=document.getElementById("svpCompareAnother"),
        open=document.getElementById("svpOpenGeo"),clear=document.getElementById("svpClearSelection"),
        sum=document.getElementById("svpSelectionSummary");
  const full=fullSVPView(), zoomed=svpView && (Math.abs(svpView.xmin-full.xmin)>.001||Math.abs(svpView.xmax-full.xmax)>.001||Math.abs(svpView.ymin-full.ymin)>.001||Math.abs(svpView.ymax-full.ymax)>.001);
  if(reset)reset.disabled=!zoomed;
  if(cmp){cmp.disabled=!svpSelected;cmp.textContent=svpCompareMode?"Click a second point…":"+ Compare another";}
  if(open){open.disabled=!svpSelected;open.textContent=svpComparison?"Explore comparison →":"Explore this area →";}
  if(clear)clear.disabled=!svpSelected;
  if(sum){
    if(!svpSelected){sum.hidden=true;}
    else{
      sum.hidden=false;
      sum.innerHTML=`<strong>Exploring:</strong> ${svpSelected.presentation_name}`+
        (svpComparison?`<br><strong>Comparing with:</strong> ${svpComparison.presentation_name}`:
         svpCompareMode?`<br><strong>Comparing with:</strong> choose another point on the chart`:"");
    }
  }
}
function openSVPSelectionInStory(){
  if(!svpSelected)return;
  const primary=document.getElementById("geoSelect");
  if(!primary)return;
  primary.value=svpSelected.geography_id;
  primary.dispatchEvent(new Event("change"));
  if(svpComparison){
    // Existing UI reveals the comparison selector through its Compare control.
    const compareToggle=document.getElementById("compareToggle");
    const compareControls=document.getElementById("compareControls");
    if(compareToggle && compareControls?.hidden) compareToggle.click();
    const secondary=document.getElementById("compareSelect");
    if(secondary){secondary.value=svpComparison.geography_id;secondary.dispatchEvent(new Event("change"));}
  }
  primary.closest("section")?.scrollIntoView({behavior:"smooth"});
}
function svpMeaning(r){
  const n=r.presentation_name;
  if(r.progress_band==="DECLINED")return `<strong>${n}'s electricity-access level was lower in 2024 than in 2015.</strong> Current state and observed change tell different parts of the story.`;
  if(r.state_band==="AT_OR_NEAR_BENCHMARK")return `<strong>${n} was at or very near the 100% analytical benchmark in 2024.</strong> Its position also shows how much change was observed since 2015.`;
  if(r.progress_band==="LARGE_PROGRESS"&&r.state_band==="LOW_CURRENT_ACCESS")return `<strong>${n} made large observed progress while still having a substantial electricity-access gap in 2024.</strong> Progress and current state tell different parts of the story.`;
  if(r.progress_band==="LARGE_PROGRESS")return `<strong>${n} made large observed progress from 2015 to 2024.</strong> Its current level shows where it is now, while change shows how far it moved.`;
  return `<strong>${n}'s current electricity-access level and its change since 2015 provide two different views of the same transition.</strong> Reading them together gives more context than either measure alone.`;
}
function renderSVPDetail(r){
  document.getElementById("svpTitle").textContent=r.presentation_name;
  document.getElementById("svpMeaning").innerHTML=svpMeaning(r);
  document.getElementById("svpEvidence").innerHTML=`<div class="svp-evidence-row"><span>2024 electricity access</span><strong>${fmt(r.access_2024_percent)}%</strong></div><div class="svp-evidence-row"><span>Change since 2015</span><strong>${pp(r.change_2015_2024_pp)}</strong></div><div class="svp-evidence-row"><span>State description</span><strong>${r.state_band.replaceAll("_"," ").toLowerCase()}</strong></div><div class="svp-evidence-row"><span>Progress description</span><strong>${r.progress_band.replaceAll("_"," ").toLowerCase()}</strong></div>`;
  syncSVPControls();
}
function renderSVPEmpty(){
  document.getElementById("svpTitle").textContent="Select a point to explore";
  document.getElementById("svpMeaning").innerHTML="This view is designed for curiosity, not competition. Select a geography / area to understand its current state and observed progress together.";
  document.getElementById("svpEvidence").innerHTML="";
}
function applySVPZoom(a,b){
  if(!svpChartGeom)return;
  const g=svpChartGeom;
  const x1=Math.max(g.L,Math.min(g.W-g.R,Math.min(a.cssX,b.cssX))),x2=Math.max(g.L,Math.min(g.W-g.R,Math.max(a.cssX,b.cssX)));
  const y1=Math.max(g.T,Math.min(g.H-g.B,Math.min(a.cssY,b.cssY))),y2=Math.max(g.T,Math.min(g.H-g.B,Math.max(a.cssY,b.cssY)));
  if(x2-x1<18||y2-y1<18)return;
  const invX=px=>svpView.xmin+(px-g.L)/(g.W-g.L-g.R)*(svpView.xmax-svpView.xmin);
  const invY=py=>svpView.ymax-(py-g.T)/(g.H-g.T-g.B)*(svpView.ymax-svpView.ymin);
  svpView={xmin:invX(x1),xmax:invX(x2),ymin:invY(y2),ymax:invY(y1)};
  syncSVPControls();
}
function drawStateProgress(){
  const c=document.getElementById("svpChart");if(!c||!STATE_PROGRESS_DATA)return;
  const dpr=devicePixelRatio||1,b=c.getBoundingClientRect();if(b.width<100)return;
  c.width=Math.round(b.width*dpr);c.height=Math.round(430*dpr);
  const x=c.getContext("2d"),W=c.width/dpr,H=c.height/dpr,L=52,R=18,T=18,B=42;
  x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
  if(!svpView)svpView=fullSVPView();
  const rows=STATE_PROGRESS_DATA.records.filter(r=>r.eligible_for_plot);
  const X=v=>L+(v-svpView.xmin)/(svpView.xmax-svpView.xmin)*(W-L-R);
  const Y=v=>T+(svpView.ymax-v)/(svpView.ymax-svpView.ymin)*(H-T-B);
  svpChartGeom={L,R,T,B,W,H};
  x.font="11px sans-serif";x.fillStyle="#64748b";x.strokeStyle="#e2e8f0";x.lineWidth=1;
  const yStep=(svpView.ymax-svpView.ymin<=20)?2:(svpView.ymax-svpView.ymin<=50?5:10);
  for(let y=Math.ceil(svpView.ymin/yStep)*yStep;y<=svpView.ymax+.001;y+=yStep){let py=Y(y);x.beginPath();x.moveTo(L,py);x.lineTo(W-R,py);x.stroke();x.fillText(Math.round(y)+"%",8,py+4);}
  const xr=svpView.xmax-svpView.xmin,xStep=xr<=10?2:xr<=25?5:10;
  for(let v=Math.ceil(svpView.xmin/xStep)*xStep;v<=svpView.xmax+.001;v+=xStep){let px=X(v);x.beginPath();x.moveTo(px,T);x.lineTo(px,H-B);x.stroke();x.fillText((v>0?"+":"")+Math.round(v),px-8,H-B+20);}
  x.fillText("2024 electricity access",L,T-5);
  svpPoints=[];
  for(const r of rows){
    if(r.change_2015_2024_pp<svpView.xmin||r.change_2015_2024_pp>svpView.xmax||r.access_2024_percent<svpView.ymin||r.access_2024_percent>svpView.ymax)continue;
    const px=X(r.change_2015_2024_pp),py=Y(r.access_2024_percent);
    const primary=svpSelected?.geography_id===r.geography_id, secondary=svpComparison?.geography_id===r.geography_id;
    x.beginPath();x.arc(px,py,(primary||secondary)?6:3.5,0,Math.PI*2);
    x.fillStyle=primary?"#0f766e":secondary?"#b45309":"rgba(30,100,150,.48)";x.fill();
    if(primary||secondary){x.strokeStyle="#0f172a";x.lineWidth=1.4;x.stroke();}
    svpPoints.push({x:px*dpr,y:py*dpr,r});
  }
  if(svpDrag?.moved){
    const a=svpDrag.start,bp=svpDrag.current;
    x.save();x.setLineDash([5,4]);x.strokeStyle="#0f766e";x.fillStyle="rgba(15,118,110,.08)";
    const rx=Math.min(a.cssX,bp.cssX),ry=Math.min(a.cssY,bp.cssY),rw=Math.abs(bp.cssX-a.cssX),rh=Math.abs(bp.cssY-a.cssY);
    x.fillRect(rx,ry,rw,rh);x.strokeRect(rx,ry,rw,rh);x.restore();
  }
}


let p2030Status="MORE_PROGRESS_NEEDED", p2030Selected=null;
function init2030Discovery(){
  if(!DISCOVERY_2030_DATA)return;
  const counts=DISCOVERY_2030_DATA.counts;
  document.getElementById("p2030CountReached").textContent=counts.BENCHMARK_REACHED;
  document.getElementById("p2030CountOnPace").textContent=counts.ON_PACE_FOR_2030;
  document.getElementById("p2030CountMore").textContent=counts.MORE_PROGRESS_NEEDED;
  document.querySelectorAll(".p2030-status-card").forEach(btn=>btn.addEventListener("click",()=>set2030Group(btn.dataset.status)));
  document.getElementById("p2030Select").addEventListener("change",e=>{
    p2030Selected=DISCOVERY_2030_DATA.records.find(r=>r.geography_id===e.target.value);
    render2030Detail();
  });
  document.getElementById("p2030Explore").addEventListener("click",()=>{
    if(!p2030Selected)return;
    const sel=document.getElementById("geoSelect"); sel.value=p2030Selected.geography_id; sel.dispatchEvent(new Event("change"));
    sel.closest("section")?.scrollIntoView({behavior:"smooth"});
  });
  const unavailable=counts.ASSESSMENT_UNAVAILABLE;
  document.getElementById("p2030Unavailable").textContent=unavailable?`${unavailable} source-backed geography / area does not have the inputs required for this 2030 pace assessment.`:"";
  set2030Group("MORE_PROGRESS_NEEDED","World");
}
function set2030Group(status,preferredSourceName=null){
  p2030Status=status;
  document.querySelectorAll(".p2030-status-card").forEach(b=>b.classList.toggle("active",b.dataset.status===status));
  const vocab=DISCOVERY_2030_DATA.status_vocabulary[status], select=document.getElementById("p2030Select");
  document.getElementById("p2030GroupTitle").textContent=vocab.label;
  document.getElementById("p2030GroupMeaning").textContent=vocab.meaning;
  const rows=DISCOVERY_2030_DATA.records.filter(r=>r.status===status).sort((a,b)=>a.presentation_name.localeCompare(b.presentation_name));
  select.innerHTML="";
  rows.forEach(r=>{const o=document.createElement("option");o.value=r.geography_id;o.textContent=r.presentation_name;select.append(o)});
  p2030Selected=rows.find(r=>r.source_area_name===preferredSourceName)||rows[0]||null;
  if(p2030Selected)select.value=p2030Selected.geography_id;
  render2030Detail();
}
function render2030Detail(){
  const r=p2030Selected;if(!r)return;
  document.getElementById("p2030Name").textContent=r.presentation_name;
  let meaning="";
  if(r.status==="BENCHMARK_REACHED") meaning=`${r.presentation_name} reached 100% electricity access in 2024. There is no remaining gap to close to reach the 2030 benchmark.`;
  else if(r.status==="ON_PACE_FOR_2030") meaning=`${r.presentation_name} remains below 100% electricity access, but its recent progress is fast enough to close the remaining gap by 2030 if that pace continues.`;
  else meaning=`${r.presentation_name} remains below 100% electricity access. Its recent progress would need to accelerate to close the remaining gap by 2030.`;
  document.getElementById("p2030Meaning").textContent=meaning;
  const pace=pacePairDisplay(r.recent_pace_2020_2024_pp_per_year,r.required_pace_2024_2030_pp_per_year);
  const paceRows=r.status==="BENCHMARK_REACHED"
    ? `<div class="svp-evidence-row"><span>Additional pace required to reach benchmark</span><strong>None</strong></div>`
    : `<div class="svp-evidence-row"><span>Recent pace, 2020–2024 (pp/yr)</span><strong>${pace.recent} pp/yr</strong></div><div class="svp-evidence-row"><span>Required pace, 2024–2030 (pp/yr)</span><strong>${pace.required} pp/yr</strong></div>`;
  document.getElementById("p2030Evidence").innerHTML=`<div class="svp-evidence-row"><span>2024 electricity access</span><strong>${fmt(r.access_2024_percent)}%</strong></div><div class="svp-evidence-row"><span>Remaining gap to benchmark (percentage points)</span><strong>${fmt(r.remaining_gap_to_100_pp)} pp</strong></div>${paceRows}`;
}


let equitySelected=null;
function equityPct(v){return v==null?"Not available":`${fmt(v)}%`}
function initEquityAccess(){
  if(!EQUITY_DATA)return;
  const sel=document.getElementById("equitySelect"); if(!sel)return;
  const rows=[...EQUITY_DATA.areas].sort((a,b)=>a.display_name.localeCompare(b.display_name));
  rows.forEach(r=>{const o=document.createElement("option");o.value=r.source_area_code;o.textContent=r.display_name==="World"?"Global":r.display_name;sel.append(o)});
  equitySelected=rows.find(r=>r.display_name==="World")||rows[0]; sel.value=equitySelected.source_area_code;
  sel.addEventListener("change",()=>{equitySelected=rows.find(r=>r.source_area_code===sel.value);renderEquityAccess()});
  renderEquityAccess();
}
function setEquityBar(id,v){document.getElementById(id).style.width=v==null?"0%":`${Math.max(0,Math.min(100,v))}%`}
function setEquityPair(prefix,a15,a24,key){
  document.getElementById(`${prefix}Value2015`).textContent=equityPct(a15[key]);
  document.getElementById(`${prefix}Value2024`).textContent=equityPct(a24[key]);
  setEquityBar(`${prefix}Bar2015`,a15[key]); setEquityBar(`${prefix}Bar2024`,a24[key]);
}
function renderEquityAccess(){
  const a=equitySelected;if(!a)return;
  const by=Object.fromEntries(a.observations.map(x=>[x.year,x])); const a15=by[2015]||{},a24=by[2024]||{};
  document.getElementById("equityName").textContent=a.display_name==="World"?"Global":a.display_name;
  setEquityPair("equityAll",a15,a24,"allarea_percent");
  setEquityPair("equityUrban",a15,a24,"urban_percent");
  setEquityPair("equityRural",a15,a24,"rural_percent");
  const e=a.equity_summary, name=a.display_name==="World"?"Globally":a.display_name;
  let meaning="The available observations do not support a 2015-to-2024 urban-rural comparison for this area.";
  if(e.gap_change_2015_2024_pp!=null){
    const amount=fmt(Math.abs(e.gap_change_2015_2024_pp));
    if(e.gap_direction==="NARROWED") meaning=`${name}${a.display_name==="World"?", the":"'s"} urban-rural electricity-access difference narrowed by ${amount} percentage points from 2015 to 2024.`;
    else if(e.gap_direction==="WIDENED") meaning=`${name}${a.display_name==="World"?", the":"'s"} urban-rural electricity-access difference widened by ${amount} percentage points from 2015 to 2024.`;
    else meaning=`${name}${a.display_name==="World"?", the":"'s"} urban-rural electricity-access difference was unchanged from 2015 to 2024.`;
  }
  document.getElementById("equityMeaning").textContent=meaning;
  document.getElementById("equityEvidence").innerHTML=`
    <div class="svp-evidence-row"><span>2015 urban-rural difference</span><strong>${e.gap_2015_pp==null?"Not available":fmt(e.gap_2015_pp)+" pp"}</strong></div>
    <div class="svp-evidence-row"><span>2024 urban-rural difference</span><strong>${e.gap_2024_pp==null?"Not available":fmt(e.gap_2024_pp)+" pp"}</strong></div>
    <div class="svp-evidence-row"><span>Rural access, 2015 → 2024</span><strong>${equityPct(a15.rural_percent)} → ${equityPct(a24.rural_percent)}</strong></div>
    <div class="svp-evidence-row"><span>Urban access, 2015 → 2024</span><strong>${equityPct(a15.urban_percent)} → ${equityPct(a24.urban_percent)}</strong></div>`;
}

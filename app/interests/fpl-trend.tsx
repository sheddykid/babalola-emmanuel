"use client";

import {useEffect,useRef,useState} from "react";
import {ArrowDown,ArrowUp,ArrowUpRight,ChevronDown,LoaderCircle,TrendingUp} from "lucide-react";

type Gameweek={gameweek:number;overallRank:number;points:number;totalPoints:number};
type FplData={manager:string;overallRank:number|null;overallRankChange:number|null;nigeriaRank:number|null;nigeriaRankChange:number|null;totalPoints:number|null;gameweeks:Gameweek[];updatedAt:string};
const PROFILE_URL="https://fantasy.premierleague.com/entry/2451350/history";
function formatRank(value:number){return new Intl.NumberFormat("en-GB").format(value);}

function RankChart({weeks}:{weeks:Gameweek[]}) {
  const width=720,height=270,left=66,right=18,top=20,bottom=42;
  const minRank=Math.min(...weeks.map((week)=>week.overallRank));
  const maxRank=Math.max(...weeks.map((week)=>week.overallRank));
  const minLog=Math.log10(Math.max(1,minRank)),maxLog=Math.log10(Math.max(minRank+1,maxRank));
  const x=(index:number)=>left+(weeks.length===1?0:index/(weeks.length-1))*(width-left-right);
  const y=(rank:number)=>top+((Math.log10(Math.max(1,rank))-minLog)/(maxLog-minLog||1))*(height-top-bottom);
  const path=weeks.map((week,index)=>(index===0?"M":"L")+" "+x(index)+" "+y(week.overallRank)).join(" ");
  const grid=[0,1,2,3].map((step)=>top+step*(height-top-bottom)/3);
  return <div className="fpl-chart-wrap"><svg className="fpl-chart" viewBox={"0 0 "+width+" "+height} role="img" aria-label="Overall rank by gameweek. Higher points on the chart indicate a better rank.">
    {grid.map((line,index)=><g key={index}><line x1={left} x2={width-right} y1={line} y2={line} stroke="#e7e9e5" strokeDasharray="3 5"/><text x={left-12} y={line+4} textAnchor="end" fill="#858982" fontSize="11">{formatRank(Math.round(Math.pow(10,minLog+(index/3)*(maxLog-minLog))))}</text></g>)}
    <path d={path} fill="none" stroke="#345b50" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    {weeks.map((week,index)=><g key={week.gameweek}><circle cx={x(index)} cy={y(week.overallRank)} r="4.5" fill="#345b50" stroke="#fafaf8" strokeWidth="2"><title>{"GW"+week.gameweek+"\nOverall rank: "+formatRank(week.overallRank)+"\nGameweek points: "+formatRank(week.points)+"\nTotal points: "+formatRank(week.totalPoints)}</title></circle><text x={x(index)} y={height-14} textAnchor="middle" fill="#858982" fontSize="11">{"GW"+week.gameweek}</text></g>)}
  </svg><div className="fpl-chart-legend"><span>↑ Better rank</span><span>Rank scale is logarithmic</span></div></div>;
}

export default function FplTrend(){
  const [open,setOpen]=useState(false),[data,setData]=useState<FplData|null>(null),[loading,setLoading]=useState(false),[error,setError]=useState(""),[retry,setRetry]=useState(0);
  const previousRanks=useRef<{overall:number|null;nigeria:number|null}|null>(null);
  useEffect(()=>{
    if(!open)return;
    let active=true;
    let firstLoad=true;
    previousRanks.current=null;
    let controller:AbortController|undefined;
    let timeout:ReturnType<typeof setTimeout>|undefined;
    const load=async()=>{
      controller?.abort();
      controller=new AbortController();
      if(firstLoad){setLoading(true);setError("");}
      timeout=setTimeout(()=>controller?.abort(),20000);
      try{
        const response=await fetch("/api/fpl-history",{signal:controller.signal,cache:"no-store"});
        if(!response.ok)throw new Error("FPL data is temporarily unavailable. Please try again.");
        const result=await response.json() as FplData;
        if(active){
          const previous=previousRanks.current;
          const overallChange=previous?.overall!=null&&result.overallRank!=null?previous.overall-result.overallRank:null;
          const nigeriaChange=previous?.nigeria!=null&&result.nigeriaRank!=null?previous.nigeria-result.nigeriaRank:null;
          previousRanks.current={overall:result.overallRank,nigeria:result.nigeriaRank};
          setData({...result,overallRankChange:overallChange,nigeriaRankChange:nigeriaChange});
          setError("");
        }
      }catch(reason){
        if(active&&firstLoad)setError(reason instanceof Error&&reason.name==="AbortError"?"The FPL request timed out. Please try again.":reason instanceof Error?reason.message:"Could not load FPL history.");
      }finally{
        if(timeout)clearTimeout(timeout);
        if(active&&firstLoad){setLoading(false);firstLoad=false;}
      }
    };
    void load();
    const interval=setInterval(()=>{void load();},60000);
    return ()=>{active=false;controller?.abort();if(timeout)clearTimeout(timeout);clearInterval(interval);};
  },[open,retry]);
  return <div className="fpl-trend">
    <button className="project-visit-button compact-action fpl-trigger" type="button" aria-expanded={open} aria-controls="fpl-trend-panel" onClick={()=>setOpen((value)=>!value)}><span>FPL season trend</span><span className="project-visit-icon"><ChevronDown size={17} className={open?"fpl-chevron-open":""}/></span></button>
    {open&&<section id="fpl-trend-panel" className="fpl-panel" aria-live="polite">
      <div className="fpl-panel-heading"><div><span className="fpl-eyebrow"><TrendingUp size={13}/> Season in progress</span><h4>Overall rank journey</h4><p>Your overall position after each completed gameweek.</p></div></div>
      {loading&&<div className="fpl-loading"><LoaderCircle size={18} className="fpl-spin"/> Loading your FPL history…</div>}
      {error&&!loading&&<div className="fpl-error">{error} <button type="button" onClick={()=>{setData(null);setRetry((value)=>value+1);}}>Try again</button></div>}
      {data&&!loading&&<><div className="fpl-stats"><div><span>Current overall rank</span><strong className="fpl-rank-value">{data.overallRank?"#"+formatRank(data.overallRank):"—"}<span className={"fpl-rank-arrow "+(data.overallRankChange===null||data.overallRankChange===0?"is-level":data.overallRankChange>0?"is-up":"is-down")} role="img" aria-label={data.overallRankChange===null||data.overallRankChange===0?"No overall rank movement since the previous refresh":data.overallRankChange>0?"Overall rank improved since the previous refresh": "Overall rank worsened since the previous refresh"}>{data.overallRankChange===null||data.overallRankChange===0?null:data.overallRankChange>0?<ArrowUp size={17}/>:<ArrowDown size={17}/>}</span></strong></div><div><span>Nigeria rank</span><strong className="fpl-rank-value">{data.nigeriaRank?"#"+formatRank(data.nigeriaRank):"—"}<span className={"fpl-rank-arrow "+(data.nigeriaRankChange===null||data.nigeriaRankChange===0?"is-level":data.nigeriaRankChange>0?"is-up":"is-down")} role="img" aria-label={data.nigeriaRankChange===null||data.nigeriaRankChange===0?"No Nigeria rank movement since the previous refresh":data.nigeriaRankChange>0?"Nigeria rank improved since the previous refresh":"Nigeria rank worsened since the previous refresh"}>{data.nigeriaRankChange===null||data.nigeriaRankChange===0?null:data.nigeriaRankChange>0?<ArrowUp size={17}/>:<ArrowDown size={17}/>}</span></strong></div><div><span>Total points</span><strong>{data.totalPoints!==null?formatRank(data.totalPoints):"—"}</strong></div></div>
        {data.gameweeks.length>0?<RankChart weeks={data.gameweeks}/>:<p className="fpl-empty">Your gameweek rank history will appear here once FPL publishes it.</p>}
        
        <div className="fpl-panel-footer"><span>FPL data · checks for rank changes every minute while open</span><a href={PROFILE_URL} target="_blank" rel="noreferrer">View my FPL profile <ArrowUpRight size={14}/></a></div></>}
    </section>}
  </div>;
}

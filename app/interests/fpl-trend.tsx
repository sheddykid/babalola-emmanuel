"use client";

import {useEffect,useMemo,useState} from "react";
import {ArrowDown,ArrowUp,ArrowUpRight,ChevronDown,LoaderCircle,Minus,TrendingUp} from "lucide-react";

type Gameweek={gameweek:number;overallRank:number;points:number;totalPoints:number};
type FplData={manager:string;overallRank:number|null;nigeriaRank:number|null;nigeriaRankChange:number|null;totalPoints:number|null;gameweeks:Gameweek[];updatedAt:string};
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
  useEffect(()=>{
    if(!open||data)return;
    let active=true;
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),15000);
    setLoading(true);setError("");
    fetch("/api/fpl-history",{signal:controller.signal})
      .then(async(response)=>{if(!response.ok)throw new Error("FPL data is temporarily unavailable. Please try again.");return response.json() as Promise<FplData>;})
      .then((result)=>{if(active)setData(result);})
      .catch((reason)=>{if(active)setError(reason instanceof Error&&reason.name==="AbortError"?"The FPL request timed out. Please try again.":reason instanceof Error?reason.message:"Could not load FPL history.");})
      .finally(()=>{clearTimeout(timeout);if(active)setLoading(false);});
    return ()=>{active=false;controller.abort();clearTimeout(timeout);};
  },[open,data,retry]);
  const movement=useMemo(()=>{if(!data||data.gameweeks.length<2)return null;return data.gameweeks[0].overallRank-data.gameweeks[data.gameweeks.length-1].overallRank;},[data]);
  const recentRankChange=useMemo(()=>{if(!data||data.gameweeks.length<2)return null;const previous=data.gameweeks[data.gameweeks.length-2].overallRank;const current=data.gameweeks[data.gameweeks.length-1].overallRank;return previous-current;},[data]);
  return <div className="fpl-trend">
    <button className="project-visit-button compact-action fpl-trigger" type="button" aria-expanded={open} aria-controls="fpl-trend-panel" onClick={()=>setOpen((value)=>!value)}><span>FPL season trend</span><span className="project-visit-icon"><ChevronDown size={17} className={open?"fpl-chevron-open":""}/></span></button>
    {open&&<section id="fpl-trend-panel" className="fpl-panel" aria-live="polite">
      <div className="fpl-panel-heading"><div><span className="fpl-eyebrow"><TrendingUp size={13}/> Season in progress</span><h4>Overall rank journey</h4><p>Your overall position after each completed gameweek.</p></div></div>
      {loading&&<div className="fpl-loading"><LoaderCircle size={18} className="fpl-spin"/> Loading your FPL history…</div>}
      {error&&!loading&&<div className="fpl-error">{error} <button type="button" onClick={()=>{setData(null);setRetry((value)=>value+1);}}>Try again</button></div>}
      {data&&!loading&&<><div className="fpl-stats"><div><span>Current overall rank</span><strong className="fpl-rank-value">{data.overallRank?"#"+formatRank(data.overallRank):"—"}{recentRankChange!==null&&(recentRankChange>0?<span className="fpl-rank-arrow is-up" role="img" aria-label="Rank improved since the previous gameweek"><ArrowUp size={17}/></span>:recentRankChange<0?<span className="fpl-rank-arrow is-down" role="img" aria-label="Rank worsened since the previous gameweek"><ArrowDown size={17}/></span>:<span className="fpl-rank-arrow is-level" role="img" aria-label="Rank unchanged since the previous gameweek"><Minus size={17}/></span>)}</strong></div><div><span>Nigeria rank</span><strong className="fpl-rank-value">{data.nigeriaRank?"#"+formatRank(data.nigeriaRank):"—"}{data.nigeriaRankChange!==null&&(data.nigeriaRankChange>0?<span className="fpl-rank-arrow is-up" role="img" aria-label="Nigeria rank improved"><ArrowUp size={17}/></span>:data.nigeriaRankChange<0?<span className="fpl-rank-arrow is-down" role="img" aria-label="Nigeria rank worsened"><ArrowDown size={17}/></span>:<span className="fpl-rank-arrow is-level" role="img" aria-label="Nigeria rank unchanged"><Minus size={17}/></span>)}</strong></div><div><span>Total points</span><strong>{data.totalPoints!==null?formatRank(data.totalPoints):"—"}</strong></div></div>
        {data.gameweeks.length>0?<RankChart weeks={data.gameweeks}/>:<p className="fpl-empty">Your gameweek rank history will appear here once FPL publishes it.</p>}
        
        <div className="fpl-panel-footer"><span>Data from Fantasy Premier League</span><a href={PROFILE_URL} target="_blank" rel="noreferrer">View my FPL profile <ArrowUpRight size={14}/></a></div></>}
    </section>}
  </div>;
}

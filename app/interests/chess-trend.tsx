"use client";

import {useEffect,useState} from "react";
import {ArrowUpRight,ChevronDown,LoaderCircle,TrendingUp} from "lucide-react";

type RatingPoint={date:number;rating:number;opponent:string;result:string};
type TimeControl={currentRating:number|null;games:RatingPoint[]};
type ChessData={blitz:TimeControl;bullet:TimeControl;updatedAt:string};
const PROFILE_URL="https://www.chess.com/member/sheddykid";
const BLITZ_COLOR="#2878d0";
const BULLET_COLOR="#d94b55";
const formatRating=(value:number)=>new Intl.NumberFormat("en-GB").format(value);
const formatDate=(value:number)=>new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric"}).format(new Date(value*1000));

function CombinedRatingChart({data}:{data:ChessData}) {
  const width=760,height=290,left=58,right=20,top=24,bottom=42;
  const all=[...data.blitz.games,...data.bullet.games];
  if(!all.length)return <p className="chess-empty">No rated Blitz or Bullet games were found in the recent archive.</p>;
  const minDate=Math.min(...all.map(game=>game.date));
  const maxDate=Math.max(...all.map(game=>game.date));
  const ratings=all.map(game=>game.rating);
  const min=Math.max(0,Math.floor((Math.min(...ratings)-50)/50)*50);
  const max=Math.ceil((Math.max(...ratings)+50)/50)*50;
  const span=Math.max(100,max-min);
  const x=(date:number)=>left+(maxDate===minDate?0.5:(date-minDate)/(maxDate-minDate))*(width-left-right);
  const y=(rating:number)=>top+(1-(rating-min)/span)*(height-top-bottom);
  const grid=[0,1,2,3,4].map(step=>min+span*step/4);
  const series=[{name:"Blitz",color:BLITZ_COLOR,games:data.blitz.games},{name:"Bullet",color:BULLET_COLOR,games:data.bullet.games}];
  return <div className="chess-combined">
    <div className="chess-legend">
      {series.map(item=><div className="chess-legend-item" key={item.name}><span className="chess-legend-dot" style={{background:item.color}}/><span>{item.name}</span><strong>{item.name==="Blitz"?(data.blitz.currentRating===null?"—":formatRating(data.blitz.currentRating)):(data.bullet.currentRating===null?"—":formatRating(data.bullet.currentRating))}</strong><small>{item.games.length} games</small></div>)}
    </div>
    <div className="fpl-chart-wrap"><svg className="fpl-chart chess-combined-svg" viewBox={"0 0 "+width+" "+height} role="img" aria-label="Combined Chess.com Blitz and Bullet rating trends over time">
      {grid.map((rating,index)=><g key={index}><line x1={left} x2={width-right} y1={y(rating)} y2={y(rating)} stroke="#e7e9e5" strokeDasharray="3 5"/><text x={left-10} y={y(rating)+4} textAnchor="end" fill="#858982" fontSize="11">{Math.round(rating)}</text></g>)}
      {series.map(item=><g key={item.name}>
        {item.games.length>1&&<path d={item.games.map((game,index)=>(index===0?"M":"L")+" "+x(game.date)+" "+y(game.rating)).join(" ")} fill="none" stroke={item.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>}
        {item.games.map((game,index)=><circle key={game.date+"-"+index} cx={x(game.date)} cy={y(game.rating)} r="3.7" fill={item.color} stroke="#fafaf8" strokeWidth="1.5"><title>{item.name+" · "+formatDate(game.date)+"\nRating: "+formatRating(game.rating)+"\n"+game.result+" vs "+game.opponent}</title></circle>)}
      </g>)}
      <text x={left} y={height-12} fill="#858982" fontSize="11">{formatDate(minDate)}</text>
      <text x={width-right} y={height-12} textAnchor="end" fill="#858982" fontSize="11">{formatDate(maxDate)}</text>
    </svg></div>
    <p className="chess-chart-note">Both ratings use the same date axis and rating scale. Hover over a point for the game date, opponent and result.</p>
  </div>;
}

export default function ChessTrend() {
  const [open,setOpen]=useState(false);
  const [data,setData]=useState<ChessData|null>(null);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [retry,setRetry]=useState(0);
  useEffect(()=>{
    if(!open||data)return;
    let active=true;
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),25000);
    setLoading(true);setError("");
    fetch("/api/chess-history",{signal:controller.signal})
      .then(async response=>{if(!response.ok)throw new Error("Chess.com data is temporarily unavailable. Please try again.");return response.json() as Promise<ChessData>;})
      .then(result=>{if(active)setData(result);})
      .catch(reason=>{if(active)setError(reason instanceof Error&&reason.name==="AbortError"?"The Chess.com request timed out. Please try again.":reason instanceof Error?reason.message:"Could not load Chess.com history.");})
      .finally(()=>{clearTimeout(timeout);if(active)setLoading(false);});
    return ()=>{active=false;controller.abort();clearTimeout(timeout);};
  },[open,data,retry]);
  return <div className="fpl-trend chess-trend">
    <button className="project-visit-button compact-action fpl-trigger" type="button" aria-expanded={open} aria-controls="chess-trend-panel" onClick={()=>setOpen(value=>!value)}><span>Chess rating trends</span><span className="project-visit-icon"><ChevronDown size={17} className={open?"fpl-chevron-open":""}/></span></button>
    {open&&<section id="chess-trend-panel" className="fpl-panel chess-panel" aria-live="polite">
      <div className="fpl-panel-heading"><div><span className="fpl-eyebrow"><TrendingUp size={13}/> Rating history</span><h4>Blitz & Bullet progress</h4><p>Compare both time controls on one chart.</p></div></div>
      {loading&&<div className="fpl-loading"><LoaderCircle size={18} className="fpl-spin"/> Loading your Chess.com history…</div>}
      {error&&!loading&&<div className="fpl-error">{error} <button type="button" onClick={()=>{setData(null);setRetry(value=>value+1);}}>Try again</button></div>}
      {data&&!loading&&<>
        <CombinedRatingChart data={data}/>
        <div className="fpl-panel-footer"><span>Chess.com public data · may lag by up to 12 hours</span><a href={PROFILE_URL} target="_blank" rel="noreferrer">View my Chess.com profile <ArrowUpRight size={14}/></a></div>
      </>}
    </section>}
  </div>;
}

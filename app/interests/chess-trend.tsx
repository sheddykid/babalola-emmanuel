"use client";

import {useEffect,useState} from "react";
import {ArrowUpRight,ChevronDown,LoaderCircle,TrendingUp} from "lucide-react";

type RatingPoint={date:number;rating:number;opponent:string;result:string};
type RapidData={currentRating:number|null;games:RatingPoint[]};
type ChessData={rapid:RapidData;updatedAt:string};
const PROFILE_URL="https://www.chess.com/member/babularboss";
const RAPID_COLOR="#2878d0";
const formatRating=(value:number)=>new Intl.NumberFormat("en-GB").format(value);
const formatDate=(value:number)=>new Intl.DateTimeFormat("en-GB",{day:"2-digit",month:"short"}).format(new Date(value*1000));

function RapidRatingChart({data}:{data:ChessData}) {
  const width=Math.max(760,58+20+data.rapid.games.length*34),height=330,left=58,right=20,top=24,bottom=112;
  const games=data.rapid.games.slice(-50);
  if(!games.length)return <p className="chess-empty">No rated Rapid games were found in the recent archive.</p>;
  const ratings=games.map(game=>game.rating);
  const min=Math.max(0,Math.floor((Math.min(...ratings)-50)/50)*50);
  const max=Math.ceil((Math.max(...ratings)+50)/50)*50;
  const span=Math.max(100,max-min);
  const x=(index:number)=>left+(games.length===1?0.5:index/(games.length-1))*(width-left-right);
  const y=(rating:number)=>top+(1-(rating-min)/span)*(height-top-bottom);
  const grid=[0,1,2,3,4].map(step=>min+span*step/4);
  return <div className="chess-combined">
    <div className="chess-legend">
      <div className="chess-legend-item"><span className="chess-legend-dot" style={{background:RAPID_COLOR}}/><span>Rapid</span><strong>{data.rapid.currentRating===null?"—":formatRating(data.rapid.currentRating)}</strong><small>{games.length} of last 50 games</small></div>
    </div>
    <div className="fpl-chart-wrap" style={{overflowX:"auto"}}>
      <svg className="fpl-chart chess-combined-svg" width={width} style={{width:width+"px",minWidth:width+"px"}} viewBox={"0 0 "+width+" "+height} role="img" aria-label="Chess.com Rapid rating after each of the last 50 rated games">
        {grid.map((rating,index)=><g key={index}><line x1={left} x2={width-right} y1={y(rating)} y2={y(rating)} stroke="#e7e9e5" strokeDasharray="3 5"/><text x={left-10} y={y(rating)+4} textAnchor="end" fill="#858982" fontSize="11">{Math.round(rating)}</text></g>)}
        {games.length>1&&<path d={games.map((game,index)=>(index===0?"M":"L")+" "+x(index)+" "+y(game.rating)).join(" ")} fill="none" stroke={RAPID_COLOR} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>}
        {games.map((game,index)=><g key={game.date+"-"+index}><circle cx={x(index)} cy={y(game.rating)} r="3.7" fill={RAPID_COLOR} stroke="#fafaf8" strokeWidth="1.5"><title>{"Game "+(index+1)+" · "+formatDate(game.date)+"\\nRating: "+formatRating(game.rating)+"\\n"+game.result+" vs "+game.opponent}</title></circle><text transform={"translate("+x(index)+","+(height-bottom+14)+") rotate(-55)"} textAnchor="end" fill="#858982" fontSize="9">{formatDate(game.date)}</text></g>)}
      </svg>
    </div>
    <p className="chess-chart-note">Each point is one game, spaced evenly. Dates repeat when multiple games were played on the same day. Hover over a point for the opponent, result and rating.</p>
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
    <button className="project-visit-button compact-action fpl-trigger" type="button" aria-expanded={open} aria-controls="chess-trend-panel" onClick={()=>setOpen(value=>!value)}><span>Rapid rating trend</span><span className="project-visit-icon"><ChevronDown size={17} className={open?"fpl-chevron-open":""}/></span></button>
    {open&&<section id="chess-trend-panel" className="fpl-panel chess-panel" aria-live="polite">
      <div className="fpl-panel-heading"><div><span className="fpl-eyebrow"><TrendingUp size={13}/> Rating history</span><h4>Rapid progress</h4><p>Track my Chess.com Rapid rating over my latest 50 rated games.</p></div></div>
      {loading&&<div className="fpl-loading"><LoaderCircle size={18} className="fpl-spin"/> Loading your Chess.com history…</div>}
      {error&&!loading&&<div className="fpl-error">{error} <button type="button" onClick={()=>{setData(null);setRetry(value=>value+1);}}>Try again</button></div>}
      {data&&!loading&&<>
        <RapidRatingChart data={data}/>
        <div className="fpl-panel-footer"><span>Chess.com public data · may lag by up to 12 hours</span><a href={PROFILE_URL} target="_blank" rel="noreferrer">View my Chess.com profile <ArrowUpRight size={14}/></a></div>
      </>}
    </section>}
  </div>;
}
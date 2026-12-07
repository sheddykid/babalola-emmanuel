"use client";

import {useEffect,useState} from "react";
import {ArrowUpRight,ChevronDown,LoaderCircle,TrendingUp} from "lucide-react";

type RatingPoint={date:number;rating:number;opponent:string;result:string};
type TimeControl={currentRating:number|null;games:RatingPoint[]};
type ChessData={blitz:TimeControl;bullet:TimeControl;updatedAt:string};
const PROFILE_URL="https://www.chess.com/member/sheddykid";
const formatRating=(value:number)=>new Intl.NumberFormat("en-GB").format(value);
const formatDate=(value:number)=>new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric"}).format(new Date(value*1000));

function RatingChart({title,data}:{title:string;data:TimeControl}) {
  const width=720,height=230,left=54,right=18,top=20,bottom=38;
  const values=data.games.map(game=>game.rating);
  const min=values.length?Math.max(0,Math.floor((Math.min(...values)-50)/50)*50):0;
  const max=values.length?Math.ceil((Math.max(...values)+50)/50)*50:100;
  const span=Math.max(100,max-min);
  const x=(index:number)=>left+(data.games.length<=1?0:index/(data.games.length-1))*(width-left-right);
  const y=(rating:number)=>top+(1-(rating-min)/span)*(height-top-bottom);
  const path=data.games.map((game,index)=>(index===0?"M":"L")+" "+x(index)+" "+y(game.rating)).join(" ");
  const grid=[0,1,2,3].map(step=>min+span*step/3);
  return <section className="chess-rating-card">
    <div className="chess-rating-heading"><div><span>{title} rating</span><strong>{data.currentRating!==null?formatRating(data.currentRating):"—"}</strong></div><span>{data.games.length} games plotted</span></div>
    {data.games.length===0?<p className="chess-empty">No rated {title.toLowerCase()} games were found in the recent archive.</p>:<>
      <div className="fpl-chart-wrap"><svg className="fpl-chart" viewBox={"0 0 "+width+" "+height} role="img" aria-label={title+" rating over recent games"}>
        {grid.map((rating,index)=><g key={index}><line x1={left} x2={width-right} y1={y(rating)} y2={y(rating)} stroke="#e7e9e5" strokeDasharray="3 5"/><text x={left-10} y={y(rating)+4} textAnchor="end" fill="#858982" fontSize="11">{Math.round(rating)}</text></g>)}
        <path d={path} fill="none" stroke="#345b50" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        {data.games.map((game,index)=><g key={game.date+"-"+index}><circle cx={x(index)} cy={y(game.rating)} r="4" fill="#345b50" stroke="#fafaf8" strokeWidth="2"><title>{formatDate(game.date)+"\nRating: "+formatRating(game.rating)+"\n"+game.result+" vs "+game.opponent}</title></circle></g>)}
        <text x={left} y={height-10} fill="#858982" fontSize="11">{formatDate(data.games[0].date)}</text>
        <text x={width-right} y={height-10} textAnchor="end" fill="#858982" fontSize="11">{formatDate(data.games[data.games.length-1].date)}</text>
      </svg></div>
      <p className="chess-chart-note">Each point shows your rating after a rated game. Hover over a point for details.</p>
    </>}
  </section>;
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
      <div className="fpl-panel-heading"><div><span className="fpl-eyebrow"><TrendingUp size={13}/> Rating history</span><h4>Blitz & Bullet progress</h4><p>Separate rating trends for each time control.</p></div></div>
      {loading&&<div className="fpl-loading"><LoaderCircle size={18} className="fpl-spin"/> Loading your Chess.com history…</div>}
      {error&&!loading&&<div className="fpl-error">{error} <button type="button" onClick={()=>{setData(null);setRetry(value=>value+1);}}>Try again</button></div>}
      {data&&!loading&&<>
        <div className="chess-rating-grid"><RatingChart title="Blitz" data={data.blitz}/><RatingChart title="Bullet" data={data.bullet}/></div>
        <div className="fpl-panel-footer"><span>Chess.com public data · may lag by up to 12 hours</span><a href={PROFILE_URL} target="_blank" rel="noreferrer">View my Chess.com profile <ArrowUpRight size={14}/></a></div>
      </>}
    </section>}
  </div>;
}

import {NextResponse} from "next/server";

export const revalidate = 0;
const ENTRY_ID = 2451350;
const API = "https://fantasy.premierleague.com/api";
const OVERALL_LEAGUE_ID = 314;
const NIGERIA_LEAGUE_ID = 177;
const PAGE_SIZE = 50;

type FplGameweek = {event:number;points:number;total_points:number;overall_rank:number};
type FplEvent = {id:number;is_current:boolean};
type FplChartWeek = {gameweek:number;overallRank:number;previousRank:number|null;points:number;totalPoints:number;isCurrent?:boolean};
type LeagueStanding = {entry:number;rank:number;last_rank:number};
type ClassicLeague = {id:number;name?:string;rank?:number|null;entry_rank?:number|null;entry_last_rank?:number|null};
type RankResult = {rank:number|null;change:number|null};

async function findStanding(leagueId:number,entryId:number,pageHint:number,headers:Record<string,string>):Promise<RankResult>{
  const pagesToCheck=Array.from(new Set([
    pageHint,
    ...Array.from({length:25},(_,i)=>pageHint-(i+1)),
    ...Array.from({length:25},(_,i)=>pageHint+(i+1))
  ].filter(page=>page>0)));
  // Small batches avoid sending dozens of standings requests to FPL simultaneously.
  for(let start=0;start<pagesToCheck.length;start+=3){
    const pages=pagesToCheck.slice(start,start+3);
    const results=await Promise.all(pages.map(async page=>{
      try{
        const response=await fetch(API+"/leagues-classic/"+leagueId+"/standings/?page_standings="+page,{headers,cache:"no-store"});
        if(!response.ok)return undefined;
        const standings=await response.json();
        return (standings.standings?.results??[]).find((row:LeagueStanding)=>row.entry===entryId) as LeagueStanding|undefined;
      }catch{return undefined;}
    }));
    const standing=results.find(Boolean);
    if(standing)return {rank:standing.rank??null,change:typeof standing.last_rank==="number"&&standing.last_rank>0?standing.last_rank-standing.rank:null};
  }
  return {rank:null,change:null};
}

export async function GET() {
  try {
    const headers={"User-Agent":"BabalolaEmmanuelPersonalWebsite/1.0","Accept":"application/json"};
    const [historyResponse,entryResponse,eventsResponse]=await Promise.all([
      fetch(API+"/entry/"+ENTRY_ID+"/history/",{headers,cache:"no-store"}),
      fetch(API+"/entry/"+ENTRY_ID+"/",{headers,cache:"no-store"}),
      fetch(API+"/bootstrap-static/",{headers,cache:"no-store"}),
    ]);
    if(!historyResponse.ok||!entryResponse.ok||!eventsResponse.ok)return NextResponse.json({error:"FPL data is temporarily unavailable."},{status:502});
    const [history,entry,bootstrap]=await Promise.all([historyResponse.json(),entryResponse.json(),eventsResponse.json()]);
    const current=(history.current as FplGameweek[]).filter(week=>week.overall_rank>0);
    const previousGameweek=current.length>1?current.at(-2)!:current.at(-1)??null;
    const gameweeks:FplChartWeek[]=current.map((week,index)=>({
      gameweek:week.event,
      overallRank:week.overall_rank,
      previousRank:current[index-1]?.overall_rank??null,
      points:week.points,
      totalPoints:week.total_points,
    }));
    const activeGameweek=(bootstrap.events as FplEvent[]).find(event=>event.is_current);
    if(activeGameweek&&typeof entry.summary_overall_rank==="number"&&entry.summary_overall_rank>0){
      const previousRank=gameweeks.filter(week=>week.gameweek<activeGameweek.id).at(-1)?.overallRank??null;
      const liveGameweek={
        gameweek:activeGameweek.id,
        overallRank:entry.summary_overall_rank,
        previousRank,
        points:entry.summary_event_points??0,
        totalPoints:entry.summary_overall_points??0,
        isCurrent:true,
      };
      const activeIndex=gameweeks.findIndex(week=>week.gameweek===activeGameweek.id);
      if(activeIndex>=0)gameweeks[activeIndex]=liveGameweek;
      else gameweeks.push(liveGameweek);
    }
    const overallRankHint=Number(entry.summary_overall_rank??previousGameweek?.overall_rank??1);
    const overallPage=Math.max(1,Math.ceil(overallRankHint/PAGE_SIZE));
    const classicLeagues=(entry.leagues?.classic??[]) as ClassicLeague[];
    const nigeriaLeague=classicLeagues.find(league=>league.id===NIGERIA_LEAGUE_ID||/nigeria/i.test(league.name??""));
    const nigeriaRank=[nigeriaLeague?.entry_rank,nigeriaLeague?.rank,nigeriaLeague?.entry_last_rank]
      .find((rank):rank is number=>typeof rank==="number"&&rank>0)??null;
    const nigeriaRankChange=typeof nigeriaLeague?.entry_rank==="number"&&nigeriaLeague.entry_rank>0&&typeof nigeriaLeague.entry_last_rank==="number"&&nigeriaLeague.entry_last_rank>0
      ?nigeriaLeague.entry_last_rank-nigeriaLeague.entry_rank
      :null;
    const overallStanding=await findStanding(OVERALL_LEAGUE_ID,ENTRY_ID,overallPage,headers);
    const overallRank=overallStanding.rank??(entry.summary_overall_rank??null);
    return NextResponse.json({
      manager:entry.player_first_name&&entry.player_last_name?entry.player_first_name+" "+entry.player_last_name:"FPL manager",
      overallRank,
      previousGameweekRank:previousGameweek?.overall_rank??null,
      previousGameweek:previousGameweek?.event??null,
      nigeriaRank,
      nigeriaRankChange,
      totalPoints:entry.summary_overall_points??previousGameweek?.total_points??null,
      gameweeks,
      updatedAt:new Date().toISOString(),
    },{headers:{"Cache-Control":"no-store, no-cache, must-revalidate","CDN-Cache-Control":"no-store","Vercel-CDN-Cache-Control":"no-store"}});
  }catch{
    return NextResponse.json({error:"Unable to load FPL history right now."},{status:502});
  }
}
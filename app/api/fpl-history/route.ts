import {NextResponse} from "next/server";

export const revalidate = 0;
const ENTRY_ID = 2451350;
const API = "https://fantasy.premierleague.com/api";
const OVERALL_LEAGUE_ID = 314;
const NIGERIA_LEAGUE_ID = 177;
const NIGERIA_RANK_PAGE_HINT = 119;
const PAGE_SIZE = 50;

type FplGameweek = {event:number;points:number;total_points:number;overall_rank:number};
type ClassicLeague = {id:number;name:string;league_type?:string;rank:number|string|null};
type LeagueStanding = {entry:number;rank:number;last_rank:number};
type RankResult = {rank:number|null;change:number|null};

async function findStanding(leagueId:number,entryId:number,pageHint:number,headers:Record<string,string>):Promise<RankResult>{
  for(let offset=0;offset<=2;offset++){
    const pages=offset===0?[pageHint]:[pageHint-offset,pageHint+offset].filter(page=>page>0);
    const results=await Promise.all(pages.map(async page=>{
      const response=await fetch(API+"/leagues-classic/"+leagueId+"/standings/?page_standings="+page,{headers,cache:"no-store"});
      if(!response.ok)return undefined;
      const standings=await response.json();
      return (standings.standings?.results??[]).find((row:LeagueStanding)=>row.entry===entryId) as LeagueStanding|undefined;
    }));
    const standing=results.find(Boolean);
    if(standing)return {rank:standing.rank??null,change:typeof standing.last_rank==="number"&&standing.last_rank>0?standing.last_rank-standing.rank:null};
  }
  return {rank:null,change:null};
}

export async function GET() {
  try {
    const headers={"User-Agent":"BabalolaEmmanuelPersonalWebsite/1.0","Accept":"application/json"};
    const [historyResponse,entryResponse]=await Promise.all([
      fetch(API+"/entry/"+ENTRY_ID+"/history/",{headers,cache:"no-store"}),
      fetch(API+"/entry/"+ENTRY_ID+"/",{headers,cache:"no-store"}),
    ]);
    if(!historyResponse.ok||!entryResponse.ok)return NextResponse.json({error:"FPL data is temporarily unavailable."},{status:502});
    const [history,entry]=await Promise.all([historyResponse.json(),entryResponse.json()]);
    const current=(history.current as FplGameweek[]).filter(week=>week.overall_rank>0);
    const countryLeagues=(entry.leagues?.classic??[]) as ClassicLeague[];
    const countryLeague=countryLeagues.find(league=>league.id===NIGERIA_LEAGUE_ID)
      ??countryLeagues.find(league=>league.name.toLowerCase()==="nigeria");
    const overallRankHint=Number(entry.summary_overall_rank??current.at(-1)?.overall_rank??1);
    const overallPage=Math.max(1,Math.ceil(overallRankHint/PAGE_SIZE));
    const [overallStanding,nigeriaStanding]=await Promise.all([
      findStanding(OVERALL_LEAGUE_ID,ENTRY_ID,overallPage,headers),
      countryLeague?findStanding(countryLeague.id,ENTRY_ID,NIGERIA_RANK_PAGE_HINT,headers):Promise.resolve({rank:null,change:null}),
    ]);
    const overallRank=overallStanding.rank??(entry.summary_overall_rank??current.at(-1)?.overall_rank??null);
    const overallRankChange=overallStanding.change??(current.length>0&&overallRank!==null?current[current.length-1].overall_rank-overallRank:null);
    return NextResponse.json({
      manager:entry.player_first_name&&entry.player_last_name?entry.player_first_name+" "+entry.player_last_name:"FPL manager",
      overallRank,
      overallRankChange,
      nigeriaRank:nigeriaStanding.rank,
      nigeriaRankChange:nigeriaStanding.change,
      totalPoints:entry.summary_overall_points??current.at(-1)?.total_points??null,
      gameweeks:current.map(week=>({gameweek:week.event,overallRank:week.overall_rank,points:week.points,totalPoints:week.total_points})),
      updatedAt:new Date().toISOString(),
    },{headers:{"Cache-Control":"no-store, no-cache, must-revalidate","CDN-Cache-Control":"no-store","Vercel-CDN-Cache-Control":"no-store"}});
  }catch{
    return NextResponse.json({error:"Unable to load FPL history right now."},{status:502});
  }
}

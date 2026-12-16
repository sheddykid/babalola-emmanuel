import {NextResponse} from "next/server";

export const revalidate = 0;
const ENTRY_ID = 2451350;
const API = "https://fantasy.premierleague.com/api";
const OVERALL_LEAGUE_ID = 314;
const PAGE_SIZE = 50;

type FplGameweek = {event:number;points:number;total_points:number;overall_rank:number};
type LeagueStanding = {entry:number;rank:number;last_rank:number};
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
    const [historyResponse,entryResponse]=await Promise.all([
      fetch(API+"/entry/"+ENTRY_ID+"/history/",{headers,cache:"no-store"}),
      fetch(API+"/entry/"+ENTRY_ID+"/",{headers,cache:"no-store"}),
    ]);
    if(!historyResponse.ok||!entryResponse.ok)return NextResponse.json({error:"FPL data is temporarily unavailable."},{status:502});
    const [history,entry]=await Promise.all([historyResponse.json(),entryResponse.json()]);
    const current=(history.current as FplGameweek[]).filter(week=>week.overall_rank>0);
    const previousGameweek=current.length>1?current.at(-2)!:current.at(-1)??null;
    const overallRankHint=Number(entry.summary_overall_rank??previousGameweek?.overall_rank??1);
    const overallPage=Math.max(1,Math.ceil(overallRankHint/PAGE_SIZE));
    const countryLeagues=(entry.leagues?.classic??[]) as {id:number;name?:string;league_type?:string;rank:number|string|null}[];
    // FPL marks the manager's country league with league_type "c".
    // The league name is not consistently equal to player_region_name, so do not filter by name.
    const countryLeague=countryLeagues.find(league=>league.league_type==="c")
      ??countryLeagues.find(league=>(league.name??"").toLowerCase().includes("nigeria"));
    let nigeriaRank:number|null=null;
    let nigeriaRankChange:number|null=null;
    if(countryLeague){
      const listedRank=Number(countryLeague.rank);
      if(Number.isFinite(listedRank)&&listedRank>0)nigeriaRank=listedRank;
      if(nigeriaRank!==null){
        const nigeriaPage=Math.max(1,Math.ceil(nigeriaRank/PAGE_SIZE));
        try{
          const response=await fetch(API+"/leagues-classic/"+countryLeague.id+"/standings/?page_standings="+nigeriaPage,{headers,cache:"no-store"});
          if(response.ok){
            const standings=await response.json();
            const standing=(standings.standings?.results??[]).find((row:LeagueStanding)=>row.entry===ENTRY_ID);
            if(standing){
              nigeriaRank=standing.rank??nigeriaRank;
              nigeriaRankChange=typeof standing.last_rank==="number"&&standing.last_rank>0?standing.last_rank-standing.rank:null;
            }
          }
        }catch{}
      }
    }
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
      gameweeks:current.map(week=>({gameweek:week.event,overallRank:week.overall_rank,points:week.points,totalPoints:week.total_points})),
      updatedAt:new Date().toISOString(),
    },{headers:{"Cache-Control":"no-store, no-cache, must-revalidate","CDN-Cache-Control":"no-store","Vercel-CDN-Cache-Control":"no-store"}});
  }catch{
    return NextResponse.json({error:"Unable to load FPL history right now."},{status:502});
  }
}
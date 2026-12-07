import {NextResponse} from "next/server";

export const revalidate = 3600;
const ENTRY_ID = 2451350;
const API = "https://fantasy.premierleague.com/api";

type FplGameweek = {event:number;points:number;total_points:number;overall_rank:number};
type ClassicLeague = {id:number;name:string;league_type?:string;rank:number|string|null};
const NIGERIA_LEAGUE_ID = 177;
type LeagueStanding = {entry:number;rank:number;last_rank:number};

export async function GET() {
  try {
    const headers = {"User-Agent":"BabalolaEmmanuelPersonalWebsite/1.0","Accept":"application/json"};
    const [historyResponse,entryResponse] = await Promise.all([
      fetch(API+"/entry/"+ENTRY_ID+"/history/",{headers,next:{revalidate:3600}}),
      fetch(API+"/entry/"+ENTRY_ID+"/",{headers,next:{revalidate:3600}}),
    ]);
    if (!historyResponse.ok || !entryResponse.ok) return NextResponse.json({error:"FPL data is temporarily unavailable."},{status:502});
    const [history,entry] = await Promise.all([historyResponse.json(),entryResponse.json()]);
    const current = (history.current as FplGameweek[]).filter((week)=>week.overall_rank>0);
    const regionName = String(entry.player_region_name ?? "Nigeria");
    const countryLeagues = (entry.leagues?.classic ?? []) as ClassicLeague[];
    const countryLeague = countryLeagues.find((league)=>league.id===NIGERIA_LEAGUE_ID)
      ?? countryLeagues.find((league)=>league.name.toLowerCase().includes(regionName.toLowerCase()))
      ?? countryLeagues.find((league)=>league.name.toLowerCase().includes("nigeria"));
    let nigeriaRank:number|null = countryLeague?.rank ? Number(countryLeague.rank) : null;
    let nigeriaRankChange:number|null = null;
    if (countryLeague && nigeriaRank && Number.isFinite(nigeriaRank)) {
      const page = Math.max(1,Math.ceil(nigeriaRank/50));
      const standingsResponse = await fetch(API+"/leagues-classic/"+countryLeague.id+"/standings/?page_standings="+page,{headers,next:{revalidate:3600}});
      if (standingsResponse.ok) {
        const standings = await standingsResponse.json();
        const ownStanding = (standings.standings?.results ?? []).find((row:LeagueStanding)=>row.entry===ENTRY_ID);
        if (ownStanding) {
          nigeriaRank = ownStanding.rank;
          if (ownStanding.last_rank > 0) nigeriaRankChange = ownStanding.last_rank-ownStanding.rank;
        }
      }
    }
    return NextResponse.json({
      manager:entry.player_first_name && entry.player_last_name ? entry.player_first_name+" "+entry.player_last_name : "FPL manager",
      overallRank:entry.summary_overall_rank ?? current.at(-1)?.overall_rank ?? null,
      nigeriaRank,
      nigeriaRankChange,
      totalPoints:entry.summary_overall_points ?? current.at(-1)?.total_points ?? null,
      gameweeks:current.map((week)=>({gameweek:week.event,overallRank:week.overall_rank,points:week.points,totalPoints:week.total_points})),
      updatedAt:new Date().toISOString(),
    },{headers:{"Cache-Control":"public, s-maxage=3600, stale-while-revalidate=86400"}});
  } catch {
    return NextResponse.json({error:"Unable to load FPL history right now."},{status:502});
  }
}

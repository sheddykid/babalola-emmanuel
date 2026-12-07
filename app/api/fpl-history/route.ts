import {NextResponse} from "next/server";

export const revalidate = 3600;
const ENTRY_ID = 2451350;
const API = "https://fantasy.premierleague.com/api";

type FplGameweek = {event:number;points:number;total_points:number;overall_rank:number};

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
    return NextResponse.json({
      manager:entry.player_first_name && entry.player_last_name ? entry.player_first_name+" "+entry.player_last_name : "FPL manager",
      overallRank:entry.summary_overall_rank ?? current.at(-1)?.overall_rank ?? null,
      totalPoints:entry.summary_overall_points ?? current.at(-1)?.total_points ?? null,
      gameweeks:current.map((week)=>({gameweek:week.event,overallRank:week.overall_rank,points:week.points,totalPoints:week.total_points})),
      updatedAt:new Date().toISOString(),
    },{headers:{"Cache-Control":"public, s-maxage=3600, stale-while-revalidate=86400"}});
  } catch {
    return NextResponse.json({error:"Unable to load FPL history right now."},{status:502});
  }
}

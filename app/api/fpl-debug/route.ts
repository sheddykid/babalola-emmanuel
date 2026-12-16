import {NextResponse} from "next/server";

export const revalidate=0;
const API="https://fantasy.premierleague.com/api";
const ENTRY_ID=2451350;
const NIGERIA_LEAGUE_ID=177;

export async function GET(){
  const headers={"User-Agent":"BabalolaEmmanuelPersonalWebsite/1.0","Accept":"application/json"};
  try{
    const [entryResponse,historyResponse]=await Promise.all([
      fetch(API+"/entry/"+ENTRY_ID+"/",{headers,cache:"no-store"}),
      fetch(API+"/entry/"+ENTRY_ID+"/history/",{headers,cache:"no-store"})
    ]);
    if(!entryResponse.ok||!historyResponse.ok)return NextResponse.json({entryStatus:entryResponse.status,historyStatus:historyResponse.status},{status:502});
    const [entry,history]=await Promise.all([entryResponse.json(),historyResponse.json()]);
    const leagues=(entry.leagues?.classic??[]).map((l:any)=>({id:l.id,name:l.name,rank:l.rank,league_type:l.league_type}));
    const pages=[225,230,235,236,237,238,239,240,241,242,245,250];
    const pageResults=await Promise.all(pages.map(async page=>{
      try{
        const response=await fetch(API+"/leagues-classic/"+NIGERIA_LEAGUE_ID+"/standings/?page_standings="+page,{headers,cache:"no-store"});
        if(!response.ok)return {page,status:response.status};
        const data=await response.json();
        const rows=data.standings?.results??[];
        const match=rows.find((r:any)=>r.entry===ENTRY_ID);
        return {page,status:response.status,league:data.league?.name,leagueId:data.league?.id,hasNext:data.standings?.has_next,hasPrevious:data.standings?.has_previous,totalPlayers:data.league?.number_of_entries,firstRank:rows[0]?.rank,lastRank:rows.at(-1)?.rank,match:match?{rank:match.rank,last_rank:match.last_rank,entry:match.entry}:null};
      }catch(error){return {page,error:String(error)};}
    }));
    return NextResponse.json({
      entryStatus:entryResponse.status,
      manager:entry.player_first_name+" "+entry.player_last_name,
      region:entry.player_region_name,
      entryLeagues:leagues,
      historyLatest:history.current?.at(-1),
      nigeriaLeague177Pages:pageResults
    },{headers:{"Cache-Control":"no-store"}});
  }catch(error){return NextResponse.json({error:String(error)},{status:502});}
}
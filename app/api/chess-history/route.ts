import {NextResponse} from "next/server";

export const revalidate = 43200;
const USERNAME = "sheddykid";
const API = "https://api.chess.com/pub";
const CACHE_SECONDS = 43200;

type ChessGame = {
  end_time:number;
  time_class:string;
  rated:boolean;
  white:{username:string;rating:number};
  black:{username:string;rating:number};
};
type RatingPoint = {date:number;rating:number;opponent:string;result:string};
type Stats = {
  chess_blitz?:{last?:{rating?:number}};
  chess_bullet?:{last?:{rating?:number}};
};

export async function GET() {
  try {
    const headers = {
      "User-Agent":"BabalolaEmmanuelPersonalWebsite/1.0 (https://babalola-emmanuel-sheddykid.vercel.app)",
      "Accept":"application/json",
    };
    const [statsResponse,archivesResponse] = await Promise.all([
      fetch(API+"/player/"+USERNAME+"/stats",{headers,next:{revalidate:CACHE_SECONDS}}),
      fetch(API+"/player/"+USERNAME+"/games/archives",{headers,next:{revalidate:CACHE_SECONDS}}),
    ]);
    if (!statsResponse.ok || !archivesResponse.ok) {
      return NextResponse.json({error:"Chess.com data is temporarily unavailable."},{status:502});
    }
    const [stats,archiveData] = await Promise.all([statsResponse.json() as Promise<Stats>,archivesResponse.json()]);
    const archives = (archiveData.archives as string[] ?? []).slice(-12);
    const games:ChessGame[] = [];
    // Chess.com recommends serial archive requests to avoid rate limiting.
    for (const url of archives) {
      const response = await fetch(url,{headers,next:{revalidate:CACHE_SECONDS}});
      if (!response.ok) continue;
      const month = await response.json();
      games.push(...((month.games ?? []) as ChessGame[]));
    }
    const ownName = USERNAME.toLowerCase();
    const points = {blitz:[] as RatingPoint[],bullet:[] as RatingPoint[]};
    for (const game of games) {
      if (!game.rated || (game.time_class!=="blitz" && game.time_class!=="bullet")) continue;
      const isWhite = game.white.username.toLowerCase()===ownName;
      const own = isWhite ? game.white : game.black;
      const opponent = isWhite ? game.black : game.white;
      const resultCode = own === game.white ? game.white.username : game.black.username;
      const result = (isWhite ? game.white.result : game.black.result) ?? "";
      const opponentResult = (isWhite ? game.black.result : game.white.result) ?? "";
      const outcome = result==="win" ? "Win" : result==="agreed" || result==="repetition" || result==="stalemate" || result==="insufficient" ? "Draw" : opponentResult==="win" ? "Loss" : result==="checkmated" || result==="timeout" || result==="resigned" ? "Loss" : "Game";
      points[game.time_class as "blitz"|"bullet"].push({
        date:game.end_time,
        rating:own.rating,
        opponent:opponent.username,
        result:outcome,
      });
    }
    for (const type of ["blitz","bullet"] as const) {
      points[type].sort((a,b)=>a.date-b.date);
      points[type]=points[type].slice(-120);
    }
    return NextResponse.json({
      blitz:{currentRating:stats.chess_blitz?.last?.rating ?? null,games:points.blitz},
      bullet:{currentRating:stats.chess_bullet?.last?.rating ?? null,games:points.bullet},
      updatedAt:new Date().toISOString(),
    },{headers:{"Cache-Control":"public, s-maxage="+CACHE_SECONDS+", stale-while-revalidate=86400"}});
  } catch {
    return NextResponse.json({error:"Unable to load Chess.com rating history right now."},{status:502});
  }
}

import type {Metadata} from "next";
import FplTrend from "./fpl-trend";
import ChessTrend from "./chess-trend";

export const metadata:Metadata={title:"Beyond Technology",description:"A look at Babalola Emmanuel’s interests beyond engineering, including chess, football, Fantasy Premier League, music and technology.",alternates:{canonical:"/interests"}};

export default function Interests(){
 return <>
  <section className="page-hero">
   <div className="kicker">Beyond the technical</div>
   <h1 className="page-title">A broader<br/>perspective.</h1>
   <p className="page-lead">Technology is a big part of what I do, but it is not all I am interested in. Football, music, entertainment and chess give me other ways to stay curious, switch off and enjoy learning.</p>
  </section>

  <section className="content-block">
   <h3>01 / Chess</h3>
   <div>
    <p>I play Blitz and Bullet chess on Chess.com. I enjoy the mix of planning, patience and quick decision-making that comes with each time control.</p>
    <ChessTrend/>
   </div>
  </section>

  <section className="content-block">
   <h3>02 / Sports & fantasy football</h3>
   <div>
    <p>I follow the Premier League and support Chelsea. Beyond watching the matches, I enjoy the wider conversations, rivalries and competition around football. I also play Fantasy Premier League, where every gameweek gives me another chance to test my decisions and track my progress.</p>
    <FplTrend/>
   </div>
  </section>

  <section className="content-block">
   <h3>03 / Music</h3>
   <div>
    <p>My listening leans towards Afrobeats and rap. Some of the artists in my rotation include Asake, Olamide, DaniLeigh, BNXN and Eminem.</p>
    <div className="tags"><span>Afrobeats</span><span>Rap</span><span>Asake</span><span>Olamide</span><span>DaniLeigh</span><span>BNXN</span><span>Eminem</span></div>
   </div>
  </section>

  <section className="content-block">
   <h3>04 / Tech entertainment</h3>
   <div>
    <p>I enjoy keeping up with tech entertainment and the content, stories and conversations surrounding technology. It is another way I stay connected to what is happening across the tech world outside my own projects.</p>
   </div>
  </section>
 </>
}

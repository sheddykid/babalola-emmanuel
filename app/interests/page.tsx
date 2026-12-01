import type {Metadata} from "next";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";

export const metadata:Metadata={title:"Beyond Technology"};

export default function Interests(){
 return <>
  <section className="page-hero">
   <div className="kicker">Beyond the technical</div>
   <h1 className="page-title">A broader<br/>perspective.</h1>
   <p className="page-lead">Technology is a big part of what I do, but it is not all I am interested in. Football, music, entertainment and chess give me other ways to stay curious, switch off and enjoy learning.</p>
  </section>

  <section className="content-block">
   <h3>01 / Sports & fantasy football</h3>
   <div>
    <p>Football is one of the things I enjoy following — from the matches and the competition to the conversations around the game. I also play Fantasy Premier League, where every gameweek brings another chance to test my choices.</p>
    <Link className="project-visit-button compact-action" href="https://fantasy.premierleague.com/en/entry/2451350/event/12" target="_blank" rel="noreferrer">
     <span>View my fantasy team</span><span className="project-visit-icon"><ArrowUpRight size={16}/></span>
    </Link>
   </div>
  </section>

  <section className="content-block">
   <h3>02 / Music</h3>
   <div>
    <p>My listening leans towards Afrobeats and rap. Some of the artists in my rotation include Asake, Olamide, DaniLeigh, BNXN and Eminem.</p>
    <div className="tags"><span>Afrobeats</span><span>Rap</span><span>Asake</span><span>Olamide</span><span>DaniLeigh</span><span>BNXN</span><span>Eminem</span></div>
   </div>
  </section>

  <section className="content-block">
   <h3>03 / Tech entertainment</h3>
   <div>
    <p>I enjoy keeping up with tech entertainment and the content, stories and conversations surrounding technology. It is another way I stay connected to what is happening across the tech world outside my own projects.</p>
   </div>
  </section>

  <section className="content-block">
   <h3>04 / Chess</h3>
   <div>
    <p>I also play chess. I enjoy the mix of planning, patience and problem-solving that comes with thinking a few moves ahead.</p>
    <Link className="project-visit-button compact-action" href="https://www.chess.com/member/sheddykid" target="_blank" rel="noreferrer">
     <span>Find me on Chess.com</span><span className="project-visit-icon"><ArrowUpRight size={16}/></span>
    </Link>
   </div>
  </section>
 </>
}

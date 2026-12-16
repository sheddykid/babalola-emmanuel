import type {Metadata} from "next";
import {ArrowUpRight,Mail,Github,Linkedin,Instagram,Twitter,Trophy,Brain} from "lucide-react";
export const metadata:Metadata={title:"Contact",description:"Get in touch with Babalola Emmanuel about opportunities, collaborations, projects or professional connections.",alternates:{canonical:"/contact"}};
const emails=[
  {name:"Work email",url:"mailto:e.timilehinbabalola@gmail.com"},
  {name:"Personal email",url:"mailto:babulabosman@gmail.com"}
];
const links=[
  {name:"GitHub",url:"https://github.com/sheddykid",Icon:Github,handle:"github.com/sheddykid"},
  {name:"LinkedIn",url:"https://www.linkedin.com/in/babalola-emmanuel-89a0b330b/",Icon:Linkedin,handle:"Babalola Emmanuel"},
  {name:"Instagram",url:"https://www.instagram.com/babular.boss/",Icon:Instagram,handle:"@babular.boss"},
  {name:"X",url:"https://x.com/sheddykid",Icon:Twitter,handle:"@sheddykid"},
  {name:"ORCID",url:"https://orcid.org/0009-0002-7707-5994",handle:"0009-0002-7707-5994"},
  {name:"Fantasy Premier League",url:"https://fantasy.premierleague.com/en/entry/2451350/event/12",Icon:Trophy,handle:"View my FPL team"},
  {name:"Chess.com",url:"https://www.chess.com/member/babularboss",Icon:Brain,handle:"@babularboss"}
];
export default function Contact(){return <>
  <section className="page-hero">
    <div className="kicker">Contact & connect</div>
    <h1 className="page-title">Let’s start<br/>a conversation.</h1>
    <p className="page-lead">For opportunities, collaborations, questions or simply to connect, you can find me on these platforms or use one of the email options below.</p>
  </section>
  <div className="content-block contact-social-block">
    <h3>Find me online</h3>
    <div className="social-list">
      {links.map(({name,url,Icon,handle})=><a className="social-link" href={url} target="_blank" rel="noreferrer" key={name}>
        <span className="social-logo">{Icon?<Icon size={19}/>:<span className="orcid-mark">iD</span>}</span>
        <span className="social-copy"><strong>{name}</strong><small>{handle}</small></span>
        <span className="social-arrow"><ArrowUpRight size={16}/></span>
      </a>)}
    </div>
  </div>
  <div className="content-block contact-email-block">
    <h3>Email</h3>
    <div className="contact-email-list">
      {emails.map(({name,url})=><a className="project-visit-button compact-action" href={url} key={name}>
        <span className="action-leading-icon"><Mail size={15}/></span>
        <span>{name}</span>
        <span className="project-visit-icon"><ArrowUpRight size={16}/></span>
      </a>)}
    </div>
  </div>
</>}
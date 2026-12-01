import type {Metadata} from "next";
import {ArrowUpRight,Mail,Github,Linkedin,Instagram,Twitter,Trophy,Brain} from "lucide-react";
export const metadata:Metadata={title:"Contact"};
const links=[
  {name:"GitHub",url:"https://github.com/sheddykid",Icon:Github,handle:"github.com/sheddykid"},
  {name:"LinkedIn",url:"https://www.linkedin.com/in/babalola-emmanuel-89a0b330b/",Icon:Linkedin,handle:"Babalola Emmanuel"},
  {name:"Instagram",url:"https://www.instagram.com/babular.boss/",Icon:Instagram,handle:"@babular.boss"},
  {name:"X",url:"https://x.com/sheddykid",Icon:Twitter,handle:"@sheddykid"},
  {name:"ORCID",url:"https://orcid.org/0009-0002-7707-5994",handle:"0009-0002-7707-5994"},
  {name:"Fantasy Premier League",url:"https://fantasy.premierleague.com/en/entry/2451350/event/12",Icon:Trophy,handle:"View my FPL team"},
  {name:"Chess.com",url:"https://www.chess.com/member/sheddykid",Icon:Brain,handle:"@sheddykid"}
];
export default function Contact(){return <><section className="page-hero"><div className="kicker">Contact & connect</div><h1 className="page-title">Let’s start<br/>a conversation.</h1><p className="page-lead">For opportunities, collaborations, questions or simply to connect, you can reach me through the links below.</p><div className="actions"><a className="project-visit-button" href="mailto:e.timilehinbabalola@gmail.com"><span className="action-leading-icon"><Mail size={16}/></span><span>Send an email</span><span className="project-visit-icon"><ArrowUpRight size={16}/></span></a></div></section><div className="content-block contact-social-block"><h3>Find me online</h3><div className="social-list">{links.map(({name,url,Icon,handle})=><a className="social-link" href={url} target="_blank" rel="noreferrer" key={name}><span className="social-logo">{Icon?<Icon size={19}/>:<span className="orcid-mark">iD</span>}</span><span className="social-copy"><strong>{name}</strong><small>{handle}</small></span><span className="social-arrow"><ArrowUpRight size={16}/></span></a>)}</div></div><div className="content-block"><h3>Email</h3><div><a className="project-visit-button compact-action" href="mailto:e.timilehinbabalola@gmail.com"><span>e.timilehinbabalola@gmail.com</span><span className="project-visit-icon"><ArrowUpRight size={16}/></span></a></div></div></>}
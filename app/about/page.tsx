import type {Metadata} from "next";

export const metadata:Metadata={title:"About"};

export default function About(){
  return <>
    <section className="page-hero">
      <div className="kicker">A little context</div>
      <h1 className="page-title">Curious about<br/>how things work.</h1>
      <p className="page-lead">I’m Babalola Emmanuel, a computer engineering graduate interested in technology, engineering and software development. I’m drawn to the space where practical engineering and software meet.</p>
    </section>

    <div className="content-block">
      <h3>Who I am</h3>
      <div>
        <p className="body-copy">My background in computer engineering has given me a foundation for understanding how hardware and software work together. I’m interested in building useful things, exploring the systems behind them and developing my skills through hands-on projects.</p>
        <p className="body-copy">I see this website as more than a professional profile. It is a place to bring together my education, projects, experiences and the interests that make up a fuller picture of who I am.</p>
      </div>
    </div>

    <div className="content-block">
      <h3>Areas I’m exploring</h3>
      <div>
        <p>Software development · Embedded systems · Internet of Things · Practical engineering · Emerging technology</p>
        <p className="body-copy">These interests connect my computer engineering background with my curiosity about the ways technology can solve everyday problems.</p>
      </div>
    </div>

    <div className="content-block">
      <h3>Practical experience</h3>
      <div>
        <p className="body-copy">My industrial training experiences introduced me to hands-on technical work, including CCTV installation and configuration, solar panel installation and wiring, burglar alarm systems and door lock installation.</p>
        <p className="body-copy">They gave me exposure to the practical side of installing, configuring and working with technology beyond the classroom.</p>
      </div>
    </div>

    <div className="content-block">
      <h3>Beyond technology</h3>
      <div>
        <p className="body-copy">Music, sport and entertainment are important parts of my interests outside engineering. They give this personal website another dimension beyond projects, coursework and technical skills.</p>
      </div>
    </div>

    <div className="content-block">
      <h3>Education</h3>
      <div>
        <h3>B.Eng. Computer Engineering</h3>
        <p>Redeemer’s University · February 2021 – November 2025</p>
      </div>
    </div>
  </>;
}

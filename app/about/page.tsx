import type {Metadata} from "next";

export const metadata:Metadata={title:"About",description:"Learn about Babalola Emmanuel, a computer engineering graduate interested in software development, embedded systems, IoT and practical engineering.",alternates:{canonical:"/about"}};

export default function About(){
  return <>
    <section className="page-hero">
      <div className="kicker">A little context</div>
      <h1 className="page-title">Curious about<br/>how things work.</h1>
      <p className="page-lead">I’m Babalola Emmanuel, a computer engineering graduate interested in the way technology moves between an idea, a working system and something useful in everyday life. My interests sit across software development, embedded systems and practical engineering.</p>
    </section>

    <div className="content-block">
      <h3>Who I am</h3>
      <div>
        <p className="body-copy">I enjoy understanding how things work, figuring out how different parts fit together and learning by building. Computer engineering gave me a foundation in both hardware and software, and my projects have given me ways to explore that overlap in practice.</p>
        <p className="body-copy">I’m interested in more than writing code or assembling components in isolation. I like thinking about the complete system: the problem it is meant to solve, the technology behind it and the experience of using it.</p>
      </div>
    </div>

    <div className="content-block">
      <h3>What I work on</h3>
      <div>
        <p className="body-copy">My work and personal projects have taken me across web applications, chess analysis, photo-geolocation research and an IoT-based household inventory system. They have involved exploring different tools and technologies, learning unfamiliar concepts and working through the practical details that turn an idea into a functioning project.</p>
        <p>Software development · Embedded systems · Internet of Things · Web technologies · Practical engineering</p>
      </div>
    </div>

    <div className="content-block">
      <h3>Learning by doing</h3>
      <div>
        <p className="body-copy">My industrial training introduced me to hands-on technical work, including CCTV installation and configuration, solar panel installation and wiring, burglar alarm systems and door lock installation.</p>
        <p className="body-copy">I have also gained ongoing practical experience in an automotive workshop, helping with everyday computer and software issues, Excel, Wi-Fi configuration, technical equipment and basic workshop tasks. These experiences have helped me see how technology supports work outside a conventional computing environment.</p>
      </div>
    </div>

    <div className="content-block">
      <h3>Beyond technology</h3>
      <div>
        <p className="body-copy">Outside engineering, I follow football and play Fantasy Premier League, enjoy chess, listen to Afrobeats and rap, and keep up with technology and entertainment. These interests are part of the person behind the projects, not just items on a profile.</p>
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

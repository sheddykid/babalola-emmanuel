import type {Metadata} from "next";
import {ArrowUpRight} from "lucide-react";

export const metadata:Metadata={
  title:"Projects",
  description:"Selected software, MCP, IoT and assistive-technology projects by Babalola Emmanuel."
};

const projects=[
  {
    num:"01",
    title:"StockfishVision",
    images:[{src:"/projects/stockfishvision-board.jpg",alt:"StockfishVision chessboard and position analysis interface",caption:"Interactive chessboard and position analysis"},{src:"/projects/stockfishvision-analysis.jpg",alt:"StockfishVision engine analysis and candidate moves",caption:"Engine evaluation and candidate moves"},{src:"/projects/stockfishvision-sidemenu.jpg",alt:"StockfishVision sidebar with Analysis, Openings and Review navigation",caption:"Workspace navigation: Analysis, Openings and Review"}],
    type:"Live web application",
    summary:"A browser-based chess analysis tool combining Stockfish engine evaluation with an interactive chessboard, move suggestions, position editing and screenshot-based position import.",
    challenge:"Analysing a chess position often involves switching between a board, an engine and tools for setting up or importing positions. Screenshot-based positions can also require manual correction before analysis.",
    approach:"StockfishVision brings these workflows together. It evaluates positions with Stockfish, displays the top three candidate moves and an evaluation bar, supports move history and Play vs Stockfish, and can import chess screenshots for review in an editable board before analysis. It also supports FEN and PGN, opening identification and selected checkmate-pattern labels.",
    stack:["HTML","CSS","JavaScript","Stockfish","chess.js","ONNX Runtime Web","Vercel"],
    href:"https://github.com/sheddykid/StockfishVision",
    label:"Read README & view source",
    hostedHref:"https://stockfishvision.vercel.app/",
    hostedLabel:"Open live application"
  },

  {
    num:"02",
    title:"GeoLens MCP",
    images:[],
    type:"Hosted MCP server",
    summary:"A photo-geolocation research server that analyses photographs to identify plausible locations. GeoLens combines embedded image metadata, Gemini visual analysis, OpenStreetMap place data and Wikimedia Commons reference photographs, returning evidence-backed candidates with uncertainty rather than claiming guaranteed exact coordinates.",
    challenge:"A photograph may contain useful location clues in its EXIF metadata and visible surroundings, but those clues can be incomplete, stripped or ambiguous. Identifying a plausible place requires combining different kinds of evidence.",
    approach:"GeoLens provides tools to extract image metadata, identify visible landmarks with Gemini, search for textually relevant Wikimedia Commons reference images, discover places through OpenStreetMap, verify candidate locations and retrieve location details. Its locate_image tool brings the analysis and comparison steps together.",
    stack:["Python","Model Context Protocol (MCP)","Gemini","OpenStreetMap","Wikimedia Commons"],
    href:"https://github.com/sheddykid/geolens-mcp",
    label:"Read README & view source",
    hostedHref:"https://geolens-mcp.vercel.app/api/mcp",
    hostedLabel:"Hosted MCP endpoint"
  },
  {
    num:"03",
    title:"Smart IoT-based Household Inventory Management System",
    images:[{src:"/projects/iot-inventory-enclosure.jpg",alt:"Physical enclosure prototype for the smart household inventory system",caption:"System enclosure prototype"},{src:"/projects/iot-inventory-controller.jpg",alt:"Controller electronics assembly inside the IoT inventory prototype",caption:"Main controller and electronics assembly"},{src:"/projects/iot-inventory-lcd.jpg",alt:"LCD display showing sensor calibration readings",caption:"LCD sensor calibration readings"}],
    type:"Final-year project",
    summary:"A connected system concept for monitoring household inventory in real time, with the goal of making it easier to keep track of items and their quantities.",
    challenge:"Household stock can be difficult to monitor manually, especially when items are stored away or used frequently.",
    approach:"The project combines weight sensors to monitor quantity, RFID to identify items and cloud connectivity to make inventory information accessible remotely.",
    stack:["Internet of Things","Weight sensors","RFID","Cloud connectivity"],
    href:"https://github.com/sheddykid/iot-household-inventory-management",
    label:"Read README & view source"
  },
  {
    num:"04",
    title:"UNI-VERSE",
    images:[{src:"/projects/uni-verse-dashboard.jpg",alt:"UNI-VERSE university learning platform dashboard",caption:"Student learning dashboard"},{src:"/projects/uni-verse-analytics.jpg",alt:"UNI-VERSE platform analytics interface",caption:"Platform analytics and overview"}],
    type:"Live project",
    summary:"A web-based university learning platform that brings academic resources and study tools together in one place.",
    challenge:"Students often have to look across different places for course materials, lecture notes and revision resources.",
    approach:"UNI-VERSE brings together course materials, lecture notes, past questions, quizzes and flashcards, with department-based access and administrative management.",
    stack:["Web development","Education technology","Learning platform"],
    href:"https://uni-verse.site/",
    label:"Visit the live platform"
  },
  {
    num:"05",
    title:"Gesture-based Communication Device",
    images:[],
    type:"In development",
    summary:"An assistive-technology project exploring how hand gestures can be detected and translated into corresponding outputs.",
    challenge:"The project explores an alternative way to communicate simple messages through recognisable hand gestures.",
    approach:"An ESP32 works with motion sensors, including an accelerometer and gyroscope, to detect hand movement and map gestures to outputs.",
    stack:["ESP32","Accelerometer","Gyroscope","Assistive technology"],
    href:"https://github.com/sheddykid",
    label:"Explore my GitHub"
  }
];

export default function Projects(){
  return <>
    <section className="page-hero">
      <div className="kicker">Selected work</div>
      <h1 className="page-title">Ideas, made<br/>tangible.</h1>
      <p className="page-lead">A selection of academic, personal and ongoing projects across software, connected devices and practical technology. Each one reflects a different area I have been exploring.</p>
    </section>
    {projects.map(p=><article className="project-detail" key={p.num}>
      <div className="project-detail-head"><span>{p.num} / PROJECT</span><span>{p.type}</span></div>
      <div className="project-detail-body">
        <h2>{p.title}</h2>
        <p className="project-summary">{p.summary}</p>
        {p.images.length>0 && <div className="project-image-gallery">{p.images.map(image=><figure className="project-image" key={image.src}><img src={image.src} alt={image.alt} loading="lazy"/><figcaption>{image.caption}</figcaption></figure>)}</div>}
        <div className="project-detail-grid">
          <section><h3>The problem space</h3><p>{p.challenge}</p></section>
          <section><h3>Approach</h3><p>{p.approach}</p></section>
        </div>
        <div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
        <div className="project-detail-link">
          <a className="project-visit-button" href={p.href} target="_blank" rel="noreferrer"><span>{p.label}</span><span className="project-visit-icon"><ArrowUpRight size={16}/></span></a>
          {p.hostedHref && <a className="project-visit-button button-light" href={p.hostedHref} target="_blank" rel="noreferrer"><span>{p.hostedLabel}</span><span className="project-visit-icon"><ArrowUpRight size={16}/></span></a>}
        </div>
      </div>
    </article>)}
    <p className="projects-note">Project descriptions focus on the goals and approaches shared here. Specific implementation details and results can be added as each project is documented further.</p>
  </>;
}

import type {Metadata} from "next";
import {ArrowUpRight} from "lucide-react";
import ProjectGallery from "./project-gallery";

export const metadata:Metadata={
  title:"Projects",
  description:"Selected software, MCP, IoT and assistive-technology projects by Babalola Emmanuel.",
  alternates:{canonical:"/projects"}
};

const projects=[
  {
    num:"01",
    title:"StockfishVision",
    images:[{src:"/projects/stockfishvision-board.jpg",alt:"StockfishVision chessboard and position analysis interface",caption:"Interactive chessboard and position analysis"},{src:"/projects/stockfishvision-analysis.jpg",alt:"StockfishVision engine analysis and candidate moves",caption:"Engine evaluation and candidate moves"},{src:"/projects/stockfishvision-sidemenu.jpg",alt:"StockfishVision sidebar with Analysis, Openings and Review navigation",caption:"Workspace navigation: Analysis, Openings and Review"}],
    type:"Live web application",
    summary:"A browser-based chess analysis workspace that combines Stockfish engine evaluation, an interactive board, screenshot-to-position import and tools for studying and editing chess positions.",
    challenge:"Analysing a chess position often involves switching between a board, an engine and tools for setting up or importing positions. Screenshot-based positions can also require manual correction before analysis.",
    approach:"StockfishVision analyses positions with Stockfish 10 and presents the top three candidate moves with board arrows and an evaluation bar. Users can adjust analysis depth, play moves, review move history, switch to Play vs Stockfish, and load sample positions. Screenshot import uses in-browser board and piece recognition, then opens the result in an editor so the user can correct squares and orientation before analysis. It also supports FEN and PGN, Lichess Masters opening lookup, and heuristic labels for selected checkmate patterns. Screenshot recognition is intended for clear, straight-on 2D boards; imported positions should be checked before analysis.",
    stack:["HTML","CSS","JavaScript","Tailwind CSS","Stockfish 10","chess.js","ONNX Runtime Web","FENshot","Lichess Masters","Vercel"],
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
    summary:"A Python-based Model Context Protocol (MCP) server for photo-geolocation research. GeoLens combines image metadata, Gemini visual analysis, OpenStreetMap place data and Wikimedia Commons reference photographs to identify and assess plausible locations, returning evidence-backed candidates with explicit uncertainty rather than claiming guaranteed coordinates.",
    challenge:"A photograph may contain useful location clues in its EXIF metadata and visible surroundings, but those clues can be incomplete, stripped or ambiguous. Identifying a plausible place requires combining different kinds of evidence.",
    approach:"Its tools cover end-to-end image analysis, EXIF and GPS metadata extraction, Gemini landmark identification, text-based Wikimedia Commons reference-image search, OpenStreetMap place discovery and candidate verification, and reverse geocoding. The hosted service uses Streamable HTTP and requires an individually issued API key in the Authorization header. Commons search is text-based rather than pixel-level reverse-image search, so visual matches are supporting evidence, not proof of a location.",
    stack:["Python","Model Context Protocol (MCP)","Gemini","OpenStreetMap","Wikimedia Commons"],
    href:"https://github.com/sheddykid/geolens-mcp",
    label:"Read README & view source",
    hostedHref:"https://github.com/sheddykid/geolens-mcp/blob/main/docs/API_ACCESS.md",
    hostedLabel:"MCP connection instructions"
  },
  {
    num:"03",
    title:"Smart IoT-based Household Inventory Management System",
    images:[{src:"/projects/iot-inventory-enclosure.jpg",alt:"Physical enclosure prototype for the smart household inventory system",caption:"System enclosure prototype"},{src:"/projects/iot-inventory-controller.jpg",alt:"Controller electronics assembly inside the IoT inventory prototype",caption:"Main controller and electronics assembly"},{src:"/projects/iot-inventory-lcd.jpg",alt:"LCD display showing sensor calibration readings",caption:"LCD sensor calibration readings"}],
    type:"Final-year project",
    summary:"A final-year IoT project that monitors household inventory using four load cells, RFID item identification, an ESP32-C6 controller and Wi-Fi-connected cloud logging. It includes a local LCD interface, a web dashboard and low-stock email alerts.",
    challenge:"Household stock can be difficult to monitor manually, especially when items are stored away or used frequently.",
    approach:"An HX711 module reads four 50 kg load cells to track item weight, while an MFRC522 RFID reader identifies tagged items. An ESP32-C6 coordinates the readings and displays local status on a 16×4 LCD. Wi-Fi sends inventory data to ThingSpeak for remote monitoring through a web dashboard, while a Google Apps Script endpoint handles low-stock email alerts. The project documentation reports approximately ±5 g measurement accuracy after calibration.",
    stack:["ESP32-C6","HX711","4 × 50 kg load cells","MFRC522 RFID","16×4 LCD","ThingSpeak","Google Apps Script"],
    href:"https://github.com/sheddykid/iot-household-inventory-management",
    label:"Read README & view source",
    hostedHref:"https://sheddykid.github.io/iot-household-inventory-management/",
    hostedLabel:"Open live inventory dashboard"
  },
  {
    num:"04",
    title:"UNI-VERSE",
    images:[{src:"/projects/uni-verse-dashboard.jpg",alt:"UNI-VERSE university learning platform dashboard",caption:"Student learning dashboard"},{src:"/projects/uni-verse-analytics.jpg",alt:"UNI-VERSE platform analytics interface",caption:"Platform analytics and overview"}],
    type:"Live project",
    summary:"A web-based learning platform built for Covenant University students, bringing department-specific courses, academic resources, revision tools and video tutorials into one place.",
    challenge:"Students often have to look across different places for course materials, lecture notes and revision resources.",
    approach:"Students register and sign in securely, then access active courses assigned to their department, course notes, past questions, quizzes, AI-generated flashcards, uploaded course videos and embedded YouTube tutorials. Administrators have separate tools to create courses, assign them to departments, publish resources and manage course content. The platform uses Supabase for authentication, database and private document storage, Cloudflare R2 for uploaded videos, and serverless APIs for protected operations and AI features. AI note-summary generation is currently paused; quizzes and flashcards remain separate features.",
    stack:["HTML5","CSS3","JavaScript ES modules","Supabase Auth & Postgres","Cloudflare R2","Vercel serverless APIs","Gemini","Groq","OpenRouter"],
    href:"https://uni-verse.site/",
    label:"Open the live platform",
    hostedHref:"https://github.com/sheddykid/uni-verse",
    hostedLabel:"View source on GitHub"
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
  },
  {
    num:"06",
    title:"FPL Cortex",
    images:[
      {src:"/projects/fplcortexoverview.png",alt:"FPL Cortex overview dashboard with Fantasy Premier League team insights",caption:"FPL intelligence overview"},
      {src:"/projects/fplcortexfixturepage.png",alt:"FPL Cortex fixtures and team analysis page",caption:"Fixtures and team analysis"},
      {src:"/projects/fplcortexplayercard.png",alt:"FPL Cortex player analysis card",caption:"Player analysis"},
      {src:"/projects/fplcortexreccomendedtransfer.png",alt:"FPL Cortex recommended transfer analysis",caption:"Transfer recommendations"},
      {src:"/projects/fplcortexsetpiecepage.png.png",alt:"FPL Cortex set-piece takers and tactical roles page",caption:"Set-piece intelligence"},
      {src:"/projects/fplcortexsidebar.png",alt:"FPL Cortex navigation sidebar showing its analytics workspace",caption:"Analytics workspace"}
    ],
    type:"Live web application and MCP server",
    summary:"A Fantasy Premier League analytics platform combining an authenticated manager dashboard, official FPL data, gameweek planning, player and fixture research, transfer analysis, season-performance review, and a 28-tool Model Context Protocol (MCP) server.",
    challenge:"FPL decisions involve more than points and fixtures in isolation. Managers need to bring together player form, availability, tactical roles, opponent history, price movement and squad constraints without treating uncertain information as fact.",
    approach:"FPL Cortex combines an authenticated dashboard with official FPL data ingestion and a dedicated Supabase data schema. Its workspace includes Overview, Gameweek Planner, All Players, Transfer Lab, Fixtures & Teams, Rank & Chips, Injury Watch, Set Pieces, Player Form, Performance Review and a player Watchlist. It tracks gameweek points, bench points, transfer-hit costs and overall-rank movement; actual transfer history includes the official chip used. The planner brings together squad context, fixtures, player form, availability and community evidence, while data-confidence labels make freshness limitations visible. Its MCP endpoint exposes 28 tools for player research, comparisons, fixture and team analysis, transfer evaluation, squad optimization, captain and lineup recommendations, chip strategy and authenticated team data. The platform distinguishes sourced data from heuristic recommendations and documents uncertainty where evidence is unavailable.",
    stack:["TypeScript","Vite","React","Supabase Auth & Postgres","Fantasy Premier League API","Model Context Protocol (MCP)","Vercel"],
    href:"https://github.com/sheddykid/sheddykid-fpl-cortex",
    label:"Read README & view source",
    hostedHref:"https://sheddykid-fpl-cortex.vercel.app/",
    hostedLabel:"Open live application"
  },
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
        {p.images.length>0 && <ProjectGallery images={p.images}/>}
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
    <p className="projects-note">For deeper implementation details, setup instructions and project-specific limitations, see the linked GitHub repositories and documentation.</p>
  </>;
}

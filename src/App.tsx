import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import AlixResidence from "./AlixResidence";
import SunwayArtessa from "./SunwayArtessa";
import "./studio.css";

const projects = [
  { id: "sunway", name: "Sunway Artessa", image: "/media/project1-hero.jpg", description: "Walnut cabinetry, grey marble and a kitchen island at the centre of daily life.", details: [{ image: "/media/project1-detail1.jpg", caption: "Grey marble · kitchen island" }, { image: "/media/project1-detail3.jpg", caption: "Stone edge · upholstered seating" }] },
  { id: "alix", name: "Alix Residence", image: "/media/project2-hero.jpg", description: "Green marble, soft upholstery and a sculptural pendant define the dining room.", details: [{ image: "/media/project2-detail3.jpg", caption: "Green marble · olive upholstery" }, { image: "/media/project2-detail4.jpg", caption: "Circular mirrors · reflected light" }] },
];
function Wordmark() {
  return <span className="studio-wordmark"><strong>SOAP</strong><span>STUDIOS</span></span>;
}
function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7 }}>{children}</motion.div>;
}
function Homepage() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const [linkError,setLinkError]=useState(false);
  return <div className="studio-home">
    <style>{`#client-access{margin:auto;width:min(92vw,490px);padding:clamp(24px,5vw,46px);border:1px solid var(--line);background:#171614;color:var(--paper);border-radius:6px}#client-access::backdrop{background:#000b}#client-access input{display:block;width:100%;background:transparent;border-bottom:1px solid #827e76;padding:12px 0;margin:6px 0 22px;font-size:16px;color:inherit}#client-access button{cursor:pointer}.studio-header nav button,.studio-footer div button{font-size:14px!important;text-align:left}`}</style>
    <dialog id="client-access" aria-labelledby="portal-heading" onClose={e=>{e.currentTarget.querySelector("form")?.reset();setLinkError(false)}}>
      <button type="button" style={{float:"right",color:"inherit",fontSize:14}} onClick={()=> (document.getElementById("client-access") as HTMLDialogElement).close()}>Close</button>
      <p className="studio-eyebrow">Client Portal</p>
      <h2 id="portal-heading" style={{fontSize:36,margin:"28px 0 16px"}}>Welcome back.</h2>
      <p style={{color:"var(--muted)",marginBottom:24}}>Paste the private project link we shared with you. If prompted, enter your six-digit code on the next screen.</p>
      <form onSubmit={e=>{e.preventDefault();try{
        const url=new URL(String(new FormData(e.currentTarget).get("invitation")).trim());
        const id=url.searchParams.get("project")?.trim();
        if(url.origin!=="https://soap-studios-os.jaydenchoo-soap.chatgpt.site"||url.pathname!=="/portal"||!id||id==="client-preview")throw Error();
        window.location.assign("https://soap-studios-os.jaydenchoo-soap.chatgpt.site/portal?project="+encodeURIComponent(id));
      }catch{setLinkError(true)}}}>
      <label>Private project link<input name="invitation" autoComplete="off" inputMode="url" required onChange={()=>setLinkError(false)} placeholder="Paste your link here" /></label>
      {linkError&&<p role="alert" style={{color:"#ffc6ae",marginBottom:18}}>Please use the full private project link from Soap Studios.</p>}
      <button type="submit" className="studio-button">Open my project</button>
      </form>
      <p style={{fontSize:14,color:"var(--muted)",marginTop:24}}>Need your link again? Message us in your project WhatsApp group.</p>
    </dialog>
    <a className="studio-skip" href="#main">Skip to content</a>
    <header className="studio-header">
      <a href="#" aria-label="Soap Studios home"><Wordmark /></a>
      <button className="studio-menu-toggle" aria-expanded={menuOpen} aria-controls="studio-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close" : "Menu"}</button>
      <nav id="studio-navigation" className={menuOpen ? "is-open" : ""} aria-label="Main navigation" onClick={() => setMenuOpen(false)}>
        <a href="#projects">Selected work</a><a href="#studio">The studio</a><button type="button" style={{color:"inherit",font:"inherit",cursor:"pointer"}} onClick={()=> (document.getElementById("client-access") as HTMLDialogElement).showModal()}>Client Portal</button><a className="studio-nav-cta" href="/enquiry.html">Enquire about availability</a>
      </nav>
    </header>
    <main id="main">
      <section className="studio-hero" aria-labelledby="hero-title">
        <div className="studio-hero-copy">
          <p className="studio-eyebrow">Interior design & build · Kuala Lumpur</p>
          <h1 id="hero-title">Fewer projects.<br /><span>Greater attention.</span></h1>
          <div className="studio-hero-intro"><p>Residential interiors, personally led<br />by Jayden Choo, from design to build.</p><a className="studio-button" href="/enquiry.html">Enquire about availability</a></div>
          <p className="studio-hero-signature">Soap Studios · A personal practice</p>
        </div>
        <figure className="studio-hero-image"><img src="/media/project2-hero.jpg" alt="Sculptural lighting and a marble dining table at Alix Residence" fetchPriority="high" /><figcaption><span>Alix Residence</span><a href="#project/alix">Explore the residence</a></figcaption></figure>
      </section>
      <section className="studio-projects studio-wrap" id="projects" aria-labelledby="projects-title">
        <div className="studio-section-heading"><div><p className="studio-eyebrow">Selected residences</p><h2 id="projects-title">Two homes. Two ways of living.</h2></div><span className="studio-section-note">Kuala Lumpur, Malaysia</span></div>
        <div className="studio-project-grid">{projects.map((project) => <Reveal className={`studio-project studio-project-${project.id}`} key={project.id}><a href={`#project/${project.id}`} aria-label={`Explore ${project.name}`}><div className="studio-project-photo"><img src={project.image} alt={project.name === "Sunway Artessa" ? "Walnut cabinetry and marble kitchen island at Sunway Artessa" : "Warm lighting and sculptural furnishings at Alix Residence"} loading="lazy" /><span className="studio-project-open">Explore residence</span></div><div className="studio-project-title"><h3>{project.name}</h3><span>Residential</span></div><p>{project.description}</p></a><div className="studio-detail-pair">{project.details.map(detail => <figure key={detail.image}><a href={`#project/${project.id}`} aria-label={`${project.name}: ${detail.caption}`}><img src={detail.image} alt={detail.caption} loading="lazy" /></a><figcaption>{detail.caption}</figcaption></figure>)}</div></Reveal>)}</div>
      </section>
      <section className="studio-philosophy">
        <div className="studio-philosophy-image"><img src="/media/project1-narrative.jpg" alt="Considered materials and interior details at Sunway Artessa" loading="lazy" /></div>
        <Reveal className="studio-philosophy-copy"><p className="studio-eyebrow">The feeling of home</p><h2>Hotel thinking.<br /><span>Brought home.</span></h2><p>Layered light. Materials with depth. A room that works as well at the end of the day as it does at the beginning.</p><a className="studio-text-link" href="#approach">Discover our approach</a></Reveal>
      </section>
      <section className="studio-founder studio-wrap" id="studio">
        <Reveal className="studio-founder-copy"><p className="studio-eyebrow">A personal practice</p><h2>Personally led.<br /><span>From first sketch to final detail.</span></h2><p>Jayden Choo leads a limited number of projects each year, staying close to the decisions that shape your home.</p><p>Your routines set the brief. Your priorities guide the investment.</p><div className="studio-founder-name">Jayden Choo<span>Founder · Soap Studios</span></div></Reveal>
        <figure className="studio-founder-image"><img src="/media/jayden-portrait.jpg" alt="Jayden Choo, founder of Soap Studios" loading="lazy" /><figcaption>Jayden Choo · Founder</figcaption></figure>
      </section>
      <section className="studio-approach studio-wrap" id="approach">
        <div className="studio-section-heading"><div><p className="studio-eyebrow">From first conversation to coming home</p><h2>A thoughtful process.<br />At your pace.</h2></div></div>
        <div className="studio-approach-grid">
          <Reveal><h3>First, we listen.</h3><p>We begin with how you live and what you need from your home.</p></Reveal>
          <Reveal><h3>Then, we consider.</h3><p>Planning, materials and detailing are considered together, with lasting value in mind.</p></Reveal>
          <Reveal><h3>Together, we shape it.</h3><p>Design and build, personally guided. Where appropriate, work can be phased, with a clear scope for each stage.</p></Reveal>
        </div>
        <aside id="engagement" style={{borderTop:"1px solid var(--line)",marginTop:"clamp(40px,5vw,80px)",paddingTop:"30px",scrollMarginTop:"32px"}}>
          <h3>Our Engagement</h3>
          <p style={{maxWidth:"66ch",color:"var(--muted)"}}>Our first conversation comes with no obligation. Should you decide to proceed, a professional engagement fee of <span style={{color:"var(--paper)",whiteSpace:"nowrap"}}>RM5,000</span> applies, separate from renovation and construction costs.</p>
        </aside>
      </section>
      <section className="studio-contact studio-wrap" id="contact">
        <p className="studio-eyebrow">Private enquiries</p><h2>Let’s talk<br /><span>about your home.</span></h2>
        <div className="studio-contact-bottom"><p>Share your property and plans. We’ll be in touch personally.</p><a className="studio-button" href="/enquiry.html">Enquire about availability</a></div>
        <p className="studio-closing-signature">Fewer projects. Greater attention.</p>
      </section>
    </main>
    <footer className="studio-footer studio-wrap"><a href="#" aria-label="Soap Studios home"><Wordmark /></a><p>Kuala Lumpur<br />By appointment</p><div><a href="mailto:jaydenchoo.soap@gmail.com">jaydenchoo.soap@gmail.com</a><a href="https://www.instagram.com/soapstudios.my/" target="_blank" rel="noopener noreferrer">Instagram · @soapstudios.my</a><button type="button" style={{color:"inherit",font:"inherit",cursor:"pointer"}} onClick={()=> (document.getElementById("client-access") as HTMLDialogElement).showModal()}>Client Portal</button></div><span>Private. Personal. Considered.</span></footer>
  </div>;
}
export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => { const update = () => setHash(window.location.hash); window.addEventListener("hashchange", update); return () => window.removeEventListener("hashchange", update); }, []);
  const back = () => { window.location.hash = "projects"; requestAnimationFrame(() => document.getElementById("projects")?.scrollIntoView()); };
  return <MotionConfig reducedMotion="user">{hash === "#project/sunway" ? <SunwayArtessa onBack={back} /> : hash === "#project/alix" ? <AlixResidence onBack={back} /> : <Homepage />}</MotionConfig>;
}

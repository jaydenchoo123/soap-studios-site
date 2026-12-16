import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import AlixResidence from "./AlixResidence";
import SunwayArtessa from "./SunwayArtessa";
import "./studio.css";

const projects = [
  { id: "sunway", name: "Sunway Artessa", image: "/media/project1-hero.jpg", description: "Warm timber. Quiet rituals. A home made for living." },
  { id: "alix", name: "Alix Residence", image: "/media/project2-hero.jpg", description: "Sculptural light. Considered detail. A personal retreat." },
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
  return <div className="studio-home">
    <a className="studio-skip" href="#main">Skip to content</a>
    <header className="studio-header">
      <a href="#" aria-label="Soap Studios home"><Wordmark /></a>
      <button className="studio-menu-toggle" aria-expanded={menuOpen} aria-controls="studio-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close" : "Menu"}</button>
      <nav id="studio-navigation" className={menuOpen ? "is-open" : ""} aria-label="Main navigation" onClick={() => setMenuOpen(false)}>
        <a href="#projects">Selected work</a><a href="#studio">The studio</a><a className="studio-nav-cta" href="/enquiry.html">Enquire about availability</a>
      </nav>
    </header>
    <main id="main">
      <section className="studio-hero" aria-labelledby="hero-title">
        <div className="studio-hero-copy">
          <p className="studio-eyebrow">Interior design & build · Kuala Lumpur</p>
          <h1 id="hero-title">A home.<br /><span>Entirely</span><br />yours.</h1>
          <div className="studio-hero-intro"><p>Shaped around the way you live.<br />Personally led, from design to build.</p><a className="studio-button" href="/enquiry.html">Enquire about availability</a></div>
          <p className="studio-hero-signature">Fewer projects. Greater attention.</p>
        </div>
        <figure className="studio-hero-image"><img src="/media/project2-hero.jpg" alt="Sculptural lighting and a marble dining table at Alix Residence" fetchPriority="high" /><figcaption><span>Alix Residence</span><a href="#project/alix">Explore the residence</a></figcaption></figure>
      </section>
      <section className="studio-introduction studio-wrap">
        <p className="studio-eyebrow">A considered way to live</p>
        <Reveal><h2>Good design is personal.<br /><span>So is the way we work.</span></h2><p>How you move through a room. The light you wake up to. The people you welcome home. We begin with the things that matter to you, and bring them together with care.</p></Reveal>
      </section>
      <section className="studio-projects studio-wrap" id="projects" aria-labelledby="projects-title">
        <div className="studio-section-heading"><div><p className="studio-eyebrow">Selected residences</p><h2 id="projects-title">Spaces with a point of view.</h2></div><span className="studio-section-note">Kuala Lumpur, Malaysia</span></div>
        <div className="studio-project-grid">{projects.map((project) => <Reveal className={`studio-project studio-project-${project.id}`} key={project.id}><a href={`#project/${project.id}`} aria-label={`Explore ${project.name}`}><div className="studio-project-photo"><img src={project.image} alt={project.name === "Sunway Artessa" ? "Walnut cabinetry and marble kitchen island at Sunway Artessa" : "Warm lighting and sculptural furnishings at Alix Residence"} loading="lazy" /><span className="studio-project-open">Explore residence</span></div><div className="studio-project-title"><h3>{project.name}</h3><span>Residential</span></div><p>{project.description}</p></a></Reveal>)}</div>
      </section>
      <section className="studio-philosophy">
        <div className="studio-philosophy-image"><img src="/media/project1-narrative.jpg" alt="Considered materials and interior details at Sunway Artessa" loading="lazy" /></div>
        <Reveal className="studio-philosophy-copy"><p className="studio-eyebrow">The feeling of home</p><h2>Hotel thinking.<br /><span>Brought home.</span></h2><p>The ease of a well-considered room. The comfort of materials chosen with care. The quiet pleasure of everything in its place.</p><p>We bring that attention to your everyday surroundings, creating spaces that feel calm, resolved and deeply your own.</p><a className="studio-text-link" href="#approach">Discover our approach</a></Reveal>
      </section>
      <section className="studio-founder studio-wrap" id="studio">
        <Reveal className="studio-founder-copy"><p className="studio-eyebrow">A personal practice</p><h2>One vision.<br /><span>Personal attention.</span></h2><p>Your space deserves time, care and a clear point of view. Founder Jayden Choo personally leads your project from design to build, with a deliberately limited number of projects each year.</p><p>From the first conversation to the final details, you can expect considered guidance and a close understanding of what matters to you.</p><div className="studio-founder-name">Jayden Choo<span>Founder · Soap Studios</span></div></Reveal>
        <figure className="studio-founder-image"><img src="/media/jayden-portrait.jpg" alt="Jayden Choo, founder of Soap Studios" loading="lazy" /><figcaption>Design is personal. It begins with a conversation.</figcaption></figure>
      </section>
      <section className="studio-approach studio-wrap" id="approach">
        <div className="studio-section-heading"><div><p className="studio-eyebrow">From first conversation to coming home</p><h2>A thoughtful process.<br />At your pace.</h2></div></div>
        <div className="studio-approach-grid">
          <Reveal><h3>First, we listen.</h3><p>Your routines, priorities and aspirations give the project its direction. You do not need to have everything decided before we begin.</p></Reveal>
          <Reveal><h3>Then, we consider.</h3><p>Thoughtful planning, considered materials and careful execution guide your investment towards lasting value.</p></Reveal>
          <Reveal><h3>Together, we shape it.</h3><p>From design to build, you have personal guidance. Where appropriate, we can plan the work in phases, with a clear scope for each stage.</p></Reveal>
        </div>
      </section>
      <section className="studio-contact studio-wrap" id="contact">
        <p className="studio-eyebrow">Your next chapter</p><h2>Something personal.<br /><span>Begins here.</span></h2>
        <div className="studio-contact-bottom"><p>Tell us a little about your property and what you have in mind. We’ll be in touch personally to explore the next step.</p><a className="studio-button" href="/enquiry.html">Enquire about availability</a></div>
        <p className="studio-closing-signature">Fewer projects. Greater attention.</p>
      </section>
    </main>
    <footer className="studio-footer studio-wrap"><a href="#" aria-label="Soap Studios home"><Wordmark /></a><p>Kuala Lumpur<br />By appointment</p><div><a href="mailto:jaydenchoo.soap@gmail.com">jaydenchoo.soap@gmail.com</a><a href="https://www.instagram.com/soapstudiosmy/" target="_blank" rel="noopener noreferrer">Instagram · @soapstudiosmy</a></div><span>Private. Personal. Considered.</span></footer>
  </div>;
}
export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => { const update = () => setHash(window.location.hash); window.addEventListener("hashchange", update); return () => window.removeEventListener("hashchange", update); }, []);
  const back = () => { window.location.hash = "projects"; requestAnimationFrame(() => document.getElementById("projects")?.scrollIntoView()); };
  return <MotionConfig reducedMotion="user">{hash === "#project/sunway" ? <SunwayArtessa onBack={back} /> : hash === "#project/alix" ? <AlixResidence onBack={back} /> : <Homepage />}</MotionConfig>;
}

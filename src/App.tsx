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
  return <motion.div className={className} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7 }}>{children}</motion.div>;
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
        <a href="#projects">Selected work</a><a href="#studio">The studio</a><a href="https://soap-studios-os.jaydenchoo-soap.chatgpt.site/portal?entry=code">Client Portal</a><a className="studio-nav-cta" href="/enquiry.html">Enquire about availability</a>
      </nav>
    </header>
    <main id="main">
      <section className="studio-hero" aria-labelledby="hero-title">
        <div className="studio-hero-copy">
          <p className="studio-eyebrow">Interior design & build · Kuala Lumpur</p>
          <h1 id="hero-title">Fewer projects.<br /><span>Greater attention.</span></h1>
          <div className="studio-hero-intro"><p>A home shaped around how you live, personally led by Jayden Choo from design to build.</p><a className="studio-button" href="/enquiry.html">Enquire about availability</a></div>
          <p className="studio-hero-signature">Soap Studios · A personal practice</p>
        </div>
        <figure className="studio-hero-image"><img src="/media/project2-hero.jpg" alt="Sculptural lighting and a marble dining table at Alix Residence" fetchPriority="high" /><figcaption><span>Alix Residence</span><a href="#project/alix">Explore the residence</a></figcaption></figure>
      </section>
      <section className="studio-projects studio-wrap" id="projects" aria-labelledby="projects-title">
        <div className="studio-section-heading"><div><p className="studio-eyebrow">Selected residences</p><h2 id="projects-title">Two homes. Two ways of living.</h2></div><span className="studio-section-note">Kuala Lumpur, Malaysia</span></div>
        <div className="studio-project-grid">{projects.map((project) => <Reveal className={`studio-project studio-project-${project.id}`} key={project.id}><a href={`#project/${project.id}`} aria-label={`Explore ${project.name}`}><div className="studio-project-photo"><img src={project.image} alt={project.name === "Sunway Artessa" ? "Walnut cabinetry and marble kitchen island at Sunway Artessa" : "Warm lighting and sculptural furnishings at Alix Residence"} loading="lazy" /><span className="studio-project-open">Explore residence</span></div><div className="studio-project-title"><h3>{project.name}</h3><span>Residential</span></div><p>{project.description}</p></a><div className="studio-detail-pair">{project.details.map(detail => <figure key={detail.image}><a href={`#project/${project.id}`} aria-label={`${project.name}: ${detail.caption}`}><img src={detail.image} alt={detail.caption} loading="lazy" /></a><figcaption>{detail.caption}</figcaption></figure>)}</div></Reveal>)}</div>
      </section>
      <section className="studio-wrap" id="client-words" aria-labelledby="client-words-title" style={{ paddingTop: "clamp(48px,7vw,100px)", paddingBottom: "clamp(64px,8vw,120px)", borderTop: "1px solid var(--line)" }}>
        <Reveal>
          <p className="studio-eyebrow">Client words</p>
          <h2 id="client-words-title" style={{ marginTop: "22px", maxWidth: "14ch" }}>A home that feels like them.</h2>
          <figure style={{ maxWidth: "900px", marginTop: "clamp(32px,5vw,60px)" }}>
            <blockquote style={{ margin: 0 }}>
              <p style={{ fontSize: "clamp(25px,3.2vw,44px)", lineHeight: 1.35, letterSpacing: "-.025em" }}>“He listened, understood, and offered suggestions that genuinely reflected who we are.”</p>
              <p style={{ marginTop: "28px", maxWidth: "65ch", color: "var(--muted)", fontSize: "clamp(16px,1.5vw,20px)", lineHeight: 1.8 }}>“Renovation can be an incredibly stressful process, but having Jayden there throughout the journey made everything feel a little easier and much more manageable.”</p>
            </blockquote>
            <figcaption style={{ marginTop: "28px", fontSize: "14px", color: "var(--muted)" }}>— Evelyn Ng · Alix Residence<span style={{ display: "block", marginTop: "6px" }}>Excerpt from a Google review</span></figcaption>
          </figure>
          <a className="studio-text-link" href="https://maps.app.goo.gl/oX8xFvooApEigz1s7" target="_blank" rel="noopener noreferrer">Read the full Google review</a>
        </Reveal>
      </section>
      <section className="studio-philosophy">
        <figure className="studio-philosophy-image" style={{ position: "relative" }}><img src="/media/project2-narrative.png" alt="Interior details at Alix Residence, the home of reviewer Evelyn Ng" loading="lazy" /><figcaption style={{ position: "absolute", bottom: "24px", left: "6%", padding: "6px 12px", background: "#11110fcc", color: "var(--paper)", fontSize: "14px" }}>Alix Residence</figcaption></figure>
        <Reveal className="studio-philosophy-copy"><p className="studio-eyebrow">The feeling of home</p><h2>Hotel thinking.<br /><span>Brought home.</span></h2><p>Layered light. Materials with depth. A room that works as well at the end of the day as it does at the beginning.</p><a className="studio-text-link" href="#approach">Discover our approach</a></Reveal>
      </section>
      <section className="studio-founder studio-wrap" id="studio">
        <Reveal className="studio-founder-copy"><p className="studio-eyebrow">A personal practice</p><h2>Personally led.<br /><span>From first sketch to final detail.</span></h2><p>Jayden Choo leads a limited number of projects each year, staying close to the decisions that shape your home.</p><p>Your routines set the brief. Your priorities guide the investment.</p><div className="studio-founder-name">Jayden Choo<span>Founder · Soap Studios</span></div></Reveal>
        <figure className="studio-founder-image"><img src="/media/jayden-portrait.jpg" alt="Jayden Choo, founder of Soap Studios" loading="lazy" /><figcaption>Jayden Choo · Founder</figcaption></figure>
      </section>
      <section className="studio-approach studio-wrap" id="approach">
        <div className="studio-section-heading"><div><p className="studio-eyebrow">Working with us</p><h2>The Soap Difference</h2></div></div>
        <div className="soap-benefits">
          <figure><video controls playsInline preload="none" poster="/media/difference.jpg" src="/media/difference.mp4" aria-label="The Soap Difference, a music-only film with on-screen text" /><figcaption>Studio film · 24 seconds</figcaption></figure>
          <dl>
            <dt>Time for your home</dt><dd>We take on a limited number of homes each year so there’s time to work through the details with you.</dd>
            <dt>Direct access to Jayden</dt><dd>Discuss plans, finishes and site decisions directly with our founder, Jayden Choo, from the first sketch to handover.</dd>
            <dt>Designed around your day</dt><dd>Where you make coffee, how you cook and who gathers around your table all shape the layout.</dd>
            <dt>One plan, built in stages</dt><dd>Where the work allows, we plan the whole home together. You choose what comes first, with a clear scope for each stage.</dd>
            <dt>Your private Client Portal</dt><dd>See site photos, approve finishes and check what you’ve paid and what’s due, all in one place.</dd>
          </dl>
        </div>
        <aside id="engagement" style={{borderTop:"1px solid var(--line)",marginTop:"clamp(40px,5vw,80px)",paddingTop:"30px",scrollMarginTop:"32px"}}>
          <h3>Our Engagement</h3>
          <p style={{maxWidth:"66ch",color:"var(--muted)"}}>Our first conversation comes with no obligation. Should you decide to proceed, a professional engagement fee of <span style={{color:"var(--paper)",whiteSpace:"nowrap"}}>RM5,000</span> applies, separate from renovation and construction costs.</p>
        </aside>
      </section>
      <section className="studio-questions studio-wrap" aria-labelledby="questions-title">
        <p className="studio-eyebrow">Before we begin</p>
        <h2 id="questions-title">Working with Soap Studios</h2>
        <p className="studio-questions-intro">Residential interior design and build in Kuala Lumpur, personally led by Jayden Choo.</p>
        <details><summary>Who will lead my project?</summary><p>Jayden Choo, founder of Soap Studios, personally leads a limited number of homes each year. You discuss the plans, finishes and site decisions directly with him, from design to build.</p></details>
        <details><summary>Can I renovate my home in phases?</summary><p>Where the work allows, we plan the whole home together and execute it in stages. You choose what comes first, with a clear scope for each stage, so individual decisions support the overall direction.</p></details>
        <details><summary>What is the engagement fee?</summary><p>Our first conversation comes with no obligation. If you decide to work with us, a professional engagement fee of RM5,000 applies. This is separate from renovation and construction costs and is not deducted from them.</p></details>
        <details><summary>Do I need to know exactly what I want?</summary><p>No. Our first conversation is a chance to understand your home, routines and priorities. Share what you have in mind; we will help you work through the design direction and next steps.</p></details>
        <a className="studio-text-link" href="/enquiry.html">Enquire about your home</a>
      </section>
      <section className="studio-contact studio-wrap" id="contact">
        <p className="studio-eyebrow">Private enquiries</p><h2>Let’s talk<br /><span>about your home.</span></h2>
        <div className="studio-contact-bottom"><p>Share your property and plans. We’ll be in touch personally.</p><a className="studio-button" href="/enquiry.html">Enquire about availability</a></div>
        <p className="studio-closing-signature">Fewer projects. Greater attention.</p>
      </section>
    </main>
    <footer className="studio-footer studio-wrap"><a href="#" aria-label="Soap Studios home"><Wordmark /></a><p>Kuala Lumpur<br />By appointment</p><div><a href="mailto:jaydenchoo.soap@gmail.com">jaydenchoo.soap@gmail.com</a><a href="https://www.instagram.com/soapstudios.my/" target="_blank" rel="noopener noreferrer">Instagram · @soapstudios.my</a><a href="https://soap-studios-os.jaydenchoo-soap.chatgpt.site/portal?entry=code">Client Portal</a></div><span>Private. Personal. Considered.</span></footer>
  </div>;
}
export default function App() {
  const [hash, setHash] = useState(() => typeof window === "undefined" ? "" : window.location.hash);
  useEffect(() => { const update = () => setHash(window.location.hash); window.addEventListener("hashchange", update); return () => window.removeEventListener("hashchange", update); }, []);
  const back = () => { window.location.hash = "projects"; requestAnimationFrame(() => document.getElementById("projects")?.scrollIntoView()); };
  return <MotionConfig reducedMotion="user">{hash === "#project/sunway" ? <SunwayArtessa onBack={back} /> : hash === "#project/alix" ? <AlixResidence onBack={back} /> : <Homepage />}</MotionConfig>;
}


"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const experience = [
  {
    year: "2025-26",
    role: "Vice President",
    place: "Startup Club",
    text: "Leading teams, shaping entrepreneurship-focused events, coordinating speakers and artists, and owning the details that turn an idea into a live experience."
  },
  {
    year: "2025",
    role: "Contingent Leader",
    place: "Mood Indigo'25 — IIT Bombay",
    text: "A major festival environment built around communication, participant coordination, crowd/event coordination and leadership under pressure."
  },
  {
    year: "2024",
    role: "Campus Ambassador",
    place: "Thomso'24 — IIT Roorkee",
    text: "Represented the festival on campus, drove outreach and student engagement, and helped build awareness and participation."
  },
  {
    year: "2024-25",
    role: "Volunteer",
    place: "NSS",
    text: "Community engagement, teamwork, responsibility and ground-level execution through social initiatives."
  }
];

const expertise = [
  ["01", "Event Management", "Planning, coordination, execution and on-ground management."],
  ["02", "Artist & Talent Coordination", "Working around artists, performers, speakers and entertainment-led experiences."],
  ["03", "Event Operations", "People, logistics, schedules and solving problems when the plan changes."],
  ["04", "Team & People Management", "Leading teams, delegating responsibilities and keeping everyone aligned."],
  ["05", "Promotion & Outreach", "Building awareness, engaging audiences and driving participation."],
  ["06", "Experience Design", "Thinking beyond the event itself — focusing on what people see, feel and remember."]
];

const interests = [
  "Event Management", "Artist Management", "Live Entertainment", "Concerts & Festivals",
  "Experiential Marketing", "Production", "Brand Activations", "Event Strategy",
  "Talent & Artist Relations", "Large-scale Cultural Events", "Networking", "Team Leadership",
  "Building Experiences"
];

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 8}px, ${e.clientY - 8}px, 0)`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div ref={cursorRef} className="cursor-dot" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <header className="nav-wrap">
        <nav className="nav" aria-label="Main navigation">
          <a href="#top" className="brand" onClick={closeMenu}>CHAI<span>TANYA</span></a>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#expertise" onClick={closeMenu}>Expertise</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a href="#contact" className="nav-cta" onClick={closeMenu}>WORK WITH ME <span>↗</span></a>
          </div>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            <span /><span />
          </button>
        </nav>
      </header>

      <section id="top" className="hero">
        <div className="hero-grid" />
        <div className="hero-copy reveal">
          <p className="eyebrow">EVENT STRATEGIST · EXPERIENCE BUILDER · LIVE EVENTS</p>
          <h1>CHAITANYA<br />GUPTA</h1>
          <div className="hero-bottom">
            <p>I don&apos;t just manage events.<br /><strong>I create experiences people remember.</strong></p>
            <div className="hero-actions">
              <a href="#experience" className="button button-dark">VIEW MY EXPERIENCE <span>↓</span></a>
              <a href="#contact" className="text-link">LET&apos;S WORK TOGETHER <span>↗</span></a>
            </div>
          </div>
        </div>
        <div className="hero-image-wrap reveal">
          <div className="hero-image-label">/ INTRO</div>
          <Image src="/images/chaitanya-hero.jpg" alt="Chaitanya Gupta" fill priority className="hero-image" sizes="(max-width: 900px) 92vw, 48vw" />
          <div className="image-caption">THE PERSON BEHIND THE EXPERIENCE</div>
        </div>
        <div className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="marquee-section" aria-label="Personal positioning">
        <div className="marquee-track">
          <span>EVENTS.</span><i>✳</i><span>PEOPLE.</span><i>✳</i><span>EXPERIENCES.</span><i>✳</i>
          <span>EVENTS.</span><i>✳</i><span>PEOPLE.</span><i>✳</i><span>EXPERIENCES.</span><i>✳</i>
        </div>
      </section>

      <section className="credibility section-dark">
        <div className="section-kicker reveal"><span></span><span>PROOF OF EXPERIENCE</span></div>
        <div className="cred-grid reveal">
          <div><small>EXPERIENCE</small><strong>PAN-INDIA</strong><p>Hands-on exposure to events and coordination across India.</p></div>
          <div><small>FESTIVAL</small><strong>MOOD INDIGO</strong><p>Contingent leadership at IIT Bombay&apos;s flagship cultural festival.</p></div>
          <div><small>LEADERSHIP</small><strong>STARTUP CLUB</strong><p>Vice President with ownership across teams and events.</p></div>
          <div><small>EXECUTION</small><strong>LIVE EVENTS</strong><p>Planning, people, pressure, logistics and on-ground delivery.</p></div>
        </div>
      </section>

      <section id="about" className="about section-light">
        <div className="section-kicker reveal"><span></span><span>A LITTLE ABOUT ME</span></div>
        <div className="about-layout">
          <h2 className="display reveal">I LIKE BEING<br /><em>WHERE THINGS<br />ARE HAPPENING.</em></h2>
          <div className="about-copy reveal">
            <p className="lead">I&apos;ve always been drawn to the chaos behind a great event. The planning. The people. The last-minute problems. The adrenaline. And finally watching everything come together.</p>
            <p>I&apos;m a student building my experience around live entertainment, event management and creating memorable experiences. I enjoy being involved in the complete event journey — from planning and coordination to execution, people management and problem-solving.</p>
            <p>My goal is simple: get closer to the people and teams creating experiences at scale, learn from the best, and build a career in event and artist management.</p>
            <a href="#contact" className="underline-link">LET&apos;S TALK <span>↗</span></a>
          </div>
        </div>
      </section>

      <section id="experience" className="experience section-dark">
        <div className="section-kicker reveal"><span></span><span>MY EXPERIENCE</span></div>
        <div className="experience-intro reveal"><h2>FROM CAMPUS<br /><em>TO THE CROWD.</em></h2><p>The journey has been less about collecting titles and more about learning what it takes to make people, teams and live moments move together.</p></div>
        <div className="timeline">
          {experience.map((item, index) => (
            <article className="timeline-item reveal" key={item.place}>
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-number">0{index + 1}</div>
              <div className="timeline-main"><h3>{item.role}</h3><h4>{item.place}</h4><p>{item.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="expertise" className="expertise section-light">
        <div className="section-kicker reveal"><span></span><span>WHERE I ADD VALUE</span></div>
        <div className="expertise-head reveal"><h2>THE WORK<br /><em>BEHIND THE WORK.</em></h2><p>Not a list of commercial services — these are the areas where I&apos;ve built hands-on experience and want to keep getting better.</p></div>
        <div className="expertise-grid">
          {expertise.map(([num, title, text]) => (
            <article className="expertise-card reveal" key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p><b>↗</b></article>
          ))}
        </div>
      </section>

      <section className="journey section-accent">
        <div className="journey-label reveal">/ THE JOURNEY</div>
        <div className="journey-statement reveal">PLANNING → PEOPLE →<br />PRESSURE → EXECUTION →<br /><em>THE EXPERIENCE.</em></div>
        <p className="journey-copy reveal">From campus events to large-scale cultural festivals, every experience has made me more curious about what happens behind the curtain — production, entertainment, coordination, crowd energy and the details nobody notices when everything goes right.</p>
        <div className="journey-end reveal">AND I&apos;M ONLY GETTING STARTED.</div>
      </section>

      <section className="cases section-dark">
        <div className="section-kicker reveal"><span></span><span>FEATURED EXPERIENCE</span></div>
        <div className="case-grid">
          <article className="case-feature reveal">
            <div className="case-visual case-mood"><span>MOOD<br />INDIGO<br /><small>&apos;25</small></span><b>IIT BOMBAY</b></div>
            <div className="case-meta"><div><small>ROLE</small><h3>Contingent Leader</h3></div><p>Large-scale festival exposure, participant management, communication, crowd/event coordination and leadership in a high-pressure environment.</p></div>
          </article>
          <article className="case-side reveal">
            <div className="case-visual case-startup"><span>STARTUP<br /><em>CLUB</em></span></div>
            <div className="case-meta"><div><small>ROLE</small><h3>Vice President</h3></div><p>Leadership, event planning, team management, artist/speaker interactions, audience engagement and execution.</p></div>
          </article>
          <article className="case-side reveal">
            <div className="case-visual case-thomso"><span>THOMSO<br /><small>&apos;24</small></span><b>IIT ROORKEE</b></div>
            <div className="case-meta"><div><small>ROLE</small><h3>Campus Ambassador</h3></div><p>Campus representation, promotion, outreach, student engagement and event awareness.</p></div>
          </article>
        </div>
        <div className="case-placeholder reveal"><span></span><div><small>EVENTS ACROSS INDIA</small><h3></h3><p></p></div><b></b></div>
      </section>

      <section className="chaos section-light">
        <div className="section-kicker reveal"><span></span><span>THE PART I LOVE MOST</span></div>
        <div className="chaos-words">
          {["THE CHAOS.", "THE ENERGY.", "THE PEOPLE.", "THE PRESSURE.", "THE EXECUTION.", "THE MOMENT EVERYTHING COMES TOGETHER."].map((word, i) => <div className="chaos-word reveal" key={word} style={{ marginLeft: `${(i % 3) * 7}%` }}>{word}</div>)}
        </div>
        <p className="thrive reveal">That&apos;s where I thrive.</p>
      </section>

      <section className="interests section-dark">
        <div className="section-kicker reveal"><span></span><span>WHAT I&apos;M CURIOUS ABOUT</span></div>
        <div className="interests-layout">
          <h2 className="display reveal">KEEP<br /><em>EXPLORING.</em></h2>
          <div className="interest-cloud reveal">{interests.map((interest, i) => <span key={interest} className={i % 4 === 0 ? "hot" : ""}>{interest}</span>)}</div>
        </div>
      </section>

      <section className="beyond section-light">
        <div className="section-kicker reveal"><span></span><span>BEYOND THE EVENT</span></div>
        <div className="beyond-layout">
          <div className="beyond-quote reveal">GIVE ME A ROOM FULL OF PEOPLE, A TIGHT DEADLINE AND A PROBLEM THAT NEEDS SOLVING — <em>I&apos;M PROBABLY GOING TO ENJOY IT.</em></div>
          <div className="personality reveal"><p>I&apos;m curious. Social. Energetic. Comfortable meeting new people. I like taking responsibility, working with teams and figuring things out when the plan changes.</p><p>Live events have a very specific kind of adrenaline — and I want more of it. Every project is another chance to learn, connect and get better at the work behind unforgettable moments.</p></div>
        </div>
      </section>

      <section className="why section-accent">
        <div className="section-kicker reveal"><span></span><span>WHY EVENT MANAGEMENT?</span></div>
        <div className="why-title reveal">BECAUSE FEW INDUSTRIES<br /><em>COMBINE THIS MUCH.</em></div>
        <div className="why-flow reveal"><span>CREATIVITY</span><b>→</b><span>PEOPLE</span><b>→</b><span>PRESSURE</span><b>→</b><span>EXECUTION</span><b>→</b><strong>MEMORY</strong></div>
        <p className="why-copy reveal">I want to build a career around creating moments that people remember long after the event ends.</p>
      </section>

      <section className="next section-dark">
        <div className="section-kicker reveal"><span></span><span>CURRENT GOAL</span></div>
        <div className="next-layout">
          <div className="next-title reveal">LOOKING FOR<br /><em>THE NEXT BIG<br />EXPERIENCE.</em></div>
          <div className="next-copy reveal"><p>I&apos;m currently looking to work with event management agencies, artist management teams, production houses, entertainment companies and professionals who are creating experiences at scale.</p><p>If you&apos;re building something exciting, I&apos;d love to be part of it.</p><a href="#contact" className="button button-light">LET&apos;S TALK <span>↗</span></a></div>
        </div>
      </section>

      <section id="contact" className="contact section-light">
        <div className="contact-top reveal"><span>/ CONTACT</span><span>LET&apos;S MAKE SOMETHING HAPPEN.</span></div>
        <div className="contact-title reveal">HAVE AN EVENT<br /><em>IN MIND?</em></div>
        <div className="contact-bottom reveal">
          <h3>LET&apos;S CREATE SOMETHING<br />PEOPLE REMEMBER.</h3>
          <div className="contact-links">
            <a href="mailto:chaitanyagupta742@gmail.com" className="contact-link"><small>EMAIL</small><span>chaitanyagupta742@gmail.com ↗</span></a>
            <a href="https://www.linkedin.com/in/chaitanya-gupta-b28a3828a/" target="_blank" rel="noopener noreferrer" className="contact-link"><small>LINKEDIN</small><span>LINKEDIN ↗</span></a>
            <a href="https://www.instagram.com/chaitanya_gupta__/" target="_blank" rel="noopener noreferrer" className="contact-link"><small>INSTAGRAM</small><span>@chaitanya_gupta__ ↗</span></a>
          </div>
        </div>
      </section>

      <footer className="footer section-dark">
        <div className="footer-brand">CHAI<span>TANYA</span> GUPTA</div>
        <div className="footer-middle">EVENT STRATEGIST · EXPERIENCE BUILDER</div>
        <div className="footer-right">© 2026 CHAITANYA GUPTA<br />LINKEDIN · INSTAGRAM · EMAIL</div>
      </footer>
    </main>
  );
}

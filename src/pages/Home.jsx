import { useEffect, useState } from "react";
import { ArrowUpRight, Github, Mail, Printer } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { AboutSection } from "../components/AboutSection";
import { CurrentlyConsumingSection } from "../components/CurrentlyConsumingSection";
import { ViewMoreButton } from "../components/ViewMoreButton";

const jobs = [
  [
    "FactSet",
    "Consultant",
    "Feb 2026 — Present",
    "I help investment professionals analyze fixed income portfolios and measure risk. I investigate pricing discrepancies, check security data and build Excel dashboards for recurring reports.",
  ],
  [
    "Synchrony",
    "Credit Analyst Intern",
    "Jun — Aug 2024",
    "I analyzed over a million data points to evaluate credit approvals and line assignments, then presented the findings to the teams responsible for lending policy.",
  ],
  [
    "University of Illinois",
    "Machine Learning Research Assistant",
    "Sep — Dec 2023",
    "I explored relationships between genetic markers and disease inheritance using statistical tests, cross-validation and visualizations.",
  ],
];
const email = "brianjett31@gmail.com";

function Background() {
  return (
    <section id="experience" className="section">
      <h2>Experience</h2>
      {jobs.map(([company, title, dates, description]) => (
        <article className="job" key={company}>
          <h3>{company}</h3>
          <div>
            <strong>{title}</strong>
            <p>{description}</p>
          </div>
          <small>{dates}</small>
        </article>
      ))}
      <div className="qualifications">
        <div>
          <h3>Education</h3>
          <strong>University of Illinois Urbana-Champaign</strong>
          <p>
            Master of Computer Science · Part-time, in progress
            <br />
            BS in Information Science + Data Science · December 2025
            <br />
            Minor in Computer Science
          </p>
        </div>
        <div>
          <h3>Tools I use</h3>
          <strong>Data &amp; modeling</strong>
          <p>Python, SQL, R, NumPy, pandas, scikit-learn</p>
          <strong>Applications &amp; visualization</strong>
          <p>Streamlit, Plotly, React, Git, Docker</p>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const [resume, setResume] = useState(location.hash === "#resume");
  useEffect(() => {
    function sync() {
      setResume(location.hash === "#resume");
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <div className={resume ? "resume wrap" : "wrap"}>
      {resume ? (
        <nav id="resume">
          <a href="#hero">← Portfolio</a>
          <button className="btn" onClick={() => window.print()}>
            <Printer /> Print / Save PDF
          </button>
        </nav>
      ) : (
        <Navbar />
      )}
      <main id="main">
        <div className="paper">
          <h1>Brian Jett</h1>Chicago, IL · {email} · github.com/bullsburna
        </div>
        {!resume && (
          <>
            <HeroSection />
            <ProjectsSection />
          </>
        )}
        <Background />
        <section className="paper">
          <h2>Selected project</h2>
          <strong>Retirement Lab · Python, SQLite, Streamlit</strong>
          <p>
            Built an interactive Monte Carlo simulator to compare withdrawal
            strategies across five account types. Modeled inflation, taxes and
            changing contributions using historical returns.
          </p>
          <a href="https://retirement-lab.streamlit.app/">
            retirement-lab.streamlit.app
          </a>
        </section>
        {!resume && (
          <>
            <AboutSection />
            <CurrentlyConsumingSection />
          </>
        )}
      </main>
      {!resume && (
        <footer id="contact" className="section">
          <h2>
            Get in touch<span>.</span>
          </h2>
          <div className="links">
            <a href={"mailto:" + email}>
              <Mail />
              {email}
            </a>
            <a href="https://github.com/bullsburna">
              <Github />
              GitHub <ArrowUpRight />
            </a>
            <ViewMoreButton />
          </div>
        </footer>
      )}
    </div>
  );
}

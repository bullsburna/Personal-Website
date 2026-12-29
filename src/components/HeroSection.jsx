import { ArrowDown, Github, ArrowUpRight, MapPin } from "lucide-react";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="intro">
        <small>
          <MapPin /> Chicago, Illinois
        </small>
        <h1>
          Brian Jett<span>.</span>
        </h1>
        <p className="lead">
          Fixed income consultant at <b>FactSet</b> and computer science
          master’s student at <b>Illinois</b>.
        </p>
        <p>
          I build tools to explore financial decisions. My latest project models
          how long retirement savings could last.
        </p>
        <div className="links">
          <a href="#projects" className="btn">
            View projects <ArrowDown />
          </a>
          <a href="https://github.com/bullsburna">
            <Github /> GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="portrait">
        <img
          src="/images/Headshot.jpg"
          alt="Brian Jett"
          width="643"
          height="643"
          fetchPriority="high"
        />
        <svg className="star" viewBox="0 0 100 100" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d="M50 1V99"
              stroke="currentColor"
              strokeWidth="8"
              transform={"rotate(" + i * 22.5 + " 50 50)"}
            />
          ))}
        </svg>
      </div>
    </section>
  );
}

import { ArrowDown, Github, ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="intro">
        <h1>Brian Jett</h1>
        <p className="lead">
          I’m a Consultant at <b>FactSet</b> and a Master of Computer Science
          student at the <b>University of Illinois Urbana-Champaign</b>.
        </p>
        <p>
          My interests span data science, financial analytics and software
          development.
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
      </div>
      <svg
        className="skyline"
        viewBox="0 0 1120 118"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          opacity=".36"
          d="M0 117h88v-6h35v-7h23v7h35V96h18v6h52V88h16v10h10V73h20v28h34V81h17v11h35V75h22v19h44V70h14V53h18v39h42V43h16v38h38V66h33v21h29V45h17v47h31V69h23v27h36V76h14V63h12v32h44V75h27v31h41V93h12v15h44v-4h23v7h39v6h89"
        />
        <path
          fill="var(--paper)"
          d="M0 117H175v-4h42v-7h28V94h14v14h32V87h9V65h15v32h12V58h17v16h15v24h11V87h11V60h6V38h6V24h18v32h7v21h6v17h10V64h13v34h16V81h24V53h6V41h11v12h6v46h13V74h11V63h17v27h12V51h5V41h5V33h8v8h5v10h5v37h11V74h8V62h9v12h6v19h18V60h5V49h14V77h8V43h16v52h21V73h15v13h18l6 -55h19l6 55h15V59h15v31h15V70h9v-5h6v5h6v31h24V87h14v14h18v9h35v7H1120"
        />
        <path d="M396 24V4m11 20V4m-14 34v59m18 -41v41m166 -64V17m177 14V10m13 21V10M0 117H1120" />
      </svg>
    </section>
  );
}

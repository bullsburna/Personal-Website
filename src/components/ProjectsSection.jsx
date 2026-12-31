import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import rows from "../projection.json";

const money = (n) =>
  n >= 1e6
    ? "$" + (n / 1e6).toFixed(2) + "M"
    : "$" + Math.round(n / 1000) + "k";
const points = rows.map((row, i) =>
  row.map((v) => [(i * 480) / (rows.length - 1), 180 - (175 * v) / 5600000]),
);
const line = (j) => points.map((row) => row[j].join(","));

function Projection() {
  const [index, setIndex] = useState(rows.length - 1);
  const [low, mid, high] = rows[index];
  const [x, y] = points[index][1];
  return (
    <figure>
      <div className="readout">
        <div>
          <small>Median balance</small>
          <strong>{money(mid)}</strong>
        </div>
        <label htmlFor="age">Age {31 + index}</label>
      </div>
      <svg
        viewBox="-6 -6 492 192"
        role="img"
        aria-label="Simulated savings from age 31 to 65. The shaded range spans the 5th to 95th percentile."
      >
        {[0, 45, 90, 135, 180].map((v) => (
          <path
            key={v}
            d={"M0 " + v + "h480"}
            stroke="#ffffff35"
            strokeDasharray="3 4"
          />
        ))}
        <polygon
          points={[...line(0), ...line(2).reverse()].join(" ")}
          fill="#60c9cc4d"
        />
        <polyline
          points={line(1).join(" ")}
          fill="none"
          stroke="#7adaca"
          strokeWidth="3"
        />
        <path d={"M" + x + " 0V180"} stroke="#fff" strokeDasharray="3 4" />
        <circle cx={x} cy={y} r="5" fill="white" />
      </svg>
      <input
        id="age"
        type="range"
        min="0"
        max={rows.length - 1}
        value={index}
        aria-valuetext={"Age " + (index + 31) + ", median " + money(mid)}
        onChange={(e) => setIndex(Number(e.target.value))}
      />
      <figcaption>
        5th–95th percentile{" "}
        <b>
          {money(low)} – {money(high)}
        </b>
      </figcaption>
    </figure>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <h2>Selected work</h2>
      <article className="feature">
        <Projection />
        <div>
          <small>
            <i /> Live project
          </small>
          <h3>Retirement Lab</h3>
          <p>
            How long could your savings last? Compare three withdrawal
            strategies across five accounts while adjusting for taxes, inflation
            and life events.
          </p>
          <div className="tags">
            {["Python", "SQLite", "Streamlit", "Plotly"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="links">
            <a className="btn" href="https://retirement-lab.streamlit.app/">
              Launch simulator <ArrowUpRight />
            </a>
            <a href="https://github.com/bullsburna/Retirement-Simulator">
              <Github /> Code
            </a>
          </div>
          <details>
            <summary>How the chart works</summary>
            <p>
              Move the slider to explore a saved run of 1,000 scenarios. Each
              path samples three-year blocks of stock returns, Treasury returns
              and inflation together. The example starts at age 30 with $30,000
              and a 70/30 mix. Balances are in 2026 dollars.
            </p>
            <p>
              The line tracks the median across paths at each age. The shaded
              area covers the middle 90%. A different historical window can
              change the results.
            </p>
            <a href="https://github.com/bullsburna/Retirement-Simulator/blob/main/ADVANCED.md">
              Model assumptions <ArrowUpRight />
            </a>
          </details>
        </div>
      </article>
      <aside>
        <small>In progress</small>
        <h3>Euchre</h3>
        <p>
          Building a Python card game to explore how bots make decisions with
          incomplete information.
        </p>
        <a href="https://github.com/bullsburna/EuchreGame">
          View code <ArrowUpRight />
        </a>
      </aside>
    </section>
  );
}

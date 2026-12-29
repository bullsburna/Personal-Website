import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function ImageCarousel({ items, label, compact = false }) {
  const [index, setIndex] = useState(0);
  const move = (delta) =>
    setIndex((i) => (i + items.length + delta) % items.length);
  const item = items[index];
  return (
    <div className={compact ? "media" : "gallery"}>
      <img loading="lazy" src={item.src} alt={item.alt} />
      <div>
        <div aria-live="polite">
          {compact && (
            <>
              <small>{label}</small>
              <strong>{item.alt}</strong>
            </>
          )}
          <p>{item.caption}</p>
        </div>
        <div className="controls">
          <button aria-label={"Previous " + label} onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label={"Next " + label} onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}

import { ImageCarousel } from "./ImageCarousel";

const aboutPhotos = [
  {
    src: "/images/Asia.jpg",
    alt: "Ha Giang Loop",
    caption: "Ha Giang Loop views",
  },
  {
    src: "/images/Cubs.JPG",
    alt: "Cubs",
    caption: "Cubs beat Guardians in extras",
  },
  { src: "/images/Golf.jpg", alt: "Golf", caption: "A scenic 18 in Cancun" },
  {
    src: "/images/Iceland.JPG",
    alt: "Iceland",
    caption: "Favorite hike in Iceland",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="section about">
      <div>
        <h2>Off the clock</h2>
        <p>
          I’m a Chicago sports fan. These days I’m usually playing pickup
          basketball, working on my golf swing or trying to spot the tactic I
          missed in my last chess game.
        </p>
        <p>
          I also love traveling. Here are a few favorite stops, including one
          close to home.
        </p>
      </div>
      <ImageCarousel items={aboutPhotos} label="photo" />
    </section>
  );
}

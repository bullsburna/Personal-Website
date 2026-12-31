import { ImageCarousel } from "./ImageCarousel";

const BOOKS = [
  {
    src: "/images_cropped/Play_Winning_Chess_Book.jpeg",
    alt: "Play Winning Chess",
    caption: "Phenomenal introduction to chess strategy",
  },
  {
    src: "/images_cropped/Rise_To_Globalism_Book.jpg",
    alt: "Rise to Globalism",
    caption: "Great primer on post-WWII foreign policy",
  },
  {
    src: "/images_cropped/Abundance_Book.jpg",
    alt: "Abundance",
    caption: "Generated a lot of buzz, some ambitious ideas",
  },
  {
    src: "/images_cropped/What_We_Owe_Each_Other_Book.jpg",
    alt: "What We Owe Each Other",
    caption: "My first deep dive into ethics",
  },
  {
    src: "/images_cropped/Fundamentals_Of_Options_Book.jpg",
    alt: "Fundamentals of Futures & Options",
    caption: "Enjoyable overview of markets",
  },
];

const PODCASTS = [
  {
    src: "/images_cropped/Thinking_Basketball.jpg",
    alt: "Thinking Basketball",
    caption: "My favorite basketball podcast",
  },
  {
    src: "/images_cropped/Fall_Of_Civilizations.jpg",
    alt: "Fall of Civilizations",
    caption: "Deep dives into lesser-known civilizations",
  },
  {
    src: "/images_cropped/Plain_English.jpeg",
    alt: "Plain English",
    caption: "Wide range of topics, great guests",
  },
  {
    src: "/images_cropped/Behind_The_Bastards.jpeg",
    alt: "Behind the Bastards",
    caption: "Explores some of the lesser-known bad actors throughout history",
  },
];

export function CurrentlyConsumingSection() {
  return (
    <section className="shelf" id="currently-consuming">
      <h3>On my shelf</h3>
      <ImageCarousel items={BOOKS} label="Book" compact />
      <ImageCarousel items={PODCASTS} label="Podcast" compact />
    </section>
  );
}

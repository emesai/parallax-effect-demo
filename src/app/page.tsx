"use client";
import { useEffect, useRef } from "react";

interface CardData {
  image: string;
  title: string;
  description: string;
}

const cards: CardData[] = [
  {
    image: "https://picsum.photos/id/1015/600/396",
    title: "Mountain Adventure",
    description:
      "Experience breathtaking views and serene landscapes on your next getaway.",
  },
  {
    image: "https://picsum.photos/id/1025/600/396",
    title: "Ocean Breeze",
    description:
      "Relax by the shore with the sound of waves and the scent of saltwater air.",
  },
  {
    image: "https://picsum.photos/id/1040/600/396",
    title: "Forest Retreat",
    description: "Reconnect with nature in a peaceful woodland escape.",
  },
  {
    image: "https://picsum.photos/id/1050/600/396",
    title: "Desert Journey",
    description: "Explore the vast and mystical beauty of golden sand dunes.",
  },
  {
    image: "https://picsum.photos/id/1062/600/396",
    title: "City Lights",
    description:
      "Discover the vibrant nightlife and iconic skylines of bustling cities.",
  },
  {
    image: "https://picsum.photos/id/1074/600/396",
    title: "Winter Wonderland",
    description:
      "Enjoy the crisp air and snowy landscapes in a magical winter escape.",
  },
  {
    image: "https://picsum.photos/id/1084/600/396",
    title: "Countryside Charm",
    description:
      "Experience the warmth of small-town life and scenic farmland.",
  },
  {
    image: "https://picsum.photos/id/109/600/396",
    title: "Tropical Paradise",
    description: "Escape to palm-fringed beaches and crystal-clear waters.",
  },
  {
    image: "https://picsum.photos/id/110/600/396",
    title: "Lakeside Serenity",
    description: "Relax by the calm waters with stunning mountain backdrops.",
  },
  {
    image: "https://picsum.photos/id/111/600/396",
    title: "Cultural Heritage",
    description: "Immerse yourself in rich traditions and historical wonders.",
  },
];

export default function Home() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const speed = 0.1;

    const handleScroll = () => {
      const screenMiddle = window.innerHeight / 2;

      cardRefs.current.forEach((card, index) => {
        const img = imgRefs.current[index];
        if (!card || !img) return;

        const rect = card.getBoundingClientRect();
        const cardMiddle = rect.top + rect.height / 2;
        const distanceFromCenter = cardMiddle - screenMiddle;
        const offsetY = -distanceFromCenter * speed;

        img.style.transform = `translateY(${offsetY}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="max-w-5xl mx-auto py-12 space-y-12">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-12">
        Parallax Effect Demo
      </h1>

      {cards.map((card, index) => (
        <div
          key={index}
          ref={(el: HTMLDivElement | null) => {
            cardRefs.current[index] = el;
          }}
          className={`flex flex-col md:flex-row ${
            index % 2 === 1 ? "md:flex-row-reverse" : ""
          } bg-white shadow-lg rounded-lg overflow-hidden`}
        >
          {/* Image column */}
          <div className="md:w-1/2 relative overflow-hidden h-[300px]">
            <img
              ref={(el: HTMLImageElement | null) => {
                imgRefs.current[index] = el;
              }}
              src={card.image}
              alt={card.title}
              className="w-full h-[396px] object-cover will-change-transform absolute"
              style={{
                transition: "transform 0.1s linear",
                inset: "-48px 0",
              }}
            />
          </div>

          {/* Text column */}
          <div className="md:w-1/2 p-6 flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-2">{card.title}</h2>
            <p className="text-gray-600">{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

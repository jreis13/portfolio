
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Contact } from "@/components/Contact";
import { PhotoGallery } from "@/components/PhotoGallery";

import photo1 from "@/public/photos/P6186218.jpg";
import photo2 from "@/public/photos/P6206228.jpg";
import photo3 from "@/public/photos/P6206233.jpg";
import photo4 from "@/public/photos/P6216106_01.jpg";
import photo5 from "@/public/photos/P6216341.jpg";
import photo6 from "@/public/photos/P6236107_01.jpg";
import photo7 from "@/public/photos/P6250040_01.jpg";
import photo8 from "@/public/photos/P6250124.jpg";
import photo9 from "@/public/photos/P6270217_01.jpg";
import photo10 from "@/public/photos/P6270279_01.jpg";
import photo11 from "@/public/photos/P6270317.jpg";
import photo12 from "@/public/photos/P6270372.jpg";
import photo13 from "@/public/photos/P6300376.jpg";
import photo14 from "@/public/photos/P6300402.jpg";
import photo15 from "@/public/photos/P6300417_01.jpg";
import photo16 from "@/public/photos/P7070545.jpg";
import photo17 from "@/public/photos/P7070576_01.jpg";
import photo18 from "@/public/photos/P7100617.jpg";
import photo19 from "@/public/photos/P7100773_01.jpg";
import photo20 from "@/public/photos/P7100777_01.jpg";

export const metadata: Metadata = {
  title: "Photography | João Francisco Reis",
  description:
    "Dublin-based photographer focused on Brazilian Jiu-Jitsu, grappling and sports photography. Available for competitions, seminars and academy coverage.",
};

const photographyImages = [
  photo1,
  photo2,
  photo3,
  photo4,
  photo5,
  photo6,
  photo7,
  photo8,
  photo9,
  photo10,
  photo11,
  photo12,
  photo13,
  photo14,
  photo15,
  photo16,
  photo17,
  photo18,
  photo19,
  photo20,
];

export default function PhotographyPage() {
  return (
    <main>
      <Navbar />

      <section className="container pb-8 pt-28 md:pt-36">
        <p className="eyebrow">
          Ireland — Photography
        </p>

        <h1 className="mt-5 text-6xl font-medium tracking-[-0.06em] md:text-8xl">
          Photography.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-(--muted)">
          Brazilian Jiu-Jitsu, grappling and sports
          photography. Documenting the people, movement
          and moments that define the sport.
        </p>

        <p className="mt-4 text-sm text-(--muted)">
          Available for competitions, seminars and
          academy coverage.
        </p>
      </section>

      <PhotoGallery
        images={photographyImages}
        title="BJJ & Grappling Photography"
      />

      <Contact />

      <Footer />
    </main>
  );
}

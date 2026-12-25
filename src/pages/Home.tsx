import { About } from "../sections/About";
import { ClubCta } from "../sections/ClubCta";
import { Hero } from "../sections/Hero";
import { Marquee } from "../sections/Marquee";
import { Origins } from "../sections/Origins";
import { Producers } from "../sections/Producers";
import { Questions } from "../sections/Questions";
import { Reviews } from "../sections/Reviews";
import { Shop } from "../sections/Shop";
import { Visit } from "../sections/Visit";
import { Wholesale } from "../sections/Wholesale";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Origins />
      <Producers />
      <Shop />
      <Visit />
      <Wholesale />
      <Reviews />
      <Questions />
      <ClubCta />
    </>
  );
}

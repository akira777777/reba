import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { DoubleEntry } from "@/components/sections/DoubleEntry";
import { Programs } from "@/components/sections/Programs";
import { Methods } from "@/components/sections/Methods";
import { Myths } from "@/components/sections/Myths";
import { Place } from "@/components/sections/Place";
import { Team } from "@/components/sections/Team";
import { Documents } from "@/components/sections/Documents";
import { Reviews } from "@/components/sections/Reviews";
import { Prices } from "@/components/sections/Prices";
import { FAQ } from "@/components/sections/FAQ";
import { Location } from "@/components/sections/Location";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <DoubleEntry />
      <Programs />
      <Methods />
      <Myths />
      <Place />
      <Team />
      <Documents />
      <Reviews />
      <Prices />
      <FAQ />
      <Location />
      <ContactCTA />
    </>
  );
}

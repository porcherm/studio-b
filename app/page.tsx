import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Heading,
  Features,
  OfferGrid,
  FAQ,
  ContactPanel,
} from "../components/Common";
import Link from "next/link";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero studio-hero">
        <div className="wrap hero-inner">
          <Photo />
          <HeroCopy eyebrow="Cabelo · Barbearia · Beleza" />
        </div>
      </section>
      <section className="wrap section editorial">
        <Heading
          title="Encontre o cuidado que combina com você"
          description={business.intro}
        />
        <Link href="/sobre" className="text-link">
          Conheça o Studio B
        </Link>
      </section>
      <OfferGrid title="O que você procura hoje?" />
      <Features />
      <FAQ />
      <ContactPanel />
    </>
  );
}

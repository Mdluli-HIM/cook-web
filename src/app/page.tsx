import { BurgerGrid } from "@/components/home/burger-grid";
import { Hero } from "@/components/home/hero";
import { IntroSection } from "@/components/home/intro-section";
import { MerchSection } from "@/components/home/merch-section";
import { LocationInfoSection } from "@/components/home/location-info-section";
import { SiteFooter } from "@/components/site/site-footer";
import { CookieBar } from "@/components/site/cookie-bar";
import { SiteHeader } from "@/components/site/site-header";


export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <Hero />
        <IntroSection />
        <BurgerGrid />
        <MerchSection />
        <LocationInfoSection />
        <SiteFooter />
      </main>

      <CookieBar />
    </>
  );
}

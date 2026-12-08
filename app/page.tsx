import Footer from "./components/browse-listings/footer";
import Costs from "./components/home/costs";
import Cta from "./components/home/cta";
import Hero from "./components/home/hero";
import Intro from "./components/home/intro";
import PerksRail from "./components/home/perks-rail";
import SmoothScroll from "./components/home/smooth-scroll";
import Steps from "./components/home/steps";

export default function HeroPage() {
  return (
    <>
      <SmoothScroll />
      <Hero />
      <Intro />
      <PerksRail />
      <Costs />
      <Steps />
      <Cta />
      <Footer />
    </>
  );
}

import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Classes from "@/components/Classes";
import Branches from "@/components/Branches";
import Programs from "@/components/Programs";
import Coaches from "@/components/Coaches";
import Join from "@/components/Join";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main id="top">
        <Hero />
        <Story />
        <Classes />
        <Branches />
        <Programs />
        <Coaches />
        <Join />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

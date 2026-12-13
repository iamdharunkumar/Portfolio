import Hero from "@/components/home/hero";
import Manifesto from "@/components/home/manifesto";
import Experience from "@/components/home/experience";
import Stack from "@/components/home/stack";
import Projects from "@/components/home/projects";
import Footer from "@/components/site/footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Experience />
      <Stack />
      <Projects />
      <Footer />
    </>
  );
}

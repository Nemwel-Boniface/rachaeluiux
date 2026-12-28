import "./home.css";
import Intro, { introScript } from "@/components/home/Intro";
import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import Project from "@/components/home/Project";
import Focus from "@/components/home/Focus";
import Purpose from "@/components/home/Purpose";
import Contact from "@/components/home/Contact";
import Footer from "@/components/home/Footer";
import HomeEffects from "@/components/home/HomeEffects";

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Intro />
      <Header />
      <main id="main">
        <Hero />
        <Project />
        <Focus />
        <Purpose />
        <Contact />
      </main>
      <Footer />
      <HomeEffects />
    </>
  );
}

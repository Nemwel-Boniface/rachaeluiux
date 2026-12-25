import Navbar from "@/components/Navbar";
import Landing from "@/components/sections/landing";
import FeaturedProjects from "@/components/sections/featured-projects";
import AreasOfFocus from "@/components/sections/areas-of-focus";
import DesigningWithPurpose from "@/components/sections/design-with-purpose";
import Footer from "@/components/sections/footer";
import BackToTop from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Landing />
        <FeaturedProjects />
        <AreasOfFocus />
        <DesigningWithPurpose />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

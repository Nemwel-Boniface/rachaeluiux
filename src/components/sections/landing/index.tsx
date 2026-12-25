import Image from "next/image";
import Link from "next/link";

const heroImage = "/images/Rachael-hero-image.png";

const expertise = ["Product Strategy", "User Experience", "Interface design"];

// One layout for every screen size:
// - phone and tablet: headline card on top, photo and stat cards below
// - laptop (lg): the three-column row with fluid widths
// - desktop (xl): the designer's fixed 300px photo and 280px card columns
export default function Landing() {
  return (
    <section className="bg-sand px-5 md:px-8 pt-4 pb-8">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 gap-3 items-start md:items-stretch lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.9fr)] xl:grid-cols-[minmax(0,1fr)_300px_280px]">

        {/* Dark headline card */}
        <div className="col-span-2 lg:col-span-1 bg-ink-card rounded-2xl p-7 md:p-10 flex flex-col justify-between gap-8 md:gap-10 lg:min-h-[440px] animate-fade-up">
          <div className="flex flex-col gap-8">
            <h1 className="text-white text-[36px] md:text-[48px] lg:text-[44px] xl:text-[56px] font-semibold leading-[1.1] tracking-tight md:max-w-[15ch] lg:max-w-none">
              Designing thoughtful digital experiences that solve real problems.
            </h1>
            <p className="text-ink-soft text-[15px] leading-relaxed md:max-w-sm">
              I help businesses turn complex ideas into intuitive products and
              services that are easy to use, easy to understand, and built with
              purpose.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <Link
              href="#work"
              className="inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-hover text-white text-[15px] font-medium px-6 py-3 rounded-full transition-all duration-300 ease-smooth hover:-translate-y-0.5"
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center border border-white text-white text-[15px] font-medium px-6 py-3 rounded-full hover:bg-white hover:text-ink-card transition-all duration-300 ease-smooth hover:-translate-y-0.5"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>

        {/* Portrait photo */}
        <div
          className="relative w-full aspect-[3/4] lg:aspect-auto lg:min-h-[440px] rounded-2xl overflow-hidden bg-stone-line animate-fade-up"
          style={{ animationDelay: "120ms" }}
        >
          <Image
            src={heroImage}
            alt="Portrait of Rachael Ngotho"
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 28vw, 50vw"
            className="object-cover object-top"
            priority
          />
        </div>

        {/* Experience + Expertise stacked */}
        <div className="flex flex-col gap-3">
          <div
            className="bg-terracotta rounded-2xl p-5 md:p-6 flex flex-col gap-2 md:justify-between md:flex-1 animate-fade-up"
            style={{ animationDelay: "220ms" }}
          >
            <p className="text-terracotta-light text-[10px] md:text-[11px] font-semibold tracking-[0.15em] uppercase">
              Experience
            </p>
            <div>
              <p className="text-white text-[52px] md:text-[72px] font-semibold leading-none mt-1 md:mt-0">
                2+
              </p>
              <p className="text-terracotta-light text-[12px] md:text-[13px] leading-snug mt-2">
                Years in Product Design
              </p>
            </div>
          </div>

          <div
            className="bg-stone-light rounded-2xl p-5 md:p-6 flex flex-col gap-4 md:gap-5 md:flex-1 animate-fade-up"
            style={{ animationDelay: "320ms" }}
          >
            <p className="text-ink-faint text-[10px] md:text-[11px] font-semibold tracking-[0.15em] uppercase">
              Expertise
            </p>
            <ul className="flex flex-col gap-2 md:gap-3">
              {expertise.map((item) => (
                <li key={item} className="text-ink text-[14px] md:text-[15px]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}

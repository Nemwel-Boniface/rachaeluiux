import areasOfFocus from "@/data/areasOfFocus.json";
import Reveal from "@/components/ui/Reveal";

interface AreaItem {
  id: number;
  title: string;
  description: string;
}

export default function AreasOfFocus() {
  return (
    <section id="expertise" className="bg-sand-warm px-5 md:px-8 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">

        {/* Section title */}
        <Reveal as="h2" className="text-[36px] md:text-[52px] font-semibold text-ink tracking-tight leading-tight mb-12 md:mb-16">
          Areas of Focus
        </Reveal>

        {/* Grid — 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10 md:gap-y-16">
          {(areasOfFocus as AreaItem[]).map((item, index) => (
            <Reveal key={item.id} delay={(index % 3) * 100} className="flex flex-col gap-2.5">
              <h3 className="text-[15px] md:text-[16px] font-semibold text-ink">
                {item.title}
              </h3>
              <p className="text-[14px] md:text-[15px] text-ink-muted leading-relaxed">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

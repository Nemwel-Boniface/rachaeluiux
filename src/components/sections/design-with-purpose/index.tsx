import content from "@/data/designingWithPurpose.json";
import Reveal from "@/components/ui/Reveal";

interface ToolGroup {
  id: number;
  label: string;
  tools: string[];
}

const cardHover =
  "transition-all duration-500 ease-smooth hover:-translate-y-1 hover:shadow-[0_12px_32px_-16px_rgba(26,26,26,0.25)]";

export default function DesigningWithPurpose() {
  return (
    <section id="about" className="bg-sand px-5 md:px-8 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">

        {/* ── MOBILE AND TABLET LAYOUT ── */}
        <div className="flex flex-col gap-8 lg:hidden">

          <Reveal className="flex flex-col gap-8">
            <h2 className="text-[32px] md:text-[44px] font-semibold text-ink tracking-tight leading-tight">
              {content.title}
            </h2>

            <div className="flex flex-col gap-5">
              {content.paragraphs.map((p, i) => (
                <p key={i} className="text-[15px] md:text-[16px] text-ink-body leading-relaxed md:max-w-2xl">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Tool cards — stacked, label left + tools right */}
          <div className="flex flex-col gap-3">
            {content.toolGroups.map((group: ToolGroup, index) => (
              <Reveal
                key={group.id}
                delay={index * 100}
                className="bg-stone rounded-2xl px-5 py-5 flex flex-row justify-between items-start gap-4"
              >
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-ink-subtle leading-snug whitespace-nowrap">
                  {group.label}
                </p>
                <div className="flex flex-col items-end gap-1">
                  {group.tools.map((tool) => (
                    <p key={tool} className="text-[14px] text-ink">
                      {tool}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ── DESKTOP LAYOUT ── */}
        <div className="hidden lg:grid grid-cols-[5fr_6fr] gap-10 items-center">

          {/* Left — title + paragraphs */}
          <Reveal className="flex flex-col gap-8">
            <h2 className="text-[48px] xl:text-[52px] font-semibold text-ink tracking-tight leading-tight">
              {content.title}
            </h2>
            <div className="flex flex-col gap-6">
              {content.paragraphs.map((p, i) => (
                <p key={i} className="text-[16px] text-ink-body leading-relaxed max-w-lg">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Right — 3 tool cards side by side */}
          <div className="grid grid-cols-3 gap-4 items-stretch">
            {content.toolGroups.map((group: ToolGroup, index) => (
              <Reveal key={group.id} delay={index * 100}>
                {/* Hover lives on an inner element so it doesn't fight the reveal transform. */}
                <div className={`h-full bg-stone rounded-2xl p-5 flex flex-col justify-between gap-6 ${cardHover}`}>
                  <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-ink-subtle leading-snug">
                    {group.label}
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {group.tools.map((tool) => (
                      <p key={tool} className="text-[14px] text-ink">
                        {tool}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

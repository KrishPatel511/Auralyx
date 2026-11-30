"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow, Heading } from "@/src/components/ui/Typography";
import Button from "@/src/components/ui/Button";
import useSectionReveal from "@/src/components/hooks/useSectionReveal";
import { cn } from "@/src/lib/utils";
import { myths } from "./Microneedling.data";

export default function Myths() {
  const sectionRef = useSectionReveal();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = myths.items.length;
  const current = myths.items[active];

  const focusTab = (index: number) => {
    const next = (index + count) % count;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      focusTab(index + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      focusTab(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(count - 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="m-2 lg:m-4 rounded-[24px] lg:rounded-[40px] bg-[#ECE0D1] py-16 md:py-20 lg:py-[100px]"
    >
      <div className="mx-auto px-6 lg:px-[60px]">
        <div className="mx-auto flex max-w-[860px] flex-col items-center gap-5 text-center">
          <Eyebrow variant="primary">{myths.eyebrow}</Eyebrow>

          <Heading
            as="h2"
            className="text-[36px] md:text-[56px] lg:text-[64px] text-[#3D4844] leading-[110%]"
            before={myths.heading}
          />

          <p
            data-reveal
            data-direction="left"
            className="font-hanken text-base lg:text-[18px] leading-[1.7] text-[#423627]"
          >
            {myths.intro}
          </p>
        </div>

        <div
          data-reveal
          data-direction="left"
          className="mt-12 lg:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10"
        >
          {/* Myth tabs */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={myths.heading}
            className="flex flex-col gap-3"
          >
            {myths.items.map((item, index) => {
              const isActive = index === active;

              return (
                <div key={item.myth}>
                  <button
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`myth-tab-${index}`}
                    aria-selected={isActive}
                    aria-controls={`myth-panel-${index}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    className={cn(
                      "group flex w-full items-center gap-4 rounded-[20px] border px-5 py-4 text-left transition-all duration-300 lg:px-6 lg:py-5",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A375] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ECE0D1]",
                      isActive
                        ? "border-[#29302D] bg-[#29302D] shadow-[0_18px_40px_-18px_rgba(41,48,45,0.65)]"
                        : "border-[#D8C8B3] bg-[#F4EBDD] hover:border-[#C5A375] hover:bg-white/60",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-hanken text-xs font-bold tracking-[0.08em] transition-colors duration-300",
                        isActive
                          ? "border-[#C5A375] bg-[#C5A375] text-[#29302D]"
                          : "border-[#C5A375]/60 text-[#836D4E] group-hover:border-[#C5A375]",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={cn(
                        "flex-1 font-fraunces text-[20px] font-bold leading-[1.25] transition-colors duration-300 lg:text-[23px]",
                        isActive ? "text-[#F1E4CE]" : "text-[#29302D]",
                      )}
                    >
                      {item.myth}
                    </span>

                    <span
                      aria-hidden
                      className={cn(
                        "shrink-0 text-xl leading-none transition-transform duration-300",
                        isActive
                          ? "rotate-90 text-[#C5A375]"
                          : "text-[#836D4E] group-hover:translate-x-1",
                      )}
                    >
                      →
                    </span>
                  </button>

                  {/* Mobile: truth opens right under the selected myth */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="mobile-truth"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div
                          role="tabpanel"
                          id={`myth-panel-${index}`}
                          aria-labelledby={`myth-tab-${index}`}
                          className="mt-3 rounded-[20px] border-l-4 border-[#C5A375] bg-[#F4EBDD] px-5 py-5"
                        >
                          <p className="font-hanken text-xs font-bold uppercase tracking-[0.16em] text-[#836D4E]">
                            {myths.truthLabel}
                          </p>
                          <p className="mt-2 font-hanken text-[15px] leading-[1.7] text-[#423627]">
                            {item.truth}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop: truth panel */}
          <div className="hidden lg:block">
            <div className="sticky top-28 overflow-hidden rounded-[32px] bg-[#29302D] p-10 xl:p-12">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-6 -top-16 select-none font-fraunces text-[260px] font-light leading-none text-[#C5A375]/10"
              >
                ”
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  role="tabpanel"
                  id={`myth-panel-desktop-${active}`}
                  aria-labelledby={`myth-tab-${active}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="relative flex min-h-[340px] flex-col"
                >
                  <p className="font-hanken text-xs font-bold uppercase tracking-[0.2em] text-[#C5A375]">
                    {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                    <span className="mx-3 text-[#C5A375]/40">|</span>
                    The myth
                  </p>

                  <h3 className="mt-4 font-fraunces text-[30px] font-bold leading-[1.2] text-[#F1E4CE] xl:text-[34px]">
                    {current.myth}
                  </h3>

                  <div className="my-7 h-px w-16 bg-[#C5A375]" />

                  <p className="font-hanken text-xs font-bold uppercase tracking-[0.2em] text-[#ECE0D1]">
                    {myths.truthLabel}
                  </p>
                  <p className="mt-3 font-hanken text-[17px] leading-[1.8] text-[#C9CCC7]">
                    {current.truth}
                  </p>

                  <div className="mt-auto flex items-center gap-3 pt-8">
                    <button
                      type="button"
                      aria-label="Previous myth"
                      onClick={() => focusTab(active - 1)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A375]/50 text-[#C5A375] transition-colors hover:bg-[#C5A375] hover:text-[#29302D]"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      aria-label="Next myth"
                      onClick={() => focusTab(active + 1)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A375]/50 text-[#C5A375] transition-colors hover:bg-[#C5A375] hover:text-[#29302D]"
                    >
                      →
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 lg:mt-16 flex max-w-[860px] flex-col items-center gap-8 text-center">
          <p
            data-reveal
            data-direction="left"
            className="font-fraunces text-[22px] lg:text-[26px] italic leading-[1.4] text-[#3D4844]"
          >
            {myths.closingLine}
          </p>

          <div data-reveal data-direction="left">
            <Button
              variant="primary"
              href={myths.cta.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {myths.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

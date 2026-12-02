import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { STORY_CHAPTERS } from '../data/lore';

export function StoryChaptersSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const currentChapter = activeIndex !== null ? STORY_CHAPTERS[activeIndex] : null;

  return (
    <section
      id="chapters"
      className="relative border-t border-white/10 bg-[#0b0e13] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 tactical-grid opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 max-w-3xl"
        >
          <span className="font-mono text-xs tracking-[0.25em] text-[#ff4655]">
            SECTION 07 // NARRATIVE DOSSIERS
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            STORY CHAPTERS — EXPLORE THE UNIVERSE
          </h2>
          <p className="mt-3 text-zinc-400">
            Step inside curated story chapters written from the Protocol’s perspective—tracing
            humanity’s journey from First Light to the Omega rift.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {STORY_CHAPTERS.map((ch, idx) => (
            <motion.article
              key={ch.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.08 }}
              className="group relative flex flex-col justify-between overflow-hidden border border-white/15 bg-[#080a0d] clip-corner"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={ch.image}
                  alt={ch.title}
                  className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080a0d] via-[#080a0d]/45 to-transparent" />
                <span className="absolute left-5 top-5 border border-[#ff4655]/50 bg-[#080a0d]/85 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#ff4655]">
                  {ch.chapterNumber}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#00e5ff]">
                    {ch.classification}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold uppercase text-white sm:text-3xl">
                    {ch.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-zinc-400">{ch.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{ch.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="inline-flex items-center gap-2.5 border border-[#ff4655]/60 bg-[#ff4655]/10 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#ff4655] cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    READ STORY
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Immersive Chapter Reader Modal */}
      <AnimatePresence>
        {currentChapter && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              key={currentChapter.id}
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#ff4655]/50 bg-[#0b0e13] clip-corner"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={currentChapter.image}
                  alt={currentChapter.title}
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e13] via-[#0b0e13]/45 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close chapter reader"
                  className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/20 bg-black/70 text-zinc-300 hover:border-[#ff4655] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="font-mono text-xs tracking-[0.22em] text-[#ff4655]">
                    {currentChapter.chapterNumber} // {currentChapter.classification}
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
                    {currentChapter.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-5 p-6 sm:p-10">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#00e5ff]">
                  {currentChapter.subtitle}
                </p>
                {currentChapter.content.map((para, i) => (
                  <p key={i} className="text-base leading-relaxed text-zinc-200">
                    {para}
                  </p>
                ))}

                {/* Chapter Navigation */}
                <div className="flex items-center justify-between border-t border-white/10 pt-6 font-mono text-xs">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => setActiveIndex((i) => (i !== null && i > 0 ? i - 1 : i))}
                    className="inline-flex items-center gap-2 border border-white/15 px-4 py-2 text-zinc-300 transition hover:border-white/40 disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    PREV CHAPTER
                  </button>
                  <span className="text-zinc-500">
                    {activeIndex + 1} / {STORY_CHAPTERS.length}
                  </span>
                  <button
                    type="button"
                    disabled={activeIndex === STORY_CHAPTERS.length - 1}
                    onClick={() =>
                      setActiveIndex((i) =>
                        i !== null && i < STORY_CHAPTERS.length - 1 ? i + 1 : i
                      )
                    }
                    className="inline-flex items-center gap-2 border border-[#ff4655]/60 bg-[#ff4655]/15 px-4 py-2 text-white transition hover:bg-[#ff4655] disabled:opacity-30 cursor-pointer"
                  >
                    NEXT CHAPTER
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

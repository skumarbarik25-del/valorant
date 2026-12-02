import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Terminal, Lock, Unlock, ShieldCheck, AlertCircle, X } from 'lucide-react';
import { ARCHIVE_FILES, type ArchiveCategory, type ArchiveFile } from '../data/archive';

const CATEGORIES: Array<'ALL' | ArchiveCategory> = [
  'ALL',
  'Agent Files',
  'Kingdom Research',
  'Radianite Intel',
  'Alpha & Omega',
  'Mission Reports',
];

export function ArchiveSection() {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ArchiveCategory>('ALL');
  const [search, setSearch] = useState('');
  const [decryptedIds, setDecryptedIds] = useState<string[]>([]);
  const [openFile, setOpenFile] = useState<ArchiveFile | null>(null);

  const filteredFiles = useMemo(() => {
    return ARCHIVE_FILES.filter((file) => {
      const catMatch = selectedCategory === 'ALL' || file.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const searchMatch =
        !q ||
        file.title.toLowerCase().includes(q) ||
        file.code.toLowerCase().includes(q) ||
        file.summary.toLowerCase().includes(q) ||
        file.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && searchMatch;
    });
  }, [selectedCategory, search]);

  const handleOpenFile = (file: ArchiveFile) => {
    if (file.locked && !decryptedIds.includes(file.id)) {
      setDecryptedIds((prev) => [...prev, file.id]);
    }
    setOpenFile(file);
  };

  return (
    <section
      id="archive"
      className="relative border-t border-white/10 bg-[#080a0d] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 tactical-grid opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10"
        >
          <span className="font-mono text-xs tracking-[0.25em] text-[#ff4655]">
            SECTION 08 // COMMAND TERMINAL
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            INTERACTIVE CLASSIFIED ARCHIVE
          </h2>
          <p className="mt-3 max-w-2xl text-zinc-400">
            Query the Protocol’s central intelligence terminal. Locked files require manual
            decryption; unverified theories and fan-made simulations are explicitly flagged.
          </p>
        </motion.div>

        {/* Terminal Shell */}
        <div className="border border-white/15 bg-[#0b0e13] shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
          {/* Terminal Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#0f1419] px-5 py-3.5 font-mono text-xs">
            <div className="flex items-center gap-2.5 text-[#00e5ff]">
              <Terminal className="h-4 w-4" />
              <span>VP-TERMINAL v4.2 // ROOT@ALPHA-ARCHIVE</span>
            </div>
            <span className="text-zinc-500">
              {filteredFiles.length} RECORDS INDEXED
            </span>
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-4 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition cursor-pointer ${
                      active
                        ? 'bg-[#ff4655] text-white font-semibold'
                        : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Query code, tag, or keyword..."
                aria-label="Search classified archive"
                className="w-full border border-white/15 bg-[#080a0d] py-2 pl-9 pr-3 font-mono text-xs text-white placeholder:text-zinc-500 focus:border-[#ff4655] focus:outline-none"
              />
            </div>
          </div>

          {/* File List */}
          <div className="divide-y divide-white/10">
            {filteredFiles.length === 0 ? (
              <div className="p-10 text-center font-mono text-xs text-zinc-500">
                NO MATCHING INTELLIGENCE RECORDS FOUND.
              </div>
            ) : (
              filteredFiles.map((file) => {
                const isLocked = file.locked && !decryptedIds.includes(file.id);
                return (
                  <div
                    key={file.id}
                    className="flex flex-col justify-between gap-4 p-5 transition hover:bg-white/[0.02] sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.18em]">
                        <span className="text-[#ff4655]">{file.code}</span>
                        <span className="border border-white/15 px-2 py-0.5 text-zinc-300">
                          {file.category.toUpperCase()}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 ${
                            file.verification === 'CONFIRMED LORE'
                              ? 'bg-[#00e5ff]/10 text-[#00e5ff]'
                              : file.verification === 'UNVERIFIED THEORY'
                              ? 'bg-purple-500/15 text-purple-300'
                              : 'bg-amber-500/15 text-amber-300'
                          }`}
                        >
                          {file.verification === 'CONFIRMED LORE' ? (
                            <ShieldCheck className="h-3 w-3" />
                          ) : (
                            <AlertCircle className="h-3 w-3" />
                          )}
                          {file.verification}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold uppercase text-white">
                        {file.title}
                      </h3>
                      <p className="text-xs text-zinc-400">{file.summary}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenFile(file)}
                      className={`inline-flex shrink-0 items-center gap-2 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] transition cursor-pointer ${
                        isLocked
                          ? 'border border-[#ff4655] bg-[#ff4655]/15 text-[#ff4655] hover:bg-[#ff4655] hover:text-white'
                          : 'border border-white/20 bg-white/[0.04] text-white hover:border-[#00e5ff] hover:text-[#00e5ff]'
                      }`}
                    >
                      {isLocked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                      {isLocked ? 'DECRYPT FILE' : 'OPEN RECORD'}
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* File Viewer Modal */}
      <AnimatePresence>
        {openFile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenFile(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl border border-[#00e5ff]/50 bg-[#0b0e13] p-6 sm:p-8 clip-corner"
            >
              <button
                type="button"
                onClick={() => setOpenFile(null)}
                aria-label="Close archive record"
                className="absolute right-5 top-5 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.2em]">
                <span className="bg-[#ff4655] px-2 py-0.5 font-bold text-white">
                  {openFile.code}
                </span>
                <span className="border border-white/15 px-2 py-0.5 text-[#00e5ff]">
                  {openFile.clearance}
                </span>
                <span className="border border-white/15 px-2 py-0.5 text-zinc-300">
                  {openFile.verification}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-bold uppercase text-white">
                {openFile.title}
              </h3>

              <div className="mt-5 border-l-2 border-[#00e5ff] bg-[#080a0d] p-5 font-mono text-xs leading-relaxed text-zinc-200">
                {openFile.body}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {openFile.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase text-zinc-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

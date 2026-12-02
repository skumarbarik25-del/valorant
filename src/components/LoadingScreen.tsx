import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const statusMessages = [
    'INITIALIZING ENCRYPTED TUNNEL...',
    'VERIFYING BIOMETRIC CLEARANCE...',
    'SYNCING ALPHA-OMEGA TELEMETRY...',
    'DECRYPTING PROTOCOL ARCHIVES...',
    'CONNECTION ESTABLISHED // WELCOME, AGENT.',
  ];

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 2.5);
      const nextProgress = Math.round(eased * 100);
      setProgress(nextProgress);

      const idx = Math.min(
        Math.floor((nextProgress / 100) * statusMessages.length),
        statusMessages.length - 1
      );
      setStatusIndex(idx);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 350);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, statusMessages.length]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.03 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#06080b] text-[#ece8e1]"
      >
        {/* Tactical grid & scanlines */}
        <div className="pointer-events-none absolute inset-0 tactical-grid opacity-40" />
        <div className="pointer-events-none absolute inset-0 tactical-scanlines" />
        <div className="pointer-events-none absolute inset-x-0 h-32 bg-gradient-to-b from-transparent via-[#ff4655]/10 to-transparent animate-scan-beam" />

        {/* Ambient red glow */}
        <div className="pointer-events-none absolute h-96 w-96 rounded-full bg-[#ff4655]/15 blur-[120px]" />

        <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6">
          {/* Animated VALORANT-inspired Emblem */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative mb-8 flex h-24 w-24 items-center justify-center"
          >
            <div className="absolute inset-0 rotate-45 border border-[#ff4655]/40 animate-pulse" />
            <div className="absolute inset-2 border border-white/15" />
            <svg
              viewBox="0 0 100 100"
              className="h-14 w-14 drop-shadow-[0_0_16px_rgba(255,70,85,0.6)]"
              fill="none"
            >
              <motion.path
                d="M15 24 L45 78 L58 78 L28 24 Z"
                fill="#ff4655"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              />
              <motion.path
                d="M85 24 L62 64 L74 64 L85 44 Z"
                fill="#ece8e1"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
              />
            </svg>
          </motion.div>

          {/* Main Protocol Connection Text */}
          <motion.p
            animate={{ opacity: [0.85, 1, 0.75, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="font-mono text-center text-xs tracking-[0.28em] text-[#ff4655] sm:text-sm"
          >
            ESTABLISHING CONNECTION TO THE PROTOCOL...
          </motion.p>

          <p className="mt-2 font-mono text-[11px] tracking-[0.18em] text-zinc-400">
            {statusMessages[statusIndex]}
          </p>

          {/* Progress Bar */}
          <div className="mt-7 w-full">
            <div className="mb-2 flex items-center justify-between font-mono text-xs text-zinc-400">
              <span>UPLINK // VP-ARCHIVE</span>
              <span className="font-semibold text-white">{progress}%</span>
            </div>
            <div className="relative h-1.5 w-full overflow-hidden bg-zinc-900 border border-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-[#bd3944] via-[#ff4655] to-white"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="mt-8 font-mono text-[11px] tracking-[0.2em] text-zinc-500 transition hover:text-white cursor-pointer"
          >
            [ SKIP INITIALIZATION ]
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

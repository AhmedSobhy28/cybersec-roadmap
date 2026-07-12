'use client';
import { motion } from 'framer-motion';
import { ChevronDown, Terminal } from 'lucide-react';
import ParticleNetwork from './effects/ParticleNetwork';
import ScrambleText from './effects/ScrambleText';
import Typewriter from './effects/Typewriter';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[92vh] flex flex-col items-center justify-center px-5 overflow-hidden bg-grid">
      <div className="absolute inset-0 -z-10">
        <ParticleNetwork />
        <motion.div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" animate={{ y: [0, 30, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-secondary/20 rounded-full blur-[100px]" animate={{ y: [0, -30, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex items-center gap-2 font-mono text-xs text-primary border border-primary/30 rounded-full px-4 py-1.5 mb-6 bg-primary/5">
        <Terminal className="w-3.5 h-3.5" /> SECURE THE FUTURE
      </motion.div>

      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl sm:text-6xl md:text-7xl font-bold text-center tracking-tight text-gray-50">
        Cyber Security<br />
        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          <ScrambleText text="Roadmap" />
        </span>
      </motion.h1>

      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-6 max-w-xl text-center text-muted text-base sm:text-lg">
        From zero knowledge to defending real systems, breaking into ethical hacking, and landing your first security role.
      </motion.p>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-3 font-mono text-xs text-secondary">
        by The CyberSec Roadmap Project
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="flex flex-wrap justify-center gap-3 mt-10">
        {[['30', 'Weeks'], ['7', 'Phases'], ['∞', 'Threats']].map(([n, l]) => (
          <div key={l} className="px-5 py-3 rounded-xl bg-surface border border-border text-center min-w-[100px]">
            <div className="font-mono text-xl text-primary">{n}</div>
            <div className="text-xs text-muted">{l}</div>
          </div>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }} className="mt-8 w-full max-w-sm rounded-xl border border-border bg-surface/80 backdrop-blur p-4">
        <Typewriter lines={['whoami', 'aspiring_security_engineer', 'status --check', 'ready_to_learn: true']} />
      </motion.div>

      <motion.a href="#toc" animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="absolute bottom-8 text-muted">
        <ChevronDown className="w-6 h-6" />
      </motion.a>
    </section>
  );
}
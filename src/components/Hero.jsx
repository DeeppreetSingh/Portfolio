import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/70 mb-6">
          <MapPin className="w-3.5 h-3.5" />
          <span>{profile.location}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4">
          Hi, I&apos;m{' '}
          <span className="text-indigo-600 dark:text-indigo-400">{profile.name}</span>
        </h1>

        <p className="text-sm sm:text-base font-medium text-slate-500 dark:text-slate-400 mb-6">
          {profile.tagline}
        </p>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-10">
          {profile.summary}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-600/20 transition-colors"
          >
            View Projects <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 font-medium transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}

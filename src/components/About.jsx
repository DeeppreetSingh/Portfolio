import React from 'react';
import { stats } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">About Me</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              I combine practical IT infrastructure experience from my{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                System Maintenance Internship at Jammu &amp; Kashmir Bank
              </span>{' '}
              with modern software development and AI model training.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Beyond systems and code, I explore full-stack applications using the MERN stack and
              produce digital media content for my YouTube channels,{' '}
              <span className="font-medium text-indigo-600 dark:text-indigo-400">
                Golden Hour Lyrics
              </span>{' '}
              and{' '}
              <span className="font-medium text-indigo-600 dark:text-indigo-400">
                Chronicle Curve
              </span>
              .
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
              >
                <div className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

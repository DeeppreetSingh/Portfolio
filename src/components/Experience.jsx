import React from 'react';
import { Server, Brain, Code2 } from 'lucide-react';
import { experiences } from '../data/portfolioData';

const iconMap = {
  Server,
  Brain,
  Code2,
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>

        <div className="space-y-6">
          {experiences.map((exp) => {
            const Icon = iconMap[exp.icon] || Server;
            return (
              <div
                key={exp.id}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">{exp.role}</h3>
                      <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-xs text-slate-500 dark:text-slate-400">
                    <p className="font-semibold text-slate-700 dark:text-slate-300">{exp.period}</p>
                    <p>{exp.location}</p>
                  </div>
                </div>

                <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

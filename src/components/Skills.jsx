import React from 'react';
import { Server, Code2, Cpu, Palette } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';

const iconMap = {
  Server,
  Code2,
  Cpu,
  Palette,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group) => {
            const Icon = iconMap[group.icon] || Code2;
            return (
              <div
                key={group.title}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
              >
                <div className="inline-flex p-2.5 rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold mb-3">{group.title}</h3>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {group.items.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                      {skill}
                    </li>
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

import React from 'react';
import { Github, Linkedin, Youtube } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-indigo-600 dark:hover:text-indigo-400">
            <Github className="w-5 h-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-indigo-600 dark:hover:text-indigo-400">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href={profile.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-indigo-600 dark:hover:text-indigo-400">
            <Youtube className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

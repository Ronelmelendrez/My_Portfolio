import type { IconType } from 'react-icons';
import { FiBookOpen, FiCompass, FiFileText } from 'react-icons/fi';

export interface LibraryItem {
  title: string;
  desc: string;
  url: string;
}

export interface LibraryCategory {
  label: string;
  note: string;
  icon: IconType;
  items: LibraryItem[];
}

export const libraryCategories: LibraryCategory[] = [
  {
    label: 'Documentation',
  note: 'the first tab I open',
  icon: FiFileText,
  items: [
    {
      title: 'MDN Web Docs',
      desc: 'The reference for anything HTML, CSS, or JS.',
      url: 'https://developer.mozilla.org/',
    },
    {
      title: 'React Docs',
      desc: 'Hooks, suspense, and the mental model behind React.',
      url: 'https://react.dev/',
    },
    {
      title: 'TypeScript Handbook',
      desc: 'Types that scale without fighting the compiler.',
      url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
    },
    {
      title: 'Tailwind CSS',
      desc: 'Utilities, theming, and accessibility in one place.',
      url: 'https://tailwindcss.com/docs',
    },
    {
      title: 'Vite Guide',
      desc: 'How this portfolio is built and served.',
      url: 'https://vite.dev/guide/',
    },
    ],
  },
  {
    label: 'Resources',
    note: 'shipped straight to my brain',
    icon: FiBookOpen,
    items: [
    {
      title: 'Designing Data-Intensive Applications',
      desc: 'Why databases and systems differ under the hood.',
      url: 'https://dataintensive.net/',
    },
    {
      title: 'Refactoring UI',
      desc: 'Design decisions developers can actually apply.',
      url: 'https://www.refactoringui.com/',
    },
    {
      title: 'Taste Skill',
      desc: 'Agent skills that give coding agents art direction, reference images, and a browser check — so they build real company sites instead of generic AI pages.',
      url: 'https://github.com/Leonxlnx/taste-skill',
    },
    {
      title: 'Impeccable',
      desc: 'A design vocabulary for your coding agent — steer with polish, review with critique, and catch AI slop before it ships.',
      url: 'https://github.com/pbakaus/impeccable',
    },
    {
      title: 'UI UX Pro Max',
      desc: 'An AI skill that provides design intelligence for building professional UI/UX across multiple platforms and frameworks — 80 searchable styles, 194 product types, and stack-specific guidelines for 22 major frameworks.',
      url: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    },
  ],
  },
   {
  label: 'Best Practices',
  note: 'the bar every build clears',
  icon: FiCompass,
  items: [
    {
      title: 'System Design Primer',
      desc: 'System design good practice — a massive, continuously updated open-source guide to designing large-scale systems.',
      url: 'https://github.com/donnemartin/system-design-primer',
    },
    {
      title: 'OWASP Cheat Sheet Series',
      desc: 'Security good practice — auth, input validation, secrets handling, and dozens of other attack-prevention guides.',
      url: 'https://cheatsheetseries.owasp.org/',
    },
    {
      title: 'Node.js Best Practices',
      desc: 'Backend good practice — security, performance, code structure, testing, and production deployment, curated from real-world experience.',
      url: 'https://github.com/goldbergyoni/nodebestpractices',
    },
    {
      title: 'Refactoring Guru',
      desc: 'Architecture good practice — design patterns and SOLID, with clear diagrams and examples.',
      url: 'https://refactoring.guru/design-patterns',
    },
    {
      title: 'The Twelve-Factor App',
      desc: 'Fullstack good practice — config, state, processes, and logs done right for any deployable service.',
      url: 'https://12factor.net/',
    },
    ],
  },
];

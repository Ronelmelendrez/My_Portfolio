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
        url: 'https://www.typescriptlang.org/docs/',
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
    label: 'Books',
    note: 'shipped straight to my brain',
    icon: FiBookOpen,
    items: [
      {
        title: 'A Philosophy of Software Design',
        desc: 'Deep modules and complexity — why the best design feels like less code.',
        url: 'https://www.philosophyofsoftware.com/',
      },
      {
        title: "You Don't Know JS",
        desc: 'Deep dives into the parts of JS everyone skips.',
        url: 'https://github.com/getify/You-Dont-Know-JS',
      },
      {
        title: 'The Pragmatic Programmer',
        desc: 'Habits that outlast any framework or language.',
        url: 'https://pragprog.com/',
      },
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
    ],
  },
  {
    label: 'Best Practices',
    note: 'the bar every build clears',
    icon: FiCompass,
    items: [
      {
        title: 'The Twelve-Factor App',
        desc: 'Fullstack good practice — config, state, processes, and logs done right.',
        url: 'https://12factor.net/',
      },
      {
        title: 'Refactoring Guru',
        desc: 'Architecture good practice — design patterns and SOLID, with diagrams.',
        url: 'https://refactoring.guru/design-patterns',
      },
      {
        title: 'web.dev Learn Design',
        desc: 'Design good practice — layout, color, and type for developers.',
        url: 'https://web.dev/learn/design',
      },
      {
        title: 'OWASP Cheat Sheet Series',
        desc: 'Security good practice — auth, input validation, and handling secrets.',
        url: 'https://cheatsheetseries.owasp.org/',
      },
      {
        title: 'Feature-Sliced Design',
        desc: 'Modular good practice — slice the app so each module stays independent.',
        url: 'https://feature-sliced.design/',
      },
    ],
  },
];

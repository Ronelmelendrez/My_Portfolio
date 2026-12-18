import farm2Home1 from '@/assets/images/project/farm2home_mobile/farm2home1.webp';
import farm2Home2 from '@/assets/images/project/farm2home_mobile/farm2home2.webp';
import farm2Home3 from '@/assets/images/project/farm2home_mobile/farm2home3.webp';
import farm2Home4 from '@/assets/images/project/farm2home_mobile/farm2home4.webp';
import farm2Home5 from '@/assets/images/project/farm2home_mobile/farm2home5.webp';
import apmsLandingPage from '@/assets/images/project/angkol-pritos-management-system/angkolPritosSystemLandingPage.webp';
import apmsDashboardPage from '@/assets/images/project/angkol-pritos-management-system/angkolPritosSystemDashboardPage.webp';
import apmsSalesPage from '@/assets/images/project/angkol-pritos-management-system/angkolPritosSystemSalesPage.webp';
import apmsCashDrawerPage from '@/assets/images/project/angkol-pritos-management-system/angkolPritosSystemCashDrawerPage.webp';
import apmsReportPage from '@/assets/images/project/angkol-pritos-management-system/angkolPritosSystemReportPage.webp';
import etacsLandingPage from '@/assets/images/project/excel-to-annex-c-system/excelToAnnexlandingPage.webp';
import etacsDashboardPage from '@/assets/images/project/excel-to-annex-c-system/excelToAnnexDashboardPage.webp';
import etacsExcelImportPage from '@/assets/images/project/excel-to-annex-c-system/excelToAnnexExcelImportsPage.webp';
import etacsReportGeneratorPage from '@/assets/images/project/excel-to-annex-c-system/excelToAnnexReportGeneratorPage.webp';
import etacsAuditPage from '@/assets/images/project/excel-to-annex-c-system/excelToAnnexAuditPage.webp';
import medQuizLandingPage from '@/assets/images/project/medquiz-ai/medquizLanding.webp';
import medQuizDashboardPage from '@/assets/images/project/medquiz-ai/medquizDashboard.webp';
import medQuizSubjectPage from '@/assets/images/project/medquiz-ai/medquizSubject.webp';
import medQuizQuizGeneratorPage from '@/assets/images/project/medquiz-ai/medquizGenerator.webp';
import medQuizExamPage from '@/assets/images/project/medquiz-ai/medquizExam.webp';
import farmWebHome from '@/assets/images/project/farm2home_website/webhomepage.webp';
import farmShop from '@/assets/images/project/farm2home_website/shoppage.webp';
import farmAbout from '@/assets/images/project/farm2home_website/aboutpage.webp';
import farmHowItWorks from '@/assets/images/project/farm2home_website/howitworks.webp';
import farmContact from '@/assets/images/project/farm2home_website/contactpage.webp';
import f2hAdminLandingPage from '@/assets/images/project/farm2home_admin/adminhomepage.webp';
import f2hAdminProductPage from '@/assets/images/project/farm2home_admin/adminproductpage.webp';
import f2hAdminInventorypage from '@/assets/images/project/farm2home_admin/admininventorypage.webp';
import f2hAdminDeliveryPage from '@/assets/images/project/farm2home_admin/admindeliverypage.webp';
import f2hAdminAnalyticsPage from '@/assets/images/project/farm2home_admin/adminanalyticspage.webp';

export interface Project {
  title: string;
  description: string;
  tech: string[];
  gradient: string;
  liveUrl: string;
  githubUrl: string;
  /** Cover image shown on the project card and used as the slider's first slide. */
  image?: string;
  /** Gallery images shown on the project detail page slider. */
  images?: string[];
  /** Full-detail content shown on the project detail page (falls back to description when omitted). */
  longDescription?: string;
  features?: string[];
  role?: string;
  year?: string;
  status?: string;
  subtitle?: string;
  category?: string;
  featured?: boolean;
  platform?: string;
}

/** URL slug for a project's detail page, e.g. "MedQuiz AI" → "medquiz-ai". */
export const projectSlug = (project: Pick<Project, 'title'>): string =>
  project.title
    .replace(/['’]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const findProjectBySlug = (slug: string | undefined): Project | undefined =>
  projects.find((p) => projectSlug(p) === slug);

export const projects: Project[] = [
 
  {
    title: 'Farm2Home — Mobile App',
    category: 'Startup Mobile Application',
    description:
      'A mobile shopping application that makes ordering fresh vegetables and ready-to-cook meal packs convenient for households through a seamless farm-to-home experience.',
    tech: ['React Native', 'Expo', 'TypeScript', 'NativeWind', 'Zustand'],
    gradient: '135deg, #16A34A, #84CC16',
    liveUrl: '#',
    githubUrl: '#',
    image: farm2Home1,
    images: [farm2Home2, farm2Home3, farm2Home4, farm2Home5],
    longDescription:
      'Farm2Home is a mobile application designed to bring fresh, locally sourced vegetables closer to consumers in Northern Mindanao. It provides a convenient shopping experience where customers can browse vegetable products, explore ready-to-cook meal packs, and place orders directly from their mobile devices. Featuring familiar Filipino dishes such as Ginataang Langka and Adobong Sitaw, the app aims to simplify everyday meal preparation while supporting local farmers and agricultural communities.',
    features: [
      'Mobile-first shopping experience for fresh vegetables and produce',
      'Browse vegetable products with weight, shelf life, and storage information',
      'Ready-to-cook meal packs featuring convenient Filipino recipes',
      'Shopping cart and streamlined order placement',
      'Delivery fee calculation with free delivery for orders worth ₱500 or more',
      'User-friendly product browsing and order management',
    ],
    role: 'Mobile App Developer & Co-Founder',
    year: '2026',
    status: 'In Development',
  },
  {
    title: 'Farm2Home — Website',
    category: 'Startup Website',
    description:
    'Public-facing website introducing the Farm2Home startup, its mission, services, and farm-to-home marketplace.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
    gradient: '135deg, #22C55E, #14B8A6',
    liveUrl: 'https://farm2homewebsite.vercel.app/',
    githubUrl: 'https://github.com/Ronelmelendrez/Farmtohome',
    image: farmWebHome,
    images: [
      farmShop,
      farmHowItWorks,
      farmAbout,
      farmContact,
  ],
    longDescription:
      'The Farm2Home website serves as the public-facing platform for the startup. It introduces the Farm2Home concept, communicates its value to customers, and presents the vision of making fresh local products more accessible through digital technology.',
    features: [
      'Responsive startup landing page',
      'Farm2Home brand and startup presentation',
      'Product and service showcase',
      'Responsive design for desktop and mobile',
      'Clear calls-to-action for customers and partners',
      'Deployed and accessible through Vercel',
  ],
    role: 'Frontend Developer & Co-Founder',
    year: '2026',
    status: 'Live',
  },
  {
    title: 'Farm2Home — Admin Dashboard',
    category: 'Startup Admin',
    description:
      'Administrative dashboard for managing Farm2Home products, customers, orders, inventory, and platform operations.',
    tech: ['React', 'Express.js', 'Supabase', 'Tailwind CSS'],
    gradient: '135deg, #15803D, #0F766E',
    liveUrl: 'https://farmtohome-ashy.vercel.app/',
    githubUrl: '#',
    image: f2hAdminLandingPage,
    images: [
      f2hAdminProductPage,
      f2hAdminInventorypage,
      f2hAdminDeliveryPage,
      f2hAdminAnalyticsPage,
    ],
    longDescription:
      'The Farm2Home Admin Dashboard provides the operational side of the startup ecosystem. It allows administrators to manage products, monitor customer orders, manage inventory, and oversee the data supporting the Farm2Home mobile application.',
    features: [
      'Product and category management',
      'Customer and order management',
      'Inventory and stock management',
      'Centralized operational dashboard',
      'Supabase-powered database integration',
      'Administrative tools for managing the Farm2Home platform',
    ],
    role: 'Full Stack Developer & Co-Founder',
    year: '2026',
    status: 'Live',
  },
  {
   title: "Angkol Prito's Trucking System",
   category: 'Operations System',
   description:
     "Multi-branch operations system for Angkol Prito's & Lechon Manok with role-based Admin and Employee portals, branch-specific logins, and real-time sales, payroll, and cash management.",
   tech: [
     'React',
     'TypeScript',
     'Vite',
     'Tailwind CSS',
     'Supabase',
     'TanStack Query',
     'Vercel',
   ],
   gradient: '135deg, #E67E22, #C0392B',
   liveUrl: 'https://angkol-pritos-trucking-system.vercel.app/',
   githubUrl: 'https://github.com/Ronelmelendrez/Angkol_pritos_trucking_system',
   image: apmsLandingPage,
   images: [
     apmsDashboardPage,
     apmsSalesPage,
     apmsCashDrawerPage,
     apmsReportPage,
   ],
   longDescription:
     "Angkol Prito's Trucking System is a full-stack internal operations platform built for a multi-branch food business. It replaces scattered notebooks and manual record-keeping with one centralized system covering sales, customer orders, expenses, inventory, attendance, cash advances, utang (loans), daily cash reconciliation, payroll, and reporting. The system uses Supabase Auth and role-based access control to provide two separate experiences: an Admin portal for the owner/manager with access to every branch, and an Employee portal where each branch signs in with its own account and only sees its branch's data.",
   features: [
     'Role-based authentication with separate Admin and Employee portals',
     'Branch-specific employee logins provisioned during branch creation',
     'Branch-aware data access enforced through Supabase Row Level Security',
     'Sales, scheduled orders, expenses, and inventory tracking',
     'Chicken-part conversion costing and yield calculator',
     'Attendance, cash advances, loans, and payroll with automatic deductions',
     'Per-branch cash drawer opening, closing, and reconciliation',
     'Reports with sales vs. expenses, profit trends, branch comparison, and insights',
     'Mobile-first responsive design for staff working on the go',
     'Deployed on Vercel with Supabase Postgres, Auth, and Edge Functions',
   ],
   role: 'Full-Stack Developer',
   year: '2026',
   status: 'Live',
  },
  {
   title: 'Excel-to-Annex C — CAR Management System',
   category: 'Management System',
   description:
     'A web-based management system that transforms Excel household records into structured Case Assessment Reports (CAR) using the official Annex C document template.',
   tech: [
     'React',
     'TypeScript',
     'Vite',
     'Supabase',
     'PostgreSQL',
     'Tailwind CSS',
     'shadcn/ui',
     'Docxtemplater',
     'SheetJS',
   ],
   gradient: '135deg, #1D4ED8, #0F766E',
   liveUrl: 'https://excel-to-annex-c-car-management-sys.vercel.app',
   githubUrl: 'https://github.com/Ronelmelendrez/Excel-to-Annex-C_CAR_Management_System',
   image: etacsLandingPage,
   images: [
     etacsDashboardPage,
     etacsExcelImportPage,
     etacsReportGeneratorPage,
     etacsAuditPage,
   ],
   longDescription:
     'The Excel-to-Annex C CAR Management System is designed to streamline the preparation and management of Case Assessment Reports. It provides a centralized platform for importing household records from Excel workbooks, validating household member information, managing case assessments, and generating standardized Annex C documents using a structured DOCX template. The system aims to reduce manual data encoding, improve data consistency, and support a more organized report preparation and review workflow.',
   features: [
     'Excel workbook upload and structured data parsing',
     'Excel worksheet selection and column validation',
     'Household and household member data management',
     'Grantee identification and household data validation',
     'Case Assessment Report creation and editing',
     'Case assessment review and approval workflow',
     'Official Annex C DOCX template integration',
     'Automated DOCX and PDF report generation',
     'Import history and validation error tracking',
     'Supabase database integration and role-based access control',
   ],
   role: 'Full Stack Developer',
   year: '2026',
   status: 'Live',
  },
  {
    title: 'MedQuiz AI',
    category: 'AI Medical Study Platform',
    description:
      'A web-based medical study platform that converts course materials into review-gated study resources, AI-generated quizzes, and tracked exam practice.',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Radix UI',
      'Supabase',
      'PostgreSQL',
      'Groq AI',
      'Python',
      'Tesseract OCR',
    ],
    gradient: '135deg, #2563EB, #0F766E',
    liveUrl: '',
    githubUrl:
      'https://github.com/Ronelmelendrez/MedQuiz_AI',
    image: medQuizLandingPage,
    images: [
      medQuizDashboardPage,
      medQuizSubjectPage,
      medQuizQuizGeneratorPage,
      medQuizExamPage,
    ],
    longDescription:
      'MedQuiz AI is a full-stack medical learning platform that helps students turn PDF, DOCX, PPTX, and text-based course materials into focused quiz practice. The system uses durable material ingestion, text extraction, OCR fallback, PDF visual analysis, and a page-review approval workflow before study content can be activated for quiz generation. AI-generated questions support topic-based study, multiple-choice practice, situational multi-select questions, timed exam sessions, flashcards, answer review, and performance analytics. Supabase provides authentication, PostgreSQL storage, private file handling, database functions, row-level security, and review-gated source validation.',
    features: [
      'PDF, DOCX, PPTX, and text material ingestion',
      'Durable, retryable ingestion jobs with lease recovery',
      'Selectable-text extraction and Tesseract OCR fallback',
      'PDF page rendering and Groq-powered visual analysis',
      'Page-level text correction and visual review',
      'Review-gated staging and activation of material chunk sets',
      'AI-generated multiple-choice and situational multi-select quizzes',
      'Topic outlines and source-aware question generation',
      'Timed exam sessions and flashcards',
      'Answer explanations and source review',
      'Quiz history, results, and study analytics',
      'Subject and topic library organization',
      'Authenticated account settings and privacy controls',
      'Supabase authentication and row-level data security',
    ],
    role: 'Full Stack Developer',
    year: '2026',
    status: 'Live',
  },
  {
    title: 'Fish Freshness Detection',
    category: 'AI · Computer Vision',
    description:
      'A computer vision project that analyzes fish freshness through eye clarity and skin texture.',
    tech: ['Python', 'YOLO11', 'TensorFlow Lite', 'Android'],
    gradient: '135deg, #0369A1, #0F766E',
    liveUrl: '#',
    githubUrl: '#',
    longDescription:
      'Fish Freshness Detection is a computer vision project designed to assess fish freshness by analyzing visual indicators such as eye clarity and skin texture. The project explores YOLO11 and TensorFlow Lite for mobile-oriented inference and Android deployment.',
    features: [
      'Visual assessment of eye clarity',
      'Skin texture analysis',
      'YOLO11-based computer vision workflow',
      'TensorFlow Lite model deployment for Android',
    ],
    role: 'AI / Mobile Developer',
    status: 'Project',
  },
];

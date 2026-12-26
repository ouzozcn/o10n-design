import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: 'Oğuzhan Özcan | Design Engineer',
  description:
    'Oğuzhan Özcan is a Design Engineer who researches, designs, builds, and evaluates accessible enterprise software and design systems.',
  alternates: {
    canonical: 'https://o10n.design',
  },
  openGraph: {
    title: 'Oğuzhan Özcan | Design Engineer',
    description:
      'Oğuzhan Özcan is a Design Engineer who researches, designs, builds, and evaluates accessible enterprise software and design systems.',
    url: 'https://o10n.design',
    type: 'website',
    images: [
      {
        url: 'https://o10n.design/img/og_images/o10n_open_graph.png',
        width: 1200,
        height: 630,
        alt: 'Oğuzhan Özcan - Design Engineer Portfolio - o10n',
      },
    ],
    siteName: 'o10n.design',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oğuzhan Özcan | Design Engineer',
    description:
      'Oğuzhan Özcan is a Design Engineer who researches, designs, builds, and evaluates accessible enterprise software and design systems.',
    images: ['https://o10n.design/img/og_images/o10n_open_graph.png'],
    creator: '@ouzozcn',
    site: '@ouzozcn',
  },
  metadataBase: new URL('https://o10n.design'),
  applicationName: 'o10n.design',
  authors: [{ name: 'Oğuzhan Özcan', url: 'https://o10n.design/about-me' }],
  creator: 'Oğuzhan Özcan',
  publisher: 'Oğuzhan Özcan',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/img/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/img/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/img/favicons/favicon-32x32.png',
    apple: [{ url: '/img/favicons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  keywords: [
    // Core Identity
    'Design Engineer',

    // Specialization
    'SaaS Product Design',
    'Enterprise UX Design',
    'B2B Product Design',
    'Design Systems',
    'Accessibility Design',
    'Developer-Friendly Design',
    'Design to Code',

    // Technical Skills
    'React Design Components',
    'Storybook Design Handoff',
    'Figma to Code',
    'Frontend Design',
    'Design Engineering',
    'Component Design',

    // Methods & Approaches
    'User Research',
    'Data-Driven Design',
    'Research-Based Design',
    'Accessibility-First Design',
    'User-Centered Design',

    // Tools & Technologies
    'Figma',
    'Storybook',
    'Chromatic',
    'React',
    'TypeScript',
    'Next.js',
    'Tailwind CSS',

    // Company & Projects
    'Jotform',
    'Jotform Enterprise',
    'Kroma Accessibility',
    'Brifl Design System',

    // Personal Brand
    'Oğuzhan Özcan',
    'Oguzhan Ozcan',
    'Oğuz Özcan',
    'ouzozcn',
    'o10n',
    'o10n.design',

    // Location & Work Style
    'Remote Design Engineer',
    'Design Engineer in Ankara',
    'Freelance Design Engineer',
  ].join(', '),
  category: 'portfolio',
  classification: 'Design Portfolio',
};

export default function Home() {
  return <HomeClient />;
}

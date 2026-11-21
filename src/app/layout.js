import { Inter, Plus_Jakarta_Sans, Fira_Code } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira-code',
  display: 'swap',
});

export const metadata = {
  title: 'Muhammad Aresh Khan | Associate Software Engineer @ Munafah.AI | Former AI Engineer @ Wenawa',
  description: 'Associate Software Engineer @ Munafah.AI | Former AI Engineer @ Wenawa | Building AI-Powered Products | LLMs, Agentic AI & Backend Engineering | BSCS ’27 @ DUET.',
  keywords: 'Associate Software Engineer, Munafah.AI, AI Engineer, Wenawa, Agentic AI, SaaS Products, FastAPI, Django, Python, LLMs, LangGraph, LangChain, PostgreSQL, Backend Developer, Muhammad Aresh Khan',
  authors: [{ name: 'Muhammad Aresh Khan' }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} ${firaCode.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}

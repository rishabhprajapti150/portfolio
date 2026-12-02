// import type { Metadata } from 'next';
// import './globals.css';
// import { Toaster } from "@/components/ui/toaster"

// export const metadata: Metadata = {
//   title: "Rishabh Prajapati | Full Stack Developer",
//   description:
//     "Rishabh Prajapati – Full Stack Developer in Mumbai with 3.5+ years of experience in React, Next.js, Node.js and MongoDB.",
//   openGraph: {
//     title: "Rishabh Prajapati | Full Stack Developer",
//     description: "Full Stack Developer in Mumbai. React, Next.js, Node.js, MongoDB.",
//     type: "website",
//   },
//   icons: {
//     icon: "/portfolio-icon.jpg",
//   },
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" className="!scroll-smooth">
//       <head>
//         <link rel="preconnect" href="https://fonts.googleapis.com" />
//         <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
//         <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
//       </head>
//       <body className="font-body antialiased">
//         {children}
//         <Toaster />
//       </body>
//     </html>
//   );
// }

import type { Metadata } from 'next';


import { Toaster } from "@/components/ui/toaster"
import '@/app/globals.css';

export const metadata: Metadata = {
  title: "Rishabh Prajapati | Full Stack Developer",
  description:
    "Rishabh Prajapati – Full Stack Developer in Mumbai with 3.5+ years of experience in React, Next.js, Node.js and MongoDB.",
  openGraph: {
    title: "Rishabh Prajapati | Full Stack Developer",
    description: "Full Stack Developer in Mumbai. React, Next.js, Node.js, MongoDB.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
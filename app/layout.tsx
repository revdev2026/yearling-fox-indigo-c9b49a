
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'REVDEV | Premium Software Solutions',
  description: 'Crafting high-performance digital products for elite brands.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-[#050505] text-white selection:bg-indigo-500/30">
        {children}
      </body>
    </html>
  );
}

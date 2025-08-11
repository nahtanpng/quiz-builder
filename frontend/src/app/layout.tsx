import type { Metadata } from 'next';
import './globals.css';
import { ReactQueryProvider } from './utils/react-query-provider';

export const metadata: Metadata = {
  title: 'Quizzes',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-zinc-950 text-zinc-100">
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
}

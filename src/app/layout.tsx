import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SKYVERSE | Connect with your Idols',
  description: 'An engaging platform between fans and artists by CIEL Entertainment.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-background text-foreground antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}

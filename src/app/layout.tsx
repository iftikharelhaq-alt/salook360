
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { LanguageProvider } from '@/context/language-context';

export const metadata: Metadata = {
  title: 'SALOOK360',
  description: 'SALOOK360 - Your companion for mindful growth.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
        </head>
        <body className="font-body antialiased">
          <LanguageProvider>
            <div className="phone-wrapper">
                <div className="phone-frame">
                    <div className="phone-screen">
                        {children}
                        <Toaster />
                    </div>
                </div>
            </div>
          </LanguageProvider>
        </body>
      </html>
  );
}

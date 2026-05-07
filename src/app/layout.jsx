import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: 'Hyvaroo Labs — Engineering High-Value Digital Experiences',
  description: 'We help startups and modern businesses build scalable, high-performance products with premium user experiences.',
  keywords: ['software house', 'SaaS development', 'UI/UX', 'startup', 'Hyvaroo Labs'],
  openGraph: {
    title: 'Hyvaroo Labs — Engineering High-Value Digital Experiences',
    description: 'Premium software studio for modern startups.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

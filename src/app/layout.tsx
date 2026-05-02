import type { Metadata } from 'next';
import './globals.css';
import { ThemeProviderWrapper } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Campus Notifications',
  description: 'Priority Inbox for Campus Notifications',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProviderWrapper>
          {children}
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}

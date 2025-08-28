import './globals.css';
import React from 'react';

export const metadata = {
  title: 'ClipperPay',
  description: 'Get Paid to Clip. Viral Content for Creators.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
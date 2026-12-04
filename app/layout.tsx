import type { Metadata } from 'next';
import './globals.css';
import { SITE_URL, STORE_DESCRIPTION, STORE_NAME } from '../data/siteConfig';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${STORE_NAME} | Cardápio digital`,
  description: STORE_DESCRIPTION,
  openGraph: {
    title: `${STORE_NAME} | Cardápio digital`,
    description: STORE_DESCRIPTION,
    siteName: STORE_NAME,
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${STORE_NAME} | Cardápio digital`,
    description: STORE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

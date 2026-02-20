import type { Metadata } from 'next';
import { Header, Footer } from '@/components';
import './globals.scss';
import styles from './layout.module.scss';

export const metadata: Metadata = {
  title: 'SevenDaysAWeek - Book Hotels',
  description:
    'Find and book the perfect hotel for your next trip. Best prices guaranteed.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body>
        <div className={styles.wrapper}>
          <Header />
          <main className={styles.main}>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

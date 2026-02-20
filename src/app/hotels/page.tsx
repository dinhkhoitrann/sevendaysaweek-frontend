import { Suspense } from 'react';
import SearchSection from './_components/SearchSection';
import HotelsList from './_components/HotelsList';
import HotelsListLoading from './_components/HotelsListLoading';
import styles from './page.module.scss';

interface HotelsPageProps {
  searchParams: Promise<{ city?: string }>;
}

export default async function HotelsPage({ searchParams }: HotelsPageProps) {
  const { city } = await searchParams;

  return (
    <div className={styles.page}>
      <SearchSection />
      <Suspense fallback={<HotelsListLoading />}>
        <HotelsList city={city} />
      </Suspense>
    </div>
  );
}

import styles from './HotelsListLoading.module.scss';

export default function HotelsListLoading() {
  return (
    <section className={styles.results}>
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className='loading-spinner' />
          <p>Searching hotels...</p>
        </div>
      </div>
    </section>
  );
}

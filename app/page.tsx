import Image from 'next/image';
import styles from './page.module.css';

import {uploadFileAction} from './action';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src='/next.svg'
          alt='Next.js logo'
          width={100}
          height={20}
          priority
        />
        <div className={styles.intro}>
          <form action={uploadFileAction}>
            <input type='file' name='file' />
            <button type='submit'>Upload File</button>
          </form>
        </div>
        <div>footer</div>
      </main>
    </div>
  );
}

import Link from 'next/link'
import styles from './Nav.module.css'

// Splash version: logo only, no links. The full nav lives on `main`.
export default function Nav() {
  return (
    <header className={styles.header} data-site-header="true">
      <nav className={styles.nav}>
        <Link href="/" className={`${styles.logo} no-transform`}>
          portfolio
        </Link>
      </nav>
    </header>
  )
}

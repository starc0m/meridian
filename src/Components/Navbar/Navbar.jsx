import { useLang } from '../../i18n/LangContext';
import styles from './Navbar.module.css'
import { Link } from 'react-router'




const Navbar = ({ col }) => {
  const { t } = useLang();

  return (
    <>
      <nav className={styles.nav} style={{
        display: 'flex',
        flexDirection: col ? 'column' : 'row',
        paddingTop: '1px',
        paddingBottom: col ? '2rem' : '0',
        gap: '1rem',
      }} >
        <li className={styles['nav-item']}>

          <Link to="/"> {t('nav.home')} </Link></li>

        <li className={styles['nav-item']}>

          <Link to="/menu"> {t('nav.menu')} </Link></li>

        <li className={styles['nav-item']}>

          <Link to="/about">{t('nav.about')}</Link></li>

        <li className={styles['nav-item']}>

          <Link to="/booking">{t('nav.booking')}</Link></li>

        </nav>
    </>
  )
}

export default Navbar

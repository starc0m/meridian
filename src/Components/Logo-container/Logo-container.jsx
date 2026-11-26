import { useLang } from '../../i18n/LangContext';
import styles from './Logo-container.module.css'

const LogoContainer = () => {

  const { t } = useLang();

  return (
    <div className={styles.logo_container}>
      <h1 className={styles.title}>{t('footer.logo')}</h1>
      <div className={styles.rectangle}></div>
      <p className={styles.subtitle}>{`REST & BAR`}</p>
    </div>
  )
}

export default LogoContainer;

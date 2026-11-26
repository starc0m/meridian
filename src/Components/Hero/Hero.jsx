import { useLang } from '../../i18n/LangContext';
import styles from './Hero.module.css'


const Hero = () => {

  const { t } = useLang()

  return (
    <div className={styles.hero}>
      {/* <img className={styles.imageBG} src="src\assets\images\472855250_18385158553111985_8443145874024625318_n.jpg" alt="a" />*/}
      <div className={styles.container}>
        <div className={styles.title_block}>
          <h6 className={styles.subtitle}> {t('hero.subtitle')} </h6>
          <h1 className={styles.title}> {t('hero.title')} </h1>
          <p className={styles.text}> {t('hero.text')} </p>
        </div>
      </div>
    </div>
    )
}

export default Hero;

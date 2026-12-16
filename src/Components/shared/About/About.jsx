import styles from './Aboute.module.css'
import hall from '../../../assets/hall.png'
import { useLang } from '../../../i18n/LangContext'

const Aboute = () => {
  const { t } = useLang();

  return (
    <>
      <div className={styles.container} >
        <div className={styles.texts}>
          <h6 className={styles.subtitle}>{t('about.subtitle')}</h6>

          <h1 className={styles.title}>{t('about.title')}</h1>

          <p className={styles.description}>{t('about.text1')}</p>
          <p className={styles.description}>{t('about.text2')}</p>

        </div>


        <div className={styles.imgBlock}><img className={ styles.img } src={hall}/></div>

      </div>
    </>
  )
}

export default Aboute;

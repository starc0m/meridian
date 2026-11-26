import { useLang } from '../../i18n/LangContext';
import styles from './Howblock.module.css'
import { FaRegCheckCircle } from "react-icons/fa";


function Howblock() {

  const { t } = useLang()

    return (
        <>
            <div className={styles.countainer}>
                <div className={styles.header}>
                    <h6 className={styles.subtitle}>{t('how.subtitle')}</h6>
                    <h1 className={styles.title}>{t('how.title')}</h1>
                    <p className={styles.text}>{t('how.text')}</p>
                </div>
                <div className={styles.cardlist}>
                    <div className={styles.card}>
                        <div className={styles.head}>
                            <h1>01</h1>

                            <FaRegCheckCircle color='gray' size={'20px'}/>
                        </div>
                        <section className={styles.info}>
                            <h4>{t('how.step1.title')}</h4>
                            <p>{t('how.step1.text')}</p>
                        </section>
                    </div>
                    <div className={styles.card}>
                        <div className={styles.head}>
                            <h1>02</h1>

                            <FaRegCheckCircle color='gray' size={'20px'}/>
                        </div>
                        <section className={styles.info}>
                            <h4>{t('how.step2.title')}</h4>
                            <p>{t('how.step2.text')}.</p>
                        </section>
                    </div>
                    <div className={styles.card}>
                        <div className={styles.head}>
                            <h1>03</h1>

                            <FaRegCheckCircle color='gray' size={'20px'}/>
                        </div>
                        <section className={styles.info}>
                            <h4>{t('how.step3.title')}</h4>
                            <p>{t('how.step3.text')}</p>
                        </section>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Howblock;

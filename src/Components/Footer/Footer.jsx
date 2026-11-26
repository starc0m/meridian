import styles from './Footer.module.css';
import { FaInstagram } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";
import { useLang } from '../../i18n/LangContext';

const Footer = () => {
  const { t } = useLang()
  return (
    <footer className={styles.footer}>
      <div className={styles.topSection}>

        {/* Колонка 1: Логотип и описание */}
        <div className={styles.brandColumn}>
          <h2 className={styles.logo}>{t('footer.logo')}</h2>
          <p className={styles.description}>
            {t('footer.description')}
          </p>
          <div className={styles.socials}>
            {/* Instagram */}
            <a href="#" aria-label="Instagram" className={styles.socialLink}>
              <FaInstagram size={'24px'}/>
            </a>
            {/* WhatsApp */}
            <a href="#" aria-label="WhatsApp" className={styles.socialLink}>
              <FaWhatsapp size={'24px'}/>
            </a>
            {/* Telegram */}
            <a href="#" aria-label="Telegram" className={styles.socialLink}>
              <FaTelegramPlane size={'24px'} />
            </a>
          </div>
        </div>

        {/* Контакты */}
        <div className={styles.infoColumn}>
          <h3 className={styles.columnTitle}>{t('footer.contactsTitle')}</h3>
          <a href="tel:+74951234567" className={styles.highlightLink}>+7 (495) 123-45-67</a>
          <a href="mailto:info@meridian-restaurant.ru" className={styles.textLink}>info@meridian-restaurant.ru</a>
          <p className={styles.text}>{t('footer.address')}</p>
        </div>

        {/* Время работы */}
        <div className={styles.infoColumn}>
          <h3 className={styles.columnTitle}>{t('footer.hoursTitle')}</h3>
          <p className={styles.text}>{t('footer.hours1')}</p>
          <p className={styles.text}>{t('footer.hours2')}</p>
          <p className={styles.highlightText}>{t('footer.kitchenHours')}</p>
        </div>

      </div>

      <hr className={styles.divider} />

      <div className={styles.bottomSection}>
        <p className={styles.copyright}>
          {t('footer.copyright')}
        </p>
        <div className={styles.legalLinks}>
          <a href="#" className={styles.legalLink}>{t('footer.privacy')}</a>
          <a href="#" className={styles.legalLink}>{t('footer.bookingRules')}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

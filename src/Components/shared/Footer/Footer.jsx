import { FaInstagram } from 'react-icons/fa6';
import { FaWhatsapp, FaTelegramPlane } from 'react-icons/fa';
import { useLang } from '../../../i18n/LangContext';

const SOCIALS = [
  { label: 'Instagram', Icon: FaInstagram },
  { label: 'WhatsApp', Icon: FaWhatsapp },
  { label: 'Telegram', Icon: FaTelegramPlane },
];

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className="mx-auto w-full bg-footer-bg px-10 pt-20 pb-10 text-footer-text phone:px-5 phone:pt-12.5 phone:pb-7.5">
      <div className="mx-auto flex justify-center flex-col max-w-footer  gap-10 tab:flex-row phone:mb-10 phone:flex-col phone:gap-10">
        {/* Бренд */}
        <div className="grow-0 shrink  tab:grow tab:basis-full tab:mb-5">
          <h2 className="m-0 mb-6 font-playfair text-footer-logo font-normal tracking-logo uppercase text-white">
            {t('footer.logo')}
          </h2>
          <p className="mb-7.5  leading-relaxed text-footer-desc">
            {t('footer.description')}
          </p>
          <div className="flex gap-4">
            {SOCIALS.map(({ label, Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex items-center justify-center text-footer-gold transition hover:opacity-80 hover:-translate-y-0.5"
              >
                <Icon size={24} />
              </a>
            ))}
          </div>
        </div>

        {/* Контакты */}
        <div className="grow-0 shrink  tab:grow tab:basis-2/5 phone:grow phone:basis-full">
          <h3 className="m-0 mb-6 text-footer-col-title font-semibold tracking-widest uppercase text-footer-gold">
            {t('footer.contactsTitle')}
          </h3>
          <a
            href="tel:+74951234567"
            className="mb-4 block text-footer-highlight text-footer-gold no-underline transition-opacity hover:opacity-80"
          >
            +7 (495) 123-45-67
          </a>
          <a
            href="mailto:info@meridian-restaurant.ru"
            className="mb-4 block text-footer-text no-underline transition-colors hover:text-white"
          >
            info@meridian-restaurant.ru
          </a>
          <p className="m-0 mb-3 text-footer-text leading-normal">
            {t('footer.address')}
          </p>
        </div>

        {/* Часы работы */}
        <div className="grow-0 shrink basis-62.5 tab:grow tab:basis-2/5 phone:grow phone:basis-full">
          <h3 className="m-0 mb-6 text-footer-col-title font-semibold tracking-widest uppercase text-footer-gold">
            {t('footer.hoursTitle')}
          </h3>
          <p className="m-0 mb-3 text-footer-text leading-normal">
            {t('footer.hours1')}
          </p>
          <p className="m-0 mb-3 text-footer-text leading-normal">
            {t('footer.hours2')}
          </p>
          <p className="m-0 mt-6 text-footer-text ">
            {t('footer.kitchenHours')}
          </p>
        </div>
      </div>

      <hr className="mx-auto mb-7.5 max-w-footer border-0 border-t border-footer-divider" />

      <div className="mx-auto flex max-w-footer flex-wrap items-center justify-between gap-5 phone:flex-col phone:items-start phone:gap-4">
        <p className="m-0 text-footer-copyright text-footer-muted">
          {t('footer.copyright')}
        </p>
        <div className="flex gap-8 phone:flex-col phone:gap-3">
          <a
            href="#"
            className="text-footer-copyright text-footer-muted no-underline transition-colors hover:text-footer-text"
          >
            {t('footer.privacy')}
          </a>
          <a
            href="#"
            className="text-footer-copyright text-footer-muted no-underline transition-colors hover:text-footer-text"
          >
            {t('footer.bookingRules')}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

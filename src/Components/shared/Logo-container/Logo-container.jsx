import { useLang } from '../../../i18n/LangContext';
import mobileLogo from '../../../assets/icons8-m-64.png';

const LogoContainer = () => {
  const { t } = useLang();

  return (
    <>
      {/* Десктопная версия — скрыта на ≤800px */}
      <div className="flex items-center justify-center gap-2.5  max-header:hidden">
        <h1 className="font-cormorant text-logo font-extralight tracking-widest text-logo-white">
          {t('footer.logo')}
        </h1>
        <div className="h-5 w-0.5 bg-gray-500" aria-hidden="true" />
        <p className="font-manrope text-label font-normal tracking-widest text-logo-orange">
          REST &amp; BAR
        </p>
      </div>

      {/* мобильная версия */}
      <img
        src={mobileLogo}
        alt={t('footer.logo')}
        className="hidden h-auto w-[30px] max-[1100px]:block"
      />
    </>
  );
};

export default LogoContainer;

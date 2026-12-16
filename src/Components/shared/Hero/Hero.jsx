import { useLang } from '../../../i18n/LangContext';

const Hero = () => {
  const { t } = useLang();

  return (
    <div className="flex h-[95vh] items-center justify-start bg-hero bg-cover bg-center pl-5 xsm:pl-2.5 md:pl-5 lgg:pl-7.5 xl2:pl-20">
      <div className="flex flex-col gap-2.5">
        <h6 className="max-w-62.5 font-manrope text-hero-subtitle font-bold leading-5 text-logo-gold md:max-w-175 md:text-xs md:leading-15">
          {t('hero.subtitle')}
        </h6>
        <h1 className="max-w-87.5 font-cormorant text-4xl font-normal leading-7.5 text-logo-white drop-shadow-hero xsm:max-w-112.5 xsm:text-hero-title-xsm xsm:leading-15 md:max-w-200 md:text-hero-title md:leading-17.5 lgg:max-w-225 lgg:leading-20 xl2:max-w-247.5 xl2:leading-22.5">
          {t('hero.title')}
        </h1>
        <p className="max-w-112.5 font-manrope text-sm leading-5 text-white drop-shadow-hero xsm:leading-7.5 md:max-w-175 md:text-base md:leading-10">
          {t('hero.text')}
        </p>
      </div>
    </div>
  );
};

export default Hero;

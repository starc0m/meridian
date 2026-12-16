import { useLang } from '../../../i18n/LangContext';
import { FaRegCheckCircle } from 'react-icons/fa';

const STEPS = ['step1', 'step2', 'step3'];

export default function Howblock() {
  const { t } = useLang();

  return (
    <div className="flex min-h-150 flex-col items-center justify-center gap-14 py-7.5 px-2.5">
      <div className="flex flex-col items-center justify-center gap-4">
        <h6 className="font-manrope text-subtitle-sm font-extralight text-logo-orange">
          {t('how.subtitle')}
        </h6>
        <h1 className="font-cormorant text-hero font-normal text-white">
          {t('how.title')}
        </h1>
        <p className="px-gutter text-center font-manrope text-base text-neutral-400">
          {t('how.text')}
        </p>
      </div>

      <div className="flex flex-row flex-wrap justify-around gap-8">
        {STEPS.map((step, index) => (
          <div
            key={step}
            className="flex max-w-card flex-col gap-5 rounded-xl border-stroke bg-bg-bars p-3"
          >
            <div className="flex items-center justify-between">
              <h1 className="font-cormorant text-step text-logo-orange">
                {String(index + 1).padStart(2, '0')}
              </h1>
              <FaRegCheckCircle color="rgb(78, 78, 78)" size={20} />
            </div>
            <section className="flex flex-col gap-2">
              <h4 className="font-manrope text-white">
                {t(`how.${step}.title`)}
              </h4>
              <p className="font-manrope text-sm font-extralight leading-normal text-neutral-400">
                {t(`how.${step}.text`)}
              </p>
            </section>
          </div>
        ))}
      </div>
    </div>
  );
}

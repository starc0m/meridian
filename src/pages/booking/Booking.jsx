import { useLang } from '../../i18n/LangContext';
import Input from '../../Components/ui/Input/Input';
import Footer from '../../Components/shared/Footer/Footer';

const fieldClassName = 'w-full rounded border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-logo-orange focus:ring-1 focus:ring-logo-orange';

function BookingPage() {
  const { t } = useLang();

  return (
    <>
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-200 flex-col items-center justify-center px-5 py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 font-manrope text-sm text-logo-orange">{t('bookingPage.subtitle')}</p>
          <h1 className="font-cormorant text-5xl text-white md:text-6xl">{t('bookingPage.title')}</h1>
          <p className="mx-auto mt-4 max-w-150 font-manrope text-sm leading-7 text-neutral-400">{t('bookingPage.description')}</p>
        </div>
        <form className="w-full rounded-xl border-stroke bg-bg-bars p-5 sm:p-8" onSubmit={(event) => event.preventDefault()}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input name="name" type="text" autoComplete="name" placeholder={t('bookingPage.namePlaceholder')} label={t('bookingPage.name')} />
            <Input name="phone" type="tel" autoComplete="tel" placeholder={t('bookingPage.phonePlaceholder')} label={t('bookingPage.phone')} />
            <Input name="date" type="date" label={t('bookingPage.date')} className={fieldClassName} />
            <Input name="time" type="time" label={t('bookingPage.time')} className={fieldClassName} />
            <label className="flex flex-col gap-2 text-sm text-neutral-300">
              {t('bookingPage.guests')}
              <select className={fieldClassName} name="guests" defaultValue="2">
                {[1, 2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm text-neutral-300 sm:col-span-2">
              {t('bookingPage.note')}
              <textarea className={`${fieldClassName} min-h-24 resize-y`} name="note" />
            </label>
          </div>
          <button type="submit" className="mt-6 w-full rounded border border-logo-orange bg-logo-orange px-5 py-3 font-manrope text-sm font-medium text-black transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange sm:w-auto">
            {t('bookingPage.submit')}
          </button>
        </form>
      </section>
      <Footer />
    </>
  );
}

export default BookingPage;

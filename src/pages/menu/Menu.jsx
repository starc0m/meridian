import { useMemo } from 'react';
import DishCard from '../../Components/ui/dishCard/dishCard';
import minion from '../../assets/file-minion.png';
import octopus from '../../assets/Grilled-octopus.png';
import tartar from '../../assets/tuna-tartar.png';
import Footer from '../../Components/shared/Footer/Footer';
import { useLang } from '../../i18n/LangContext';

const DISHES = [
  { id: 'filetMignon', image: minion },
  { id: 'tunaTartare', image: tartar },
  { id: 'grilledOctopus', image: octopus },
];

export default function MenuPage() {
  const { t } = useLang();
  const dishes = useMemo(() => DISHES.map(({ id, image }) => ({
    id,
    image,
    name: t(`dishes.${id}.name`),
    description: t(`dishes.${id}.description`),
    price: t(`dishes.${id}.price`).replace(/\s*₽$/, ''),
  })), [t]);

  return (
    <>
      <section className="mx-auto min-h-[calc(100vh-5rem)] max-w-275 px-5 py-16 md:px-10 md:py-24">
        <div className="mb-12 text-center">
          <p className="mb-3 font-manrope text-sm text-logo-orange">{t('popular.subtitle')}</p>
          <h1 className="font-cormorant text-5xl text-white md:text-6xl">{t('menuPage.title')}</h1>
          <p className="mx-auto mt-4 max-w-175 font-manrope text-sm leading-7 text-neutral-400">{t('popular.description')}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {dishes.map((dish) => (
            <DishCard key={dish.id} image={dish.image} title={dish.name} description={dish.description} price={dish.price} />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}

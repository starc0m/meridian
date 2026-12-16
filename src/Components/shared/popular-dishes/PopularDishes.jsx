import { useMemo } from 'react';
import DishCard from '../../ui/dishCard/dishCard';
import minion from '../../../assets/file-minion.png';
import octopus from '../../../assets/Grilled-octopus.png';
import tartar from '../../../assets/tuna-tartar.png';
import { useLang } from '../../../i18n/LangContext';

// Ссылки, чтобы скачать реальные фото блюд с Unsplash в папку проекта:
// duck: https://unsplash.com/photos/chef-garnishing-seared-duck-breast-xtoXNpTaSaA
// risotto: https://unsplash.com
// burrata: https://unsplash.com
// salmon: https://unsplash.com
// fondant: https://unsplash.com

const DISHES = [
  { id: 'filetMignon', translationKey: 'dishes.filetMignon', price: 2400, image: minion },
  { id: 'tunaTartare', translationKey: 'dishes.tunaTartare', price: 3000, image: tartar },
  { id: 'grilledOctopus', translationKey: 'dishes.grilledOctopus', price: 3500, image: octopus },
  // { id: 'duckBreast', translationKey: 'dishes.filetMignon', price: 2650, image: duck },
  // { id: 'mushroomRisotto', translationKey: 'dishes.filetMignon', price: 1950, image: risotto },
  // { id: 'burrataTomatoes', translationKey: 'dishes.filetMignon', price: 1750, image: "https://images.unsplash.com/photo-1769458313937-b5ad8f84942e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  // { id: 'salmonConfit', translationKey: 'dishes.filetMignon', price: 2850, image: salmon },
  // { id: 'chocolateFondant', translationKey: 'dishes.filetMignon', price: 1150, image: fondant },
];



const handleOrder = (id) => {
  console.log('order', id);
};


export default function PopularDishes() {
  const { t } = useLang();

  const dishes = useMemo(
    () =>
      DISHES.map((dish) => ({
        ...dish,
        name: t(`${dish.translationKey}.name`),
        description: t(`${dish.translationKey}.description`),
      })),
    [t],
  );


  return (
    <div className="z-0 flex  max-h-fit min-h-913 flex-col items-center gap-5 pt-25">
      <h6 className="font-manrope text-subtitle font-normal text-logo-orange xs:text-center">
        {t('popular.subtitle')}
      </h6>
      <h2 className="font-cormorant font-normal text-7xl  text-white xs:text-center">
        {t('popular.title')}
      </h2>
      <p className="h-16.75 overflow-hidden font-manrope text-base font-extralight text-neutral-400 xs:text-center">
        {t('popular.description')}
      </p>

      <div className="py-7.5 flex-wrap xs:flex xs:flex-row xs:items-start xs:justify-center xs:gap-8">
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            image={dish.image}
            title={dish.name}
            description={dish.description}
            price={dish.price}
            onOrder={() => handleOrder(dish.id)}
          />
        ))}
      </div>
    </div>
  );
}

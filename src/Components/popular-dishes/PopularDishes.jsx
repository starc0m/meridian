import { useMemo } from 'react';
import DishCard from '../dishCard/dishCard';
import styles from './PopularDishes.module.css';
import minion from '../../assets/file-minion.png';
import octopus from '../../assets/Grilled-octopus.png';
import tartar from '../../assets/tuna-tartar.png';
import { useLang } from '../../i18n/LangContext';

// Статичные данные: не меняются от рендера к рендеру
const DISHES = [
  { id: 'filetMignon', translationKey: 'dishes.filetMignon', price: 2400, image: minion },
  { id: 'tunaTartare', translationKey: 'dishes.tunaTartare', price: 3000, image: tartar },
  { id: 'grilledOctopus', translationKey: 'dishes.grilledOctopus', price: 3500, image: octopus },
];

const handleOrder = (id) => {
  // TODO: реальная логика заказа
  console.log('order', id);
};

export default function PopularDishes() {
  const { t } = useLang();

  // Пересчитываем переводы только при смене языка (t мемоизирован в провайдере)
  const dishes = useMemo(
    () =>
      DISHES.map((dish) => ({
        ...dish,
        name: t(`${dish.translationKey}.name`),
        description: t(`${dish.translationKey}.description`),
      })),
    [t]
  );

  return (
    <div className={styles.Container}>
      <h6 className={styles.subtitle}>{t('popular.subtitle')}</h6>
      <h2 className={styles.title}>{t('popular.title')}</h2>
      <p className={styles.description}>{t('popular.description')}</p>
      <div className={styles.list}>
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

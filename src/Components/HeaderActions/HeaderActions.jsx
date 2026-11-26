import { useLang } from '../../i18n/LangContext';
import styles from './HeaderActions.module.css';


const HeaderActions = ({ setOpenSidebar }) => {

  const { t, lang, setLang } = useLang()


  return (
    <div className={styles.container}>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        className={styles.select}>

        <option  className={styles.option} value="ru">RU</option>
        <option className={styles.option} value="en">EN</option>

      </select>

      <div className={styles.circle}></div>

      <button className={styles.signin} onClick={() => { setOpenSidebar(true) }}>{t('header.login') }</button>
    </div>
    );
};

export default HeaderActions;

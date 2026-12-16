import clsx from 'clsx';
import { useLang } from '../../i18n/LangContext';
import {useState } from 'react';


const SwitchLang = ({ setOpenSidebar, StyleAside}) => {
  const { lang, setLang } = useLang();

  return (
    <div className={clsx("flex items-center justify-center gap-3 py-2", !StyleAside ? "max-header:hidden": '')}
>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        aria-label="Выбор языка"
        
        className="h-6.25 w-10.75 align-middle cursor-pointer appearance-auto border-none bg-transparent text-white"
      >
        <option className="h-7.5 w-25 bg-surface-dark text-white" value="ru">
          RU
        </option>
        <option className="h-7.5 w-25 bg-surface-dark text-white" value="en">
          EN
        </option>
      </select>

      {/* <div className="h-1.25 w-1.25 rounded-full bg-logo-orange" aria-hidden="true" /> */}


    </div>
  );
};

export default SwitchLang;

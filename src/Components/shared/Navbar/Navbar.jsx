import { useLang } from '../../../i18n/LangContext';
import { Link } from 'react-router';

const linkClass =
  "no-underline text-[#A3A3A3] text-sm cursor-pointer transition-colors duration-300 ease-in-out hover:text-orange-500 font-['Manrope',sans-serif]";

const itemClass = "flex justify-center px-3 gap-10";

const Navbar = ({ col, closeAside }) => {
  const { t } = useLang();

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/menu', label: t('nav.menu') },
    { to: '/about', label: t('nav.about') },
    { to: '/booking', label: t('nav.booking') },
  ];

  return (
    <ul
      className={
        col
          ? 'flex flex-col justify-center items-center pt-px pb-8 gap-4 '
          : 'flex justify-center items-center max-header:hidden'
      }
    >
      {links.map(({ to, label }) => (
        <li
          key={to}
          onClick={!col ? undefined : closeAside}
          className={itemClass}
        >
          <Link to={to} className={linkClass}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Navbar;

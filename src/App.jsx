import { Routes, Route } from 'react-router';
import { useState } from 'react';

import LogoContainer from './Components/shared/Logo-container/Logo-container';
import Navbar from './Components/shared/Navbar/Navbar';
import SidePanel from './Components/shared/SidePanel/SidePanel';
import Home from './pages/home/Home';
import { HiBars3 } from 'react-icons/hi2';
import SwitchLang from './Components/shared/SwitchLang/SwitchLang';
import { useLang } from './i18n/LangContext';
import AuthModal from './Components/shared/AuthModal/AuthModal';
import BookingPage from './pages/booking/Booking';
import MenuPage from './pages/menu/Menu';
import AboutPage from './pages/about/About';

function App() {
  const [isSidePanel, setOpenSidePanel] = useState(false);
  const [isModalOpen, SetModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState('login');
  const { t } = useLang();


  return (
    <>
      <header className="sticky top-0 z-1 flex items-center justify-between border-b border-header-line bg-black px-20 py-0 max-header:px-7.5 max-header:py-1.25">
        <LogoContainer />
        <Navbar closeAside={() => setOpenSidePanel(false)} />
        <button
          type="button"
          aria-label="Открыть меню"
          aria-expanded={isSidePanel}
          onClick={() => setOpenSidePanel((prev) => !prev)}
          className="cursor-pointer hidden max-header:block"
        >
          <HiBars3 color="white" size={32} />
        </button>
        {/* фиктивный блок*/}
        <div className="flex gap-5 my-2 max-header:hidden">
          <SwitchLang  onClick={()=>{ setAuthTab('login'); SetModalOpen(true); }} />
          <button
            type="button"
            onClick={()=>{ setAuthTab('login'); SetModalOpen(true); }}
            className="h-9.5 w-19.75 rounded border
              border-logo-orange
              bg-surface-dark
              text-white
              transition-colors
              duration-300
              ease-in-out
              hover:bg-logo-orange
              hover:text-black
              active:bg-logo-orange
              active:duration-100 visible"
          >
            {t('header.login')}
          </button>
          <button type="button" className={"text-zinc-500 hover:text-zinc-200 transition-all"} onClick={()=>{ setAuthTab('register'); SetModalOpen(true); }}>{t('header.register')}</button>
        </div>
      </header>
      <AuthModal
        open={isModalOpen}
        initialTab={authTab}
        onClose={() => SetModalOpen(false)}
      />
      <SidePanel
        open={isSidePanel}
        onClose={() => setOpenSidePanel(false)}
        children={<button
            type="button"
            onClick={()=>{ setAuthTab('login'); SetModalOpen(true); }}
            className="h-9.5 w-19.75 rounded border align-middle
              border-logo-orange
              bg-surface-dark
              text-white
              transition-colors
              duration-300
              ease-in-out
              hover:bg-logo-orange
              hover:text-black
              active:bg-logo-orange
              active:duration-100 visible mx-auto"
          >
            {t('header.login')}
          </button>}
      />
      <main className='h-full'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/booking" element={<BookingPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;

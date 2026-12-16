import { createPortal } from 'react-dom';
import { useEffect } from 'react';

import SwitchLang from '../SwitchLang/SwitchLang';
import Navbar from '../Navbar/Navbar';

const SidePanel = ({ open, onClose, setOpenSidebar, children }) => {
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1050) {
        onClose();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, [onClose]);

  return createPortal(
    <div
      id="BG"
      className={`fixed inset-0 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      {/* Оверлей вынесен из <aside> в отдельный <button> —
          это убирает stopPropagation и проходит jsx-a11y */}
      <button
        type="button"
        aria-label="Закрыть меню"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-transparent"
      />

      <aside
        className={` fixed top-0 right-0 h-screen overflow-hidden bg-bg-bars pt-25 transition-[width] duration-300 ease-in-out ${
          open ? 'w-62.5' : 'w-0'
        }`}
      >

        <div className='flex flex-col align-middle justify-center'>
          <Navbar col={true} closeAside={onClose} />
          <SwitchLang StyleAside={true} setOpenModal={setOpenSidebar} />
          {children}
          
        </div>
      </aside>
    </div>,
    document.body,
  );
};

export default SidePanel;

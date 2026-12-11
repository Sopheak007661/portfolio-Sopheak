import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter } from 'react-router-dom';

// Language import fix
import Translation from '../src/components/ui/Tran_s/Translation';

import Head from './components/layout/Head';
import Body from './components/layout/Body';
import Foot from './components/layout/Foot'

// event header hide when scrolling down and show when scrolling up
function App() {
  
  const [checking, setCheck] = useState(false);

  const [hideHeader, setHideHeader] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // hide when scrolling down, show when scrolling up
      setHideHeader(currentY > lastScrollY.current && currentY > 80);
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
   
      <div 
        className={`
          pl-0 pr-0 
          md:pl-10 md:pr-10 overflow-x-clip
          min-h-screen
          ${checking ? 'bg-[#132238] text-[#FFFFFF]' : 'bg-white text-gray-900'}
        `}
      >
        <div className=" min-h-screen  font-['Kantumruy_Pro'] ">
          <BrowserRouter>
            <div>
              <header
                className={`top-0 sticky z-50 mx-auto transition-transform duration-300 ${
                  hideHeader ? '-translate-y-full' : ''
                }`}
              >
                  <Head
                    checking={checking} 
                    setCheck={setCheck} 
                  />
              </header>
              <Body 
                checking ={checking}
                setCheck = {setCheck}
              />
              <Foot />
            </div>
          </BrowserRouter>
        </div> 
      </div>
        
  );
}

export default App;
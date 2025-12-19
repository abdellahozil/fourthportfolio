import React, { useEffect, useState } from 'react'
import { Settings } from 'lucide-react'

const Switcher = () => {
    const [showSwitcher, setShowSwitcher] = useState(false)
    
    const changeColor = (rgb) => {
       document.documentElement.style.setProperty("--switcher", rgb);
       setShowSwitcher(false)
    };
 
    useEffect(() => {
      const handleScroll = () => {
        setShowSwitcher(false);
      };

      window.addEventListener("scroll", handleScroll);

      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }, []);
  return (
    <div className={`fixed top-20 left-0 w-[136px]  md:w-[200px] bg-card p-2 md:p-5 rounded-lg shadow-md border border-black/10 transform transition-all duration-300 ease-in-out ${showSwitcher ? "translate-x-[25px]" :  "-translate-x-full"}`}>
        <div className='flex flex-wrap gap-1 md:gap-0 md:justify-between'>
            <span className='inline-block  w-5 h-5 md:w-[30px] md:h-[30px] rounded-[50%] bg-[hsl(160_55%_45%)] cursor-pointer' onClick={() => changeColor("160 55% 45%")}></span>
            <span className='inline-block w-5 h-5 md:w-[30px] md:h-[30px] rounded-[50%] bg-[hsl(210_65%_55%)] cursor-pointer' onClick={() => changeColor("210 65% 55% ")}></span>
            <span className='inline-block w-5 h-5 md:w-[30px] md:h-[30px] rounded-[50%] bg-[hsl(350_70%_55%)] cursor-pointer' onClick={() => changeColor("350 70% 55%")}></span>
            <span className='inline-block w-5 h-5 md:w-[30px] md:h-[30px] rounded-[50%] bg-[hsl(195_55%_60%)] cursor-pointer' onClick={() => changeColor("195 55% 60%")}></span>
            <span className='inline-block w-5 h-5 md:w-[30px] md:h-[30px] rounded-[50%] bg-[hsl(250_47%_60%)] cursor-pointer' onClick={() => changeColor("250 47% 60%")}></span>
        </div>
        <div className='absolute top-[5px] md:top-3 cursor-pointer left-full ml-3 md:ml-7 rounded-full bg-card p-1 md:p-2' onClick={() => setShowSwitcher((prev) => !prev)}>
            <Settings  className="md:w-7 md:h-7 lg:w-8 lg:h-8 text-switcher" />
        </div>
        
    </div>
  )
}

export default Switcher
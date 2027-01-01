import React from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import Translation from '../../../components/ui/Tran_s/Translation';
import {t} from 'i18next';

function Project(){
    const {t} = useTranslation();
    return(
        <div className="w-full flex flex-col pt-0 pb-10 ">
             
            <div>
                <div
                        className='text-md font-bold text-[#0088FF]  p-5'>
                            <NavLink to='/' className='border-b-2 border-[#0088FF] text-[12px]'>{t('Home')}</NavLink>
                    </div>
            </div>

            <div className="flex flex-col gap-5 md:gap-20 items-center   ">
                    <div className="flex flex-col  gap-0 md:gap-10">
                         <h2 className="text-center font-bold text-lg md:text-2xl">{t('Project')}</h2>
                        <div className=" text-black/70 w-full gap-10 grid grid-cols-2 md:grid-cols-4  ">
                            <nav className="p-5 shadow-md shadow(0_5px_5px_gray) rounded-xl  hover:opacity-[0.9]  cursor-pointer hover:bg-black/5 active:scale-[1.1]  w-[200px] ">
                                <a href="https://sopheak.spstech.space" target="_blank" rel="noopener noreferrer" >
                                    <img src="https://i.ibb.co/TDXQBkKM/apple-touch-icon.jpg" alt="#goodday cafe" className="flex flex-row  mb-5  "/>
                                    <h3 className="font-medium text-lg md:text-xl font-sans"> goodday cafe </h3>
                                </a>
                            </nav>
                             <nav className="p-5 shadow-md shadow(0_5px_5px_gray) rounded-xl  hover:opacity-[0.9]  cursor-pointer hover:bg-black/5 active:scale-[1.1]  w-[200px] ">
                                <a href="https://transport.spstech.space" target="_blank" rel="noopener noreferrer" >
                                    <img src="https://i.ibb.co/CpgQ0MFd/default-logo.jpg" alt="#home mother" className="flex flex-row  mb-5  "/>
                                    <h3 className="font-medium text-lg md:text-xl font-sans"> home mother </h3>
                                </a>
                            </nav>
                             <nav className="p-5 shadow-md shadow(0_5px_5px_gray) rounded-xl  hover:opacity-[0.9]  cursor-pointer hover:bg-black/5 active:scale-[1.1]  w-[200px] ">
                                <a href="https://edu-student-8acd.vercel.app" target="_blank" rel="noopener noreferrer" >
                                    <img src="https://i.ibb.co/F43mGkCB/c27be6ea-8cd8-4d42-82c5-7d46549d0957-0d84879e.jpg" alt="#home mother" className="flex flex-row  mb-5  "/>
                                    <h3 className="font-medium text-lg md:text-xl font-sans text-center"> EDU</h3>
                                </a>
                            </nav>
                             <nav className="p-5 shadow-md shadow(0_5px_5px_gray) rounded-xl  hover:opacity-[0.9]  cursor-pointer hover:bg-black/5 active:scale-[1.1]  w-[200px] ">
                                <a href="https://pspmartonline.netlify.app" target="_blank" rel="noopener noreferrer" >
                                    <img src="https://i.ibb.co/6cV58gkN/Brand-Logo-Bn-B4-M84v.jpg" alt="#home mother" className="flex flex-row  mb-5 "/>
                                    <h3 className=" text-center font-medium text-lg md:text-xl font-sans"> PSP Mart</h3>
                                </a>
                            </nav>
                           
                        </div>
                    </div>
            </div>
        </div>
       
    )
}

export default Project;


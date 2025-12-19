import React, { useRef, useEffect } from 'react'
import AnimatedTitle from './AnimatedTitle'
import avatar from "../assets/man-avatar-removebg-preview.png"
import VanillaTilt from "vanilla-tilt";
import {ArrowDown} from "lucide-react"

const Home = () => {
    const tiltRef = useRef(null)

    useEffect(() => {
        VanillaTilt.init(tiltRef.current, {
          max: 15,
          speed: 400,
          glare: true,
          "max-glare": 0.4,
    }, []);
    })
  return (
    <section id="home" className='relative min-h-screen flex items-center'>
        <div className='container mx-auto '>
            <div className='grid md:grid-cols-2 gap-10 items-center z-10'>
                <div className='flex flex-col items-center md:items-start gap-y-2.5 text-center md:text-left '>
                    <h1 className='text-title font-semibold text-2xl md:text-4xl tracking-tight mb-0 md:mb-5 opacity-0    animate-fade-in-delay-2 '>Hello, my name is <span className='font-clicker text-glow text-switcher'>Abdellah     <span>Hero</span></span></h1>
                    <div className='opacity-0 animate-fade-in-delay-3 '>
                        <AnimatedTitle />
                    </div>
                    <p className="text-[14px] md:text-xl text-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-4 mb-7 px-6 md:px-0">I'm creative developer based in Agadir, and I'm very passionate to my work.</p>
                    <a href="#contact" className="group font-body w-fit text-[1rem] md:text-[1.2rem] outline-none border-none bg-btn text-white py-2 px-4 md:py-4 md:px-7 rounded-xl font-medium flex items-center gap-2 opacity-0 animate-fade-in-delay-4">   
                     Say Hello
                        <svg
                  className='w-6 h-6 z-10 text-white transition-transform duration-300 group-hover:translate-x-1'
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M14.2199 21.9352C13.0399 21.9352 11.3699 21.1052 10.0499 17.1352L9.32988 14.9752L7.16988 14.2552C3.20988 12.9352 2.37988 11.2652 2.37988 10.0852C2.37988 8.91525 3.20988 7.23525 7.16988 5.90525L15.6599 3.07525C17.7799 2.36525 19.5499 2.57525 20.6399 3.65525C21.7299 4.73525 21.9399 6.51525 21.2299 8.63525L18.3999 17.1252C17.0699 21.1052 15.3999 21.9352 14.2199 21.9352ZM7.63988 7.33525C4.85988 8.26525 3.86988 9.36525 3.86988 10.0852C3.86988 10.8052 4.85988 11.9052 7.63988 12.8252L10.1599 13.6652C10.3799 13.7352 10.5599 13.9152 10.6299 14.1352L11.4699 16.6552C12.3899 19.4352 13.4999 20.4252 14.2199 20.4252C14.9399 20.4252 16.0399 19.4352 16.9699 16.6552L19.7999 8.16525C20.3099 6.62525 20.2199 5.36525 19.5699 4.71525C18.9199 4.06525 17.6599 3.98525 16.1299 4.49525L7.63988 7.33525Z"
                    fill="var(--container-color)"
                  ></path>
                  <path
                    d="M10.11 14.7052C9.92005 14.7052 9.73005 14.6352 9.58005 14.4852C9.29005 14.1952 9.29005 13.7152 9.58005 13.4252L13.16 9.83518C13.45 9.54518 13.93 9.54518 14.22 9.83518C14.51 10.1252 14.51 10.6052 14.22 10.8952L10.64 14.4852C10.5 14.6352 10.3 14.7052 10.11 14.7052Z"
                    fill="#000"
                  ></path>
                        </svg>
                    </a>
                </div>
                <div className='flex items-center justify-center opacity-0 animate-fade-in-delay-3'>
                    <img ref={tiltRef} src={avatar} alt="" className='h-46 w-44 md:h-72 md:w-54 rounded-2xl ' />
                </div>
            </div>
            <div className='absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce'>
               <a href="#contact">
                 <ArrowDown className='h-7 w-7 text-switcher rounded-full border-3 border-solid border-switcher cursor-pointer'/>
               </a>
            </div>
        </div>
    </section>
  )
}

export default Home
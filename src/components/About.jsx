import {React} from 'react'
import avatar from "../assets/man-avatar-removebg-preview.png"
import { BiAward, BiBriefcaseAlt,  BiSupport  } from "react-icons/bi";
import { motion } from "framer-motion";


const About = () => {
    
  return (
    <section id="about" className='min-h-screen pt-17'>
        <h2 data-aos="zoom-in-up" className='text-3xl md:text-4xl font-bold text-center mb-15 md:mb-20'>About <span className='text-switcher opacity-0 animate-fade-in-delay-1'>Me</span>
        </h2>
        <div className='container grid md:grid-cols-[auto_1fr] lg:grid-cols-2 gap-10 items-center lg:pl-0 mx-auto'>
            {/* left side  */}
            <div className='mx-auto'>
                <motion.img 
                src={avatar} 
                alt="" 
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                viewport={{ amount: 0.3 }}
                className='h-46 w-44 md:h-72 md:w-54 rounded-2xl ' 
                />
            </div>
            {/* right side  */}
            <motion.div 
            initial={{ opacity: 0, x: +100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ amount: 0.3 }}
            className='flex flex-col gap-10 bg-primary/10 gradient-border gap-y-4 p-5 md:p-8 rounded-lg mx-2.5 sm:mx-10 md:mx-0 transition-transform duration-300 ease-out hover:scale-105'>
                <div className='flex flex-col gap-5 '>
                    <div className='flex items-center justify-between card-hover bg-card p-3 md:p-4 shadow-md border border-black/10 gap-4'>
                        <div className='flex items-center'>
                            <BiAward className="text-[1.5rem] text-switcher" />
                            <h3 className="font-semibold text-[16px] md:text-lg text-switcher">Experience</h3>
                        </div>
                        <span className="inline-block text-[16px] font-semibold">1 Years working</span>
                    </div>
                    <div className='flex items-center justify-between card-hover bg-card p-3  md:p-4 shadow-md border border-black/10'>
                        <div className='flex items-center'>
                            <BiSupport className="text-[1.5rem] text-switcher" />
                            <h3 className="font-semibold text-[16px] text-lg text-switcher">Support</h3>
                        </div>
                        <span className="inline-block text-[16px] font-semibold">Online 24/7</span>
                    </div>
                    <div className='flex items-center justify-between card-hover bg-card p-3 md:p-4 shadow-md border border-black/10'>
                        <div className='flex items-center'>
                            <BiBriefcaseAlt className="text-[1.5rem] text-switcher"/>
                            <h3 className="font-semibold text-[16px] text-lg text-switcher">Completed</h3>
                        </div>
                        <span className="inline-block text-[16px] font-semibold">4 Projects</span>
                    </div>
                </div>
                <div className='text-left pt-3'>
                    <h1 className='font-semibold text-[14px] md:text-lg'>Who I Am</h1>
                    <p className="text-muted-foreground text-[14px] md:text-[18px]">Frontend developer, I create web pages with UI / UX user interface, I have year of experience and many Clients are happy with projects carried out.</p>
                </div>
            </motion.div>
        </div>
    </section>
  )
}

export default About
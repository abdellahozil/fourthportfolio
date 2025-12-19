import React from 'react'
import { projectsData } from './Data'
import { ArrowRight } from 'lucide-react'

const Project = () => {
  return (
    <section id="projects" className='min-h-screen px-6 pt-15'>
        <h2 data-aos="zoom-in-up" className='text-3xl md:text-4xl font-bold text-center mb-15 md:mb-20'>My <span className='text-switcher opacity-0 animate-fade-in-delay-1'>Projects</span>
        </h2>
        <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[repeat(2,max-content)] lg:gap-10 md:gap-5 items-center justify-center px-5 md:px-10 lg:px-0'>
            {
                projectsData.map((item) => (
                    <div data-aos="fade-up" className='bg-primary/10 border border-black/10 p-4 pb-2 rounded-2xl w-fit lg:w-full mb-5 md:mb-0 mx-auto lg:mx-0' key={item.id}>
                        <img src={item.image} alt="heroshop" className='w-[300px] h-[190px] lg:w-[360px] lg:h-[236.25px] rounded-2xl mb-2' />
                        <h3 className='font-semibold text-switcher text-[16px] md:text-lg text-left'>{item.title}</h3>
                        <a href={item.url} target='_blank' rel='noopener noreferrer' className='text-[16px] md:text-lg text-muted-foreground text-gray-400 flex items-center  gap-1 font-semibold group'>
                            Demo <ArrowRight className='h-5 w-5 rounded-full transfrom translate-y-0.5 transition-transform group-hover:translate-x-1'/>
                        </a>
                    </div>
                )) 
            }
        </div>
    </section>
  )
}

export default Project
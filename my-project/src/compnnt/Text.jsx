import React from 'react'
import { Most } from './All'

const Text = () => {
    return (
        <section className={Most.Homestyle} id="text" id="text  dark:bg-black dark:text-white">
            <div className=' flex items-center flex-col max-w-4xl flex-1 font-bold'>
                <p className=" text-base">hello</p>
                <h1 className='  text-4xl sm:text-5xl text-center'> Testimonus</h1>
                <figure className='my-12 '>
                    <blockquote className='bg-teal-700  dark:bg-block text-white dark:text-gray-300 relative 
                     rounded-4xl flex text-left py-6 px-4'>
                        <p className='text-2xl 
                          before:top-o before:left-0 before:content-[``]
                           before:translate-y-2 before:translate-x-2
                          before:absolute before:font-bold after:bt after:right-0 after:content-[``]
                          after:absolute after:font-bold after:translate-y-2 after:translate-x-2
                                         '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto,
                            quod non! Voluptatem porro, corrupti
                            Lorem ipsum dolor s.it amet consectetur adipisicing elit. Alias itaque
                            temporibus dicta? Labore doloremque at est, perspiciatis cupiditate
                            ipsum  adipisci autem aspernatur praesentium expedita</p>
                    </blockquote>
                    <figcaption className=' text-1xl  sm:text-2xl italic text-right  text-taupe-600' >Lorem ipsum dolor sit amet consectetur</figcaption>
                </figure>
                <br className=' w-1/2 bg-black h-0.5 dark:bg-white' />
                <figure className='my-12'>
                    <blockquote className=' bg-teal-700 dark:bg-block text-white dark:text-gray-300 relative rounded-4xl py-6 px-4'>
                        <p className='
                        text-2xl
                          before:top-o before:left-0 before:content-[``]
                           before:translate-y-2 before:translate-x-2
                          before:absolute before:font-bold after:bt after:right-0 after:content-[``]
                          after:absolute after:font-bold after:translate-y-2 after:translate-x-2'>
                            Lorem ipsum dolor s.it amet consectetur adipisicing elit. Alias itaque
                            temporibus dicta? Labore doloremque at est, perspiciatis cupiditate
                            ipsum  adipisci autem aspernatur
                            voluptates error at perferendis
                            voluptate. Quis est ratione ipsum dolor vitae rem eum!</p>

                    </blockquote>
                    <figcaption className=' text-1xl  sm:text-2xl italic text-right  text-taupe-600' >Lorem ipsum dolor sit amet consectetur</figcaption>
                </figure>
                <br className=' w-1/2 bg-black h-0.5 dark:bg-white' />
                <figure className='my-12'>
                    <blockquote className=' bg-teal-700 dark:bg-block text-white dark:text-gray-300 relative rounded-4xl py-6 px-4'>
                        <p className='
                        text-2xl
                          before:top-o before:left-0 before:content-[``]
                           before:translate-y-2 before:translate-x-2
                          before:absolute before:font-bold after:bt after:right-0 after:content-[``]
                          after:absolute after:font-bold after:translate-y-2 after:translate-x-2'>
                            Lorem ipsum dolor s.it amet consectetur adipisicing elit. Alias itaque
                            temporibus dicta? Labore doloremque at est, perspiciatis cupiditate
                            ipsum  adipisci autem aspernatur
                            Lorem ipsum dolor s.it amet consectetur adipisicing elit. Alias itaque
                            temporibus dicta? Labore doloremque at est, perspiciatis cupiditate
                            ipsum  adipisci autem aspernatur
                            voluptates error at perferendis
                            voluptate. Quis est ratione ipsum dolor vitae rem eum!</p>

                    </blockquote>
                    <figcaption className=' text-1xl  sm:text-2xl italic text-right  text-taupe-600' >Lorem ipsum dolor sit amet consectetur</figcaption>
                </figure>
            </div>
        </section>
    )
}

export default Text

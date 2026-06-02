import React from 'react'
import m2 from "../assets/m2.png"

const Home = () => {
    return (
        <section className=' w-full py-6 px-4  flex justify-center items-center font-bold'>
            <div className=' max-w-4xl flex flex-col sm:flex-row  gap-6 items-center'>
                <div className=' w-1/2'>
                    <img src={m2} alt="" className='w-full' />
                </div>
                <div className='w-1/2'>
                    <h1 className='text-center sm:text-left text-3xl sm:text-4xl '> We boldy Go there No Rockets Has Gone BEfore</h1>
                    <p className='text-2xl text-center sm:text-left mt-6'> Lorem ipsum dolor<span className=' dark:text-indigo-800 text-indigo-400'>sit amet consectetur adipisicing elit.</span>  Ducimus,
                        numquam atque adipisci ut sequi nam. Assumenda
                        ducimus aut quaerat repellat.</p>
                    <p className='text-2xl mt-6 text-center'> Thice Acme Rockets</p>
                </div>
            </div>
        </section>
    )
}
export default Home

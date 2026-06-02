import React from 'react'
import { Most } from './All'

const Form = () => {
    return (
        <section className={`  py-6 px-4  my-12 font-bold `} id="form">

            <h1 className='  text-4xl sm:text-5xl text-center text-black  mb-6'>Contat us</h1>
            <form className='flex flex-1 flex-col items-left justify-between m-auto
                      rounded-2xl text-3xl font-bold  max-w-4xl py-6 px-4'>
                <label className='mb-6' for="sub" > Subject :</label>
                <input id="sub" className='border border-gray-500 mb-6 rounded-2xl w-full py-6 px-4 bg-white focus:outline-none' placeholder='Enter Your Name' />
                <label className='mb-6'> Masseges :</label>
                <textarea cols={30} rows={10} className=' border  border-gray-600  mb-6 focus:outline-none rounded-2xl p-6 px-4  w-full' placeholder='Enter Your masseg'>
                </textarea>
                <button className=' w-48  justify-self-start px-10 py-6 bg-teal-800 text-taupe-50 font-bold text-3xl text-center  rounded-2xl'>Submite</button>
            </form>

        </section>
    )
}

export default Form

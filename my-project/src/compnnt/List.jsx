import React from 'react'
import { Most } from './All'
import m1 from "../assets/m1.png"


const List = () => {
    return (
        <div className={`${Most.Homestyle} my-12 `} id="list">
            <div className=' max-w-4xl m-auto   font-bold'>
                <h1 className='  text-4xl sm:text-5xl text-center'>Our Content</h1>
                <ul className='flex flex-col sm:flex-row gap-6 text-2xl mt-6 items-center'>
                    <li className='   rounded-2xl p-[10px] w-2/3 sm:w-5/6 flex flex-col items-center border border-solid border-amber-50'>
                        <img src={m1} alt="" className='w-1-/2' />
                        <h1 className='text-3xl '> Expolres</h1>
                        <p className=' text-2xl sm:hidden block text-center'> $</p>
                        <p className='  text-[20px] sm:block hidden mt-6 text-center'> Affredable Explortion </p>
                    </li>
                    <li className=' rounded-2xl  p-[10px] w-2/3 sm:w-5/6 flex flex-col items-center border border-solid border-amber-50'>
                        <img src={m1} alt="" className='w-1-/2' />
                        <h1 className='text-3xl '> Expolres</h1>
                        <p className=' text-2xl sm:hidden block'> $$</p>
                        <p className=' text-[20px] sm:block hidden mt-6 text-center'> Affredable Explortion </p>
                    </li>
                    <li className=' rounded-2xl p-[10px] w-2/3 sm:w-5/6 
                    flex flex-col  justify-left  items-center border border-solid border-amber-50'>
                        <img src={m1} alt="" className='w-1-/2' />
                        <h1 className='text-3xl '> Expolres</h1>
                        <p className=' text-2xl sm:hidden block'> $$$</p>
                        <p className='  text-[20px] sm:block hidden mt-6 text-center'> Affredable Explortion </p>
                    </li>
                </ul>
            </div>
        </div>)
}
export default List

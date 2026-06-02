import React from 'react'
import { useState } from 'react'
import { IoMenuSharp } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import m3 from '../assets/m3.png'
const Navbar = () => {
    const [toggle, settoggle] = useState(false)
    return (
        <div>
            <nav className='w-full flex justify-center items-center top-0   sticky z-50 bg-teal-800 text-white h-25'>
                <div className='max-w-4xl flex-1 m-auto flex justify-between items-center py-6 px-4'>
                    <div className='flex items-center justify-start '> <img src={m3} alt="Rocket" className=' w-8 h-8' /> <h1 className='text-2xl'> Acm Rocketes</h1> </div>
                    <ul className='  hidden sm:flex items-center gap-3 text-1xl text-white '>
                        <li ><a href='#list'>Our Rockets</a></li>
                        <li ><a href='#text'>Teatimonilse</a></li>
                        <li ><a href='#form'>Contact Us</a></li>
                        <li className=' ml-2.5'><a href='footer'>Footer</a></li>
                    </ul>
                    <p className='flex justify'></p>
                    <div className='flex sm:hidden  justify-end'>
                        <div className='   text-3xl flex justify-center items-center transition-all '
                            onClick={() => { settoggle((per) => (!per)) }}>
                            {toggle ? <IoMdClose /> : <IoMenuSharp />}
                        </div>

                        <ul className={`${toggle ? "flex" : "hidden"}   
                        
                        bg-black  min-h-screen min-w-screen 
                         absolute items-center  gap-40 text-4xl py-30 
                       flex-col  top-25 right-0`} >
                            <li onClick={() => { settoggle((per) => (!per)) }}><a href='#list'>Our Rockets</a></li>
                            <li onClick={() => { settoggle((per) => (!per)) }}><a href='#text'>Teatimonilse</a></li>
                            <li onClick={() => { settoggle((per) => (!per)) }}><a href='#form'>Contact Us</a></li>
                            <li onClick={() => { settoggle((per) => (!per)) }} className=' ml-2.5 hover:text-taupe-400'><a href='footer'>Footer</a></li>
                        </ul>
                    </div>


                </div>
            </nav >
        </div>
    )
}

export default Navbar

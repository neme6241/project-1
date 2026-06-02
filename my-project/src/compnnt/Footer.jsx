import React from 'react'

const Footer = () => {
    return (
        <div className=' w-full  bg-teal-800' id="footer">
            <div className=' max-w-4xl flex flex-1 flex-col sm:flex-row  gap-6 justify-between
            px-[20px]
             items-center font-bold m-auto py-6'>
                <address className=' flex flex-col justify-between items-center '>
                    <h1>Acm Rocket powered prodects </h1>
                    555 store wy
                    <p>farifleid New Jersey 12345-5555</p>
                    Email incuris@AcmeRockets.com
                    <p>phone:55555-44-55555</p>
                </address>
                <ul className=' hidden md:flex justify-between items-center flex-col '>
                    <li> Our Rockets</li>
                    <li> Teatimounte</li>
                    <li>Contact ous </li>
                </ul>
                <div className='flex justify-between items-center font-bold flex-col'>
                    <p> Copyright@ 2026</p>
                    all Right Resevet
                </div>
            </div>
        </div>
    )
}

export default Footer

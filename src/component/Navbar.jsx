import React from 'react'

export const Navbar = () => {
    return (
        <div>      <nav className='flex gap-4 justify-between md:px-[80px] px-2 py-4'>
            <span className='md:text-3xl text-xl font-bold '>CS - Ticket System</span>
            <div className='flex justify-center items-center'>
                <ul className='md:flex gap-4 hidden'>
                    <li><a href="#" className=''>Home</a></li>
                    <li><a href="#" className=''>FAQ</a></li>
                    <li><a href="#" className=''>Changelog</a></li>
                    <li><a href="#" className=''>Blog</a></li>
                    <li><a href="#" className=''>Download</a></li>
                    <li><a href="#" className=''>Contact</a></li>
                </ul>
                <button className="text-white font-bold px-4 py-2 rounded mx-5 
                   bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
                    + New Ticket
                </button>
            </div>
        </nav></div>
    )
}

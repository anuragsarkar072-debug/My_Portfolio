import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import BantuFace from './Bantu Face.png'


const Header = (props) => {
    const [open, setOpen] = useState(false);

    return (
        <div className=''>  {/*flex flex-col*/}
            <div className='flex items-center justify-between px-3 min-h-15'>
                {/* icon/Logo */}
                <div className='flex h-15 w-15 m-2 rounded-full bg-gradient-to-r
                        from-emerald-400 via-blue-500 to-purple-500 p-0.5'>
                    <img src={BantuFace} alt="Anurag's Profile" className='w-full rounded-full' />
                </div>


                {/* Desktop Nav */}
                <div className='not-sm:hidden'>
                    <ul className="nav justify-content-center flex gap-8 ">
                        <li className="nav-item hover:text-blue-950 rounded-2xl hover:bg-blue-200 hover:bg-blend-color hover:test-bold transition-all duration-300 p-2 active:scale-90 active:bg-blue-300">
                            <Link className="nav-link" to="/">About</Link>
                        </li>
                        <li className="nav-item hover:text-blue-950 rounded-2xl hover:bg-blue-200 hover:bg-blend-color hover:test-bold transition-all duration-300 p-2 active:scale-90 active:bg-blue-300">
                            <Link className="nav-link" to="/projects">Projects</Link>
                        </li>
                        <li className="nav-item hover:text-blue-950 rounded-2xl hover:bg-blue-200 hover:bg-blend-color hover:test-bold transition-all duration-300 p-2 active:scale-90 active:bg-blue-300">
                            <Link className="nav-link" to="/contact">Contact</Link>
                        </li>
                    </ul>
                </div>

                <div className="flex gap-3">
                    <button className="false text-xl curser-pointer sm:hidden pr-3 "
                        onClick={() => setOpen(!open)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-list" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5" />
                        </svg>
                    </button>
                </div>
            </div>


            {/* Mobile Nav */}
            {open && (<div className='sm:hidden flex flex-col text-right pr-4'>
                <ul className="nav justify-conten flex flex-col text-xl ">
                    <li className="nav-item hover:text-blue-950 rounded-2xl hover:bg-blue-200 hover:bg-blend-color hover:test-bold transition-all duration-200 p-2 active:scale-90 active:bg-blue-300">
                        <Link className="nav-link" onClick={() => setOpen(!open)} to="/">about</Link>
                    </li>
                    <li className="nav-item hover:text-blue-950 rounded-2xl hover:bg-blue-200 hover:bg-blend-color hover:test-bold transition-all duration-300 p-2 active:scale-90 active:bg-blue-300">
                        <Link className="nav-link" onClick={() => setOpen(!open)} to="/projects">projects</Link>
                    </li>
                    <li className="nav-item hover:text-blue-950 rounded-2xl hover:bg-blue-200 hover:bg-blend-color hover:test-bold transition-all duration-300 p-2 active:scale-90 active:bg-blue-300">
                        <Link className="nav-link" onClick={() => setOpen(!open)} to="/contact">contact</Link>
                    </li>
                </ul>
            </div>)}
        </div>

    )
}

export default Header

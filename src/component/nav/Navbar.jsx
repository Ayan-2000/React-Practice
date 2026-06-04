import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { IoIosArrowDown } from 'react-icons/io'

const Navbar = () => {
    const [dropdown, SetDropdown] = useState(false)
    return (
        <div>
            <nav>
                <div className='flex items-center justify-center gap-4 bg-gray-400 rounded-lg p-4 font-bold w-fit'>
                    <Link to="/" className='bg-gray-100 hover:bg-gray-200 cursor-pointer p-4 items-center rounded-lg'>Home</Link>
                    <div className='relative flex items-center justify-center'>
                        <button className='bg-gray-100 hover:bg-gray-200 cursor-pointer p-4 items-center rounded-lg flex justify-center' onClick={() => SetDropdown(!dropdown)}>Practice Components <IoIosArrowDown className={`${dropdown ? 'rotate-180' : ''}`} />
                        </button>
                        {
                            dropdown && (
                                <div className='flex-col absolute top-full left-0 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50'>
                                    <Link to='/accordion' className='block px-4 py-2 hover:bg-gray-50'>Accordion</Link>
                                    <Link to='/background' className='block px-4 py-2 hover:bg-gray-50'>Background</Link>
                                    <Link to='/button' className='block px-4 py-2 hover:bg-gray-50'>Button</Link>
                                    <Link to='/character-counter' className='block px-4 py-2 hover:bg-gray-50'>CharacterCounter</Link>
                                    <Link to='/checkbox' className='block px-4 py-2 hover:bg-gray-50'>Checkbox</Link>
                                    <Link to='/condition-button' className='block px-4 py-2 hover:bg-gray-50'>ConditionButton</Link>
                                    <Link to='/darkmode' className='block px-4 py-2 hover:bg-gray-50'>DarkMode</Link>
                                    <Link to='/fetch-data' className='block px-4 py-2 hover:bg-gray-50'>FetchData</Link>
                                    <Link to='/form-validation' className='block px-4 py-2 hover:bg-gray-50'>FormValidation</Link>
                                    <Link to='/input' className='block px-4 py-2 hover:bg-gray-50'>Input</Link>
                                    <Link to='/live-search-filter' className='block px-4 py-2 hover:bg-gray-50'>LiveSearchFilter</Link>
                                    <Link to='/parent-communication' className='block px-4 py-2 hover:bg-gray-50'>ParentCommunication</Link>
                                    <Link to='/password' className='block px-4 py-2 hover:bg-gray-50'>Password</Link>
                                    <Link to='/props-drilling' className='block px-4 py-2 hover:bg-gray-50'>PropsDrilling</Link>
                                    <Link to='/time' className='block px-4 py-2 hover:bg-gray-50'>Time</Link>
                                    <Link to='/timer' className='block px-4 py-2 hover:bg-gray-50'>Timer</Link>
                                    <Link to='/todo' className='block px-4 py-2 hover:bg-gray-50'>Todo</Link>
                                    <Link to='/toggle-button' className='block px-4 py-2 hover:bg-gray-50'>ToggleButton</Link>
                                </div>
                            )
                        }
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
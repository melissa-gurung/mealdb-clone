import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div className='flex items-center justify-between bg-taupe-900'>
      <img src="src/assets/logo.svg" alt="Logo" className='h-25 w-50 p-1 ml-10'/>
      <ul className='flex items-center bg-taupe-900 text-white text-l'>
        <li><NavLink to="/" className='bg-red-500 rounded-sm m-5 p-1'>Home</NavLink></li>
        <li><a href="https://www.themealdb.com/api.php" className='m-5 p-1.5 hover:bg-red-500'>API</a></li>
        <li>
            <div>
                <form action="/browse/search" role='form'> <input type="text" placeholder='Search' className='m-7  bg-white text-black w-25 rounded-sm p-0.5'/> </form>
            </div>
        </li>
      </ul>
    </div>
  )
}

export default Header

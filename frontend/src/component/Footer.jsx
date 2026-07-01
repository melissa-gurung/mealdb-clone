import React from 'react'
import { NavLink } from 'react-router-dom';
import { BiLogoFacebookSquare } from "react-icons/bi";
import { FaSquareTwitter } from "react-icons/fa6";
import { AiFillDiscord } from "react-icons/ai";

const Footer = () => {
  return (
    <footer className='bottom-0 bg-taupe-950 text-white pt-6'>
      <div className='flex justify-between mx-10'>
        <div>
          <p>&copy; 2026 TheMealDB</p>
          <p>Proudly built in the UK 🇬🇧</p>
        </div>
        <div className='items-center'>
          <div>
            <ul className='flex items-center justify-center pb-5'>
              <li><p>Socials:</p></li>
              <li><NavLink to="https://www.facebook.com/TheDataDB/"><BiLogoFacebookSquare className='fill-blue-700 size-5' /></NavLink></li>
              <li><NavLink to="https://twitter.com/TheAudioDB"><FaSquareTwitter className='fill-blue-300 size-5' /></NavLink></li>
              <li><NavLink to="https://discord.com/invite/pFvgaXV"><AiFillDiscord className='fill-purple-300 size-5'/></NavLink></li>
            </ul>
          </div>
          <div>
            <ul className='flex items-center pb-6'>
              <li><a href="https://www.thecocktaildb.com/"><img src="src/assets/cocktail.png" alt="cocktaildb" /></a></li>
              <li><a href="http://www.theaudiodb.com/"><img src="src/assets/audio.png" alt="audiodb" /></a></li>
              <li><a href="https://www.thesportsdb.com/"><img src="src/assets/sports.png" alt="sportsdb" /></a></li>
            </ul>
          </div>
        </div>
        <div>
          <ul className='flex items-center gap-2'>
            <li><a href="https://www.themealdb.com/terms_of_use.php">Terms</a></li>
            <li><a href="https://www.themealdb.com/privacy_policy.php">Privacy</a></li>
            <li><a href="https://www.themealdb.com/contact.php">Contact</a></li>
            <li><a href="https://www.themealdb.com/refunds.php">Refunds</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer

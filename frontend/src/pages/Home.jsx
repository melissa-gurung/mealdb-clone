import React from 'react'
import Latestmeal from './Latestmeal'
import PopularIngredients from './PopularIngredients'
import RandomMeal from './RandomMeal'
import RandomIngredients from './RandomIngredients'
import Name from './Name'
import Country from './Country'

const Home = () => {
  return (
    <div className=''>
      <main className='bg-taupe-900 text-white justify-center p-1 flex flex-col items-center'>
        <div className='flex items-center justify-between'>
          <div>
            <img src="src/assets/meal.png" alt="meal" />
          </div>
          <div className='text-center'>
            <h1 className='text-4xl font-semibold'>Welcome to TheMealDB</h1>
            <p>Welcome to TheMealDB: An open, crowd-sourced database of recipes from around the world. <br /> We offer a <span className='text-orange-400 cursor-pointer hover:text-yellow-200'>free recipe API </span>for anyone wanting to use it, with additional premium features if required.</p>
            <div>
              <button className='bg-green-400 m-5 rounded-sm p-1.5'>Free API</button>
              <button className='bg-yellow-400 m-5 rounded-sm p-1.5'>Go Premium</button>
            </div>
            <p>Click above to upgrade the free Recipe API to premium for <span className='text-orange-400 cursor-pointer hover:text-yellow-200'>$10 lifetime one-off </span><br /> 293 premium supporters.</p>
          </div>
          <div>
            <img src="src/assets/meal.png" alt="meal" />
          </div>
        </div>
        <div className='flex justify-center'>
          <img src="src/assets/line.jpg" alt="line" className='w-330 pb-7' />
        </div>
        <div className=' text-center'>
          <input type="text" placeholder='Search for a Meal.....' className='bg-white text-black w-60 rounded-sm p-1'/> <br />
          <div className='flex items-center justify-center gap-x-3 mt-5 mb-5'>
            <img src="src/assets/mealicon.png" alt="meal1" />
            <p>Total Meals: 598</p>
            <img src="src/assets/meal-icon4.png" alt="meal2" />
            <p>Total Ingredients: 877</p>
            <img src="src/assets/image2.png" alt="meal3" />
            <p>Images: 598</p>
          </div>
        </div>
        <div className='flex justify-center'>
          <img src="src/assets/line.jpg" alt="line" className='w-330 mb-3' />
        </div>
        <div className='justify-center'>
          <div className='flex justify-center'>
          <h5 className='text-xl font-semibold'>Latest Meals</h5>
          </div>
          <Latestmeal/>
        </div>
        <div className='flex justify-center'>
          <img src="src/assets/line.jpg" alt="line" className='w-330 mb-3 mt-8' />
        </div>
        <div>
          <div className='flex justify-center'>
            <h5 className='text-xl font-semibold'>Popular Ingredients</h5>
          </div>
          <PopularIngredients/>
        </div>
        <div className='flex justify-center'>
          <img src="src/assets/line.jpg" alt="line" className='w-330 mb-3 mt-8' />
        </div>
        <div>
          <div className='flex justify-center'>
            <h5 className='text-xl font-semibold'>Random Meals</h5>
          </div>
          <RandomMeal/>
        </div>
        <div className='flex justify-center'>
          <img src="src/assets/line.jpg" alt="line" className='w-330 mb-3 mt-8' />
        </div>
        <div>
          <div className='flex justify-center'>
              <h5 className='text-xl font-semibold'>Random Ingredients</h5>
          </div>
          <RandomIngredients/>
        </div>
        <div className='flex justify-center'>
          <img src="src/assets/line.jpg" alt="line" className='w-330 mb-3 mt-8' />
        </div>
        <div>
          <div>
            <h5 className='text-xl font-semibold text-center'>Browse Country</h5>
          </div>
          <Country/>
          <div>
            <h5 className="text-xl font-semibold text-center mb-4">Browse By Name</h5>
          </div>
          <Name/>
        </div>
      </main>
    </div>
  )
}

export default Home

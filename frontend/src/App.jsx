import React from 'react'
import Mainlayout from './component/Mainlayout'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Categories from './pages/Categories'
import CategoriesDescription from './pages/CategoriesDescription'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Mainlayout/>}>
        <Route index element={<Home/>}/>
        <Route path='/categories/:name' element={<Categories/>}/>
        <Route path='/category-description/:id' element={<CategoriesDescription/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App

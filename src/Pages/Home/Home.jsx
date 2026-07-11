import React from 'react'
import { useState } from 'react'
import "./home.css"
import Header from '../../Components/Header/Header'
import Explore from '../../Components/ExploreMenu/Explore'
import FoodDisplay from '../../Components/FoodDisplay/FoodDisplay'
import Footer from '../../Components/Footer/Footer'

function Home() {
  const[category, setCategory] = useState("All")
  console.log(category);
  return (
    <div>
      <Header></Header>
      <Explore currentCategory={category} newCategory={setCategory}></Explore>
      <FoodDisplay currentCategory={category}></FoodDisplay>
    </div>
  )
}

export default Home

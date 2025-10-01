import React, { useState } from 'react'
import AddRecipe from './Components/AddRecipe'
import DispalyRecipe from './Components/DispalyRecipe'

const App = () => {
  const [recipes, setRecipes] = useState([])

  // function to add recipe
  const handleAddRecipe = (recipe) => {
    if (recipe.trim() !== "") {
      setRecipes([...recipes, recipe])
    }
  }

  console.log(import.meta.env.VITE_API_KEY)

  return (
    <div className="flex gap-5 p-6">
      {/* Left Side → AddRecipe */}
      <AddRecipe onAdd={handleAddRecipe} />

      {/* Right Side → DisplayRecipe */}
      <DispalyRecipe recipes={recipes} />
    </div>
  )
}

export default App
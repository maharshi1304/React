import {configureStore} from '@reduxjs/toolkit'
import myRecipeSliceReducer from "./RecipeSlice"
const store = configureStore({
  reducer : {
     recipe : myRecipeSliceReducer
  }
})

export default store 

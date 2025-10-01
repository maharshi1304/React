// AddRecipe.jsx
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addRecipe } from "../RecipeSlice";

const AddRecipe = () => {
  const [inputText, setInputText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (inputText.length == 0) 
        {
          return
        }
        dispatch(addRecipe(inputText));
        setInputText("");
  };

  return (
    <div className="w-full md:w-1/2 p-6 bg-sky-200 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Add Recipe</h2>

      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Type a recipe..."
        className="w-full p-3 border rounded mb-4"
      />

      <button
        onClick={handleAdd}
        className="px-6 py-3 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600"
      >
        Add Recipe
      </button>
    </div>
  );
};

export default AddRecipe;
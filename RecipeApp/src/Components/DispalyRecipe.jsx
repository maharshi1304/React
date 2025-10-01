const RecipeApp = () => {
  const [recipes, setRecipes] = useState([]);

  const handleAddRecipe = (recipe) => {
    setRecipes([...recipes, recipe]);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 max-w-5xl mx-auto mt-10">
      {/* Left: AddRecipe */}
      <AddRecipe onAdd={handleAddRecipe} />

      {/* Right: DispalyRecipe */}
      <DispalyRecipe recipes={recipes} />
    </div>
  );
};

export default RecipeApp;


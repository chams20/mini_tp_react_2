import "./Recipe.css";

function Recipe(props) {
  const selected = props.selectedIngredients;

  const recipes = [
    {
      name: "🍰 Gâteau",
      ingredients: ["farine", "sucre"],
      image: "/img/cake.png"
    },
    {
      name: "🥮 Flan",
      ingredients: ["lait", "oeufs"],
      image: "/img/flan.png"
    },
    {
      name: "🥞 Crêpes",
      ingredients: ["farine", "lait", "oeufs"],
      image: "/img/pancake.png"
    },
    {
      name: "🍞 Pain maison",
      ingredients: ["farine", "eau", "sel"],
      image: "/img/bread.png"
    }
  ];

  const matchedRecipe = recipes.find(recipe =>
    recipe.ingredients.every(ing => selected.includes(ing))
  );

  return (
    <div className="recipe">
      {matchedRecipe ? (
        <>
          <h2>{matchedRecipe.name}</h2>
          <img src={matchedRecipe.image} alt={matchedRecipe.name} />
        </>
      ) : (
        <>
          <h2>❓ Aucune recette trouvée</h2>
          <img src="/img/blender.png" alt="no recipe" />
        </>
      )}
    </div>
  );
}

export default Recipe;
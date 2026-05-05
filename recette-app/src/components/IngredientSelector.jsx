import "./IngredientSelector.css";

function IngredientSelector(props) {
  const ingredients = ["farine", "sucre", "oeufs", "sel", "lait", "eau"];

  return (
    <div className="selector">
      <h2>Choisissez vos ingrédients :</h2>

      {ingredients.map((ingredient) => (
        <label key={ingredient} className="ingredient">
          <input
            type="checkbox"
            value={ingredient}
            onChange={props.onIngredientChange}
          />
          <span className="checkmark"></span>
          {ingredient}
        </label>
      ))}
    </div>
  );
}

export default IngredientSelector;
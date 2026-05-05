import "./IngredientSelector.css";

function IngredientSelector(props) {
  const ingredients = [
    { name: "farine", icon: "bi bi-basket" },
    { name: "sucre", icon: "bi bi-cup-hot" },
    { name: "oeufs", icon: "bi bi-egg-fried" },
    { name: "sel", icon: "bi bi-moisture" },
    { name: "lait", icon: "bi bi-cup" },
    { name: "eau", icon: "bi bi-droplet" }
  ];

  return (
    <div className="selector">
      <h2>Choisissez vos ingrédients :</h2>

      <div className="grid">
        {ingredients.map((ingredient) => (
          <label key={ingredient.name} className="ingredient">
            
            <input
              type="checkbox"
              value={ingredient.name}
              onChange={props.onIngredientChange}
            />

            <span className="checkmark"></span>

            <i className={ingredient.icon}></i>

            <span>{ingredient.name}</span>

          </label>
        ))}
      </div>
    </div>
  );
}

export default IngredientSelector;
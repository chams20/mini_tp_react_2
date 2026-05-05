import "./App.css";

import GroceryItem from "./GroceryItem";

function App() {
  return (
    <div>
      <h1>Grocery Shop</h1>

      {/* Chaque composant reçoit une prop différente */}
      <GroceryItem name="Eggs" />
      <GroceryItem name="Banana" />
      <GroceryItem name="Strawberry" />
      <GroceryItem name="Bread" />

    </div>
  );
}

export default App;
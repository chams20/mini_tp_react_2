import './App.css';
import "bootstrap-icons/font/bootstrap-icons.css";

import React, { Component } from "react";
import IngredientSelector from "./components/IngredientSelector";
import Recipe from "./components/Recipe";

class App extends Component {
  constructor(props) {
    super(props);

    // état initial
    this.state = {
      selectedIngredients: []
    };
  }

  // gérer sélection / désélection
  handleIngredientChange = (event) => {
    const value = event.target.value;
    const checked = event.target.checked;

    this.setState((prevState) => {
      if (checked) {
        // ajouter ingrédient
        return {
          selectedIngredients: [...prevState.selectedIngredients, value]
        };
      } else {
        // retirer ingrédient
        return {
          selectedIngredients: prevState.selectedIngredients.filter(
            (item) => item !== value
          )
        };
      }
    });
  };

  render() {
    return (
      <div className="app-container">
        <h1>
          <i className="bi bi-journal-text"></i> Recipe Generator
        </h1>

        {/* sélection */}
        <IngredientSelector
          onIngredientChange={this.handleIngredientChange}
        />

        {/* affichage recette */}
        <Recipe
          selectedIngredients={this.state.selectedIngredients}
        />
      </div>
    );
  }
}

export default App;
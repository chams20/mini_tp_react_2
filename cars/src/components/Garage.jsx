import { useState } from "react";
import Car from "./Car";

function Garage() {
  // état qui contient la liste des voitures
  const [cars, setCars] = useState([
    { brand: "Peugeot", color: "rouge" },
    { brand: "Renault", color: "bleu" }
  ]);

  // états pour gérer les inputs du formulaire
  const [brand, setBrand] = useState("");
  const [color, setColor] = useState("");

  // fonction pour ajouter une nouvelle voiture dans le state
  const addCar = () => {
    setCars([...cars, { brand, color }]);
    setBrand("");
    setColor("");
  };

  return (
    <div>
      <h1>Mon Garage</h1>

      {/* input contrôlé pour la marque */}
      <input
        placeholder="Marque"
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
      />

      {/* input contrôlé pour la couleur */}
      <input
        placeholder="Couleur"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />

      <button onClick={addCar}>Ajouter</button>

      {/* On parcourt la liste des voitures avec map pour afficher un composant Car pour chacune */}
      {/* On passe la couleur comme prop et la marque comme children */}
      {cars.map((car, index) => (
        <Car key={index} color={car.color}>
          {car.brand}
        </Car>
      ))}
    </div>
  );
}

export default Garage;
import { useState } from "react";
import Car from "./Car";
import "./Garage.css";

function Garage() {
  const [cars, setCars] = useState([
    { brand: "Peugeot", color: "red" },
    { brand: "Renault", color: "blue" }
  ]);

  const [brand, setBrand] = useState("");
  const [color, setColor] = useState("");

  const addCar = () => {
    if (!brand || !color) return;

    setCars([...cars, { brand, color }]);
    setBrand("");
    setColor("");
  };

  return (
    <div className="garage">

      <h1>
        <i className="bi bi-garage"></i> Mon Garage
      </h1>

      {/* FORM */}
      <div className="form">
        <div className="input-group">
          <i className="bi bi-car-front"></i>
          <input
            placeholder="Marque"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          />
        </div>

        <div className="input-group">
          <i className="bi bi-palette"></i>
          <input
            placeholder="Couleur"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </div>

        <button onClick={addCar}>
          <i className="bi bi-plus-circle"></i> Ajouter
        </button>
      </div>

      {/* LIST */}
      <div className="cars">
        {cars.map((car, index) => (
          <Car key={index} color={car.color}>
            {car.brand}
          </Car>
        ))}
      </div>

    </div>
  );
}

export default Garage;
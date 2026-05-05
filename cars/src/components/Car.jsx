function Car(props) {
  return (
    <div style={{
      backgroundColor: "#f4f4f4",
      borderRadius: "10px",
      padding: "15px",
      margin: "10px",
      boxShadow: "2px 2px 5px rgba(0,0,0,0.2)"
    }}>
      {/* children correspond ici à la marque de la voiture */}
      <h2>{props.children}</h2>

      {/* Le composant reçoit des données via les props (ici la couleur) et les affiche */}
      <p style={{ color: props.color }}>
        Couleur : {props.color}
      </p>
    </div>
  );
}

export default Car;
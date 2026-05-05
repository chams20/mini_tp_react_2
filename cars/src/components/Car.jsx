import "./Car.css";

function Car(props) {
  return (
    <div className="car">

      <h2>
        <i className="bi bi-car-front-fill"></i> {props.children}
      </h2>

      <p style={{ color: props.color }}>
        <i className="bi bi-palette"></i> {props.color}
      </p>

    </div>
  );
}

export default Car;
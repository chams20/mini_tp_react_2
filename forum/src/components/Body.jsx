import "./Body.css";

function Body(props) {
  return (
    // On affiche uniquement le texte du commentaire reçu via les props
    <p className="body">{props.comment}</p>
  );
}

export default Body;
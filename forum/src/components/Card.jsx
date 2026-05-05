import "./Card.css";

import Header from "./Header";
import Body from "./Body";

function Card(props) {
  return (
    <div className="card">
      
      {/* On passe les données au Header */}
      <Header
        profileImg={props.commentObject.profileImg}
        username={props.commentObject.username}
      />

      {/* On passe le commentaire au Body */}
      <Body comment={props.commentObject.comment} />
      
    </div>
  );
}

export default Card;
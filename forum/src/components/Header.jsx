import "./Header.css";

function Header(props) {
  return (
    <div>
        <div className="header">
            {/* image de profil reçue via props */}
            <img src={props.profileImg} alt="profile" />

            {/* nom de l'utilisateur */}
            <h1>{props.username}</h1>
        </div>
    </div>
  );
}

export default Header;
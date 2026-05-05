import Card from "./components/Card";
import comments from "./CommentData";

function App() {
  return (
    <div>
      {/* On parcourt la liste des commentaires */}
      {comments.map((comment, index) => (
        // On passe chaque objet commentaire au composant Card
        <Card key={index} commentObject={comment} />
      ))}
    </div>
  );
}

export default App;
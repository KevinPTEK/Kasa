import { useParams } from 'react-router-dom';
import './_Logement.scss';

function Logement() {
  const { id } = useParams();

  return (
    <div className="logement">
      <h1>Logement {id}</h1>
    </div>
  );
}

export default Logement;
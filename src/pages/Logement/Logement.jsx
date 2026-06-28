import { useParams } from 'react-router-dom';
import './Logement.scss';

const Logement = () => {
  const { id } = useParams();

  return (
    <div className="logement">
      <h1>Logement {id}</h1>
    </div>
  );
}

export default Logement;
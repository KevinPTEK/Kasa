import { useParams, Navigate } from 'react-router-dom';
import logements from '../../../backend/logements.json';
import Collapse from '../../components/Collapse/Collapse';
import Carousel from '../../components/Carousel/Carousel';
import './Logement.scss';

const Logement = () => {
  const { id } = useParams();
  const logement = logements.find((item) => item.id === id);

  if (!logement) {
    return <Navigate to="/404" />;
  }

  return (
    <main className="logement">
      <Carousel pictures={logement.pictures} alt={logement.title} />

      <div className="logement__info">
        <div>
          <h1 className="logement__title">{logement.title}</h1>
          <p className="logement__location">{logement.location}</p>
          <ul className="logement__tags">
            {logement.tags.map((tag) => (
              <li key={tag} className="logement__tag">{tag}</li>
            ))}
          </ul>
        </div>

        <div className="logement__host">
          <div className="logement__host-info">
            <p className="logement__host-name">{logement.host.name}</p>
            <img className="logement__host-picture" src={logement.host.picture} alt={logement.host.name} />
          </div>
          <div className="logement__rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`logement__star ${star <= Number(logement.rating) ? 'logement__star--filled' : ''}`}
              >
                ★
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="logement__collapses">
        <Collapse title="Description" content={<p>{logement.description}</p>} />
        <Collapse
          title="Équipements"
          content={
            <ul className="logement__equipments">
              {logement.equipments.map((equipment) => (
                <li key={equipment}>{equipment}</li>
              ))}
            </ul>
          }
        />
      </div>
    </main>
  );
};

export default Logement;
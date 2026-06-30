import './Card.scss';
import { Link } from 'react-router-dom';

const Card = ({ id, title, cover }) => {
    return (
        <Link to={`/logement/${id}`} className="card">
            <img className="card__img" src={cover} alt={title} />
            <p className="card__title">{title}</p>
        </Link>
    );
};

export default Card;
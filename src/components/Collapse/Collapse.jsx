import { useState } from 'react';
import arrow from '../../assets/arrow_back.svg';
import './Collapse.scss';

const Collapse = ({ title, content }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleClick = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className="collapse">
            <button className="collapse__header" onClick={handleClick}>
                <span className="collapse__title">{title}</span>
                <img
                    className={`collapse__arrow ${isOpen ? 'collapse__arrow--open' : ''}`}
                    src={arrow}
                    alt=""
                />
            </button>
            {isOpen && (
                <div className="collapse__content">{content}</div>
            )}
        </div>
    );
};

export default Collapse;
import { useState } from 'react';
import arrow from '../../assets/arrow_back.svg';
import './Carousel.scss';

const Carousel = ({ pictures, alt }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextImage = () => {
        setCurrentIndex((currentIndex + 1) % pictures.length);
    };

    const prevImage = () => {
        setCurrentIndex((currentIndex - 1 + pictures.length) % pictures.length);
    };

    return (
        <div className="carousel">
            <img
                className="carousel__picture"
                src={pictures[currentIndex]}
                alt={`${alt} - vue ${currentIndex + 1}`}
            />
            {pictures.length > 1 && (
                <>
                    <button className="carousel__arrow carousel__arrow--prev" onClick={prevImage}>
                        <img src={arrow} alt="Image précédente" />
                    </button>
                    <button className="carousel__arrow carousel__arrow--next" onClick={nextImage}>
                        <img src={arrow} alt="Image suivante" />
                    </button>
                    <span className="carousel__counter">
                        {currentIndex + 1}/{pictures.length}
                    </span>
                </>
            )}
        </div>
    );
};

export default Carousel;

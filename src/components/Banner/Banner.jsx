import './Banner.scss';

const Banner = ( {image, text }) => {
    return (
        <div className='banner' >
            <img className='banner__img' src={image} alt="Image d'un paysage" />
            {text && <p className='banner__text'>{text}</p>}
        </div>
    )
}

export default Banner;
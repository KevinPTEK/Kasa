import './Banner.scss';

const Banner = ({image, text, alt }) => {
    return (
        <div className='banner' >
            <img className='banner__img' src={image} alt={alt} />
            {text && <p className='banner__text'>{text}</p>}
        </div>
    )
}

export default Banner;
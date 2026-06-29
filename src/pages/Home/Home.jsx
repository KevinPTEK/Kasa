import Banner from '../../components/Banner/Banner';
import image from '../../assets/image_source_1.jpg';

const Home = () => {
  return (
    <Banner image={image} text="Chez vous, partout et ailleurs" />
  );
};

export default Home;
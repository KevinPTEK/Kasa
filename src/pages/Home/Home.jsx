import Banner from '../../components/Banner/Banner';
import image from '../../assets/image_source_1.jpg';
import Card from '../../components/Card/Card';
import logements from '../../../backend/logements.json';
import './Home.scss';

const Home = () => {
  return (
    <main className="home">
      <Banner image={image} alt="Paysage de bord de mer" text="Chez vous, partout et ailleurs" />
      <section className="home__gallery">
        {logements.map((logement) => (
          <Card
            key={logement.id}
            id={logement.id}
            title={logement.title}
            cover={logement.cover}
          />
        ))}
      </section>
    </main>
  );
};

export default Home;
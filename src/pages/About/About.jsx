import Banner from '../../components/Banner/Banner';
import Collapse from '../../components/Collapse/Collapse';
import image from '../../assets/image_source_2.jpg';
import './About.scss';

const items = [
  {
    title: 'Fiabilité',
    content: "Les annonces postées sur Kasa garantissent une fiabilité totale. Les photos sont conformes aux logements, et toutes les informations sont régulièrement vérifiées par nos équipes.",
  },
  {
    title: 'Respect',
    content: "La bienveillance fait partie des valeurs fondatrices de Kasa. Tout comportement discriminatoire ou de perturbation du voisinage entraînera une exclusion de notre plateforme.",
  },
  {
    title: 'Service',
    content: "Nos équipes se tiennent à votre disposition pour vous fournir une expérience parfaite. N'hésitez pas à nous contacter si vous avez la moindre question.",
  },
  {
    title: 'Sécurité',
    content: "La sécurité est la priorité de Kasa. Aussi bien pour nos hôtes que pour les voyageurs, chaque logement correspond aux critères de sécurité établis par nos services. En laissant une note aussi bien à l'hôte qu'au locataire, cela permet à nos équipes de vérifier que les standards sont bien respectés. Nous organisons également des ateliers sur la sécurité domestique pour nos hôtes.",
  },
];

const About = () => {
  return (
    <main className="about">
      <Banner image={image} alt="Paysage de montagne" />
      <section className="about__collapses">
        {items.map((item) => (
          <Collapse key={item.title} title={item.title} content={<p>{item.content}</p>} />
        ))}
      </section>
    </main>
  );
};

export default About;
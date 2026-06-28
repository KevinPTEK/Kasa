import './Footer.scss';
import logo from '../../assets/logo_white.svg';

const Footer = () => {
  return (
    <footer className="footer">
      <img className="footer__logo-white" src={logo} alt="Logo blanc du site Kasa" />
      <p className='footer__text'>© 2020 Kasa. All rights reserved</p>
    </footer>
  )
};

export default Footer;
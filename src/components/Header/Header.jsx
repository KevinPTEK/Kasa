import './Header.scss';
import logo from '../../assets/logo_red.svg';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className='header'>
      <img className='header__logo-red' src={logo} alt="logo rouge du site Kasa" />
      <nav className='header__nav'>
        <ul className='header__list'>
          <li>
            <NavLink to="/">Accueil</NavLink>
          </li>
          <li>
            <NavLink to="/about">A propos</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
};

export default Header;
import {SiBurgerking} from 'react-icons/si'

const Header = () => {
  return (
    <header>
      <div>
        <SiBurgerking/>
      </div>
      <nav>
        {/* Домой */}
        <a>Home</a>
        {/* О нас */}
        <a>About Us</a>
        {/* Отзывы */}
        <a>Reviews</a>
        {/* Бургеры */}
        <a>Burgers</a>
      </nav>
    </header>
  );
};

export default Header;

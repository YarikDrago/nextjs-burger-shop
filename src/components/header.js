import {SiBurgerking} from 'react-icons/si'
import Link from "next/link";

const Header = () => {
  return (
    <header>
      <div>
        <SiBurgerking/>
      </div>
      <nav>
        {/* Домой */}
        <Link href={'/'}>Home</Link>
        {/* О нас */}
        <Link href={'/about'}>About Us</Link>
        {/* Отзывы */}
        <Link href={'/reviews'}>Reviews</Link>
        {/* Бургеры */}
        <Link href={'/burgers'}>Burgers</Link>
      </nav>
    </header>
  );
};

export default Header;

import Link from "next/link";
import styles from '../styles/Home.module.css'
import Image from "next/image";

export const metadata = {
  title: "Fat burgers | Main",
  description: "Best fat burgers in town 🍔",
};

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Главная */}
      <h1 className={`${styles.title} font-effect-fire-animation`}>Main page</h1>
      <div className={styles.mainImage}>
        <Image src={'/fatburger.png'} alt={'fat burger'} width={400} height={300}/>
      </div>
      <p className={styles.text}>What is the perfect burger? </p>
      <p className={styles.text}>Some more facts about burgers...</p>
      {/* Все бургеры */}
      <Link href={'/burgers'} className={styles.btn}>All burgers</Link>
    </div>
  );
}

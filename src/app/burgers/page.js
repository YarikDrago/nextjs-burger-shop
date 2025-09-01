import Link from "next/link";
import styles from '../../styles/Burgers.module.css'
import Image from "next/image";

const Burgers = async () => {
  const res = await fetch('http://localhost:5000/items')
  const burgers = await res.json()

  return (
    <div>
      {/* Наши бургеры */}
      <h1>Our burgers</h1>
      {burgers.map((burger) => {
        return (
          <Link
            href={`/burgers/${burger.id}`}
            key={burger.id}
            className={styles.burgerCard}
          >
            <div className={styles.imageContainer}>
              <Image src={`${burger.image}`}
                     alt={`${burger.name}`}
                     width={150}
                     height={100}
                // unoptimized
                     style={{width: '100%', height: 'auto', display: "block"}}
              />
            </div>
            <div>
              <h3>{burger.name}</h3>
              <p>{burger.desc}</p>
            </div>
          </Link>
        )
      })}
    </div>
  );
};

export default Burgers;

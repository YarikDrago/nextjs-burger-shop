import styles from '../../../styles/Burgers.module.css'
import Image from "next/image";
async function getBurger(id) {
  const res = await fetch(`http://localhost:5000/items/${id}`, {
    cache: "no-store", // to always download a fresh data from the server (not from the cache)
  })
  if (!res.ok) {
    throw new Error('Failed to fetch burger')
  }
  return res.json()
}

const Details = async ({params}) => {
  const burger = await getBurger(params.id)

  return (
    <div className={styles.singleBurger}>
      <h1>{burger.name}</h1>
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
        <p>{burger.desc}</p>
      </div>
    </div>
  );
};

export default Details;

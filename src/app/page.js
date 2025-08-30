import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Главная */}
      <h1>Main page</h1>
      {/* Все бургеры */}
      <Link href={'/burgers'}>All burgers</Link>
    </div>
  );
}

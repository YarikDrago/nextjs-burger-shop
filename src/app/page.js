import styles from "./page.module.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header/>
      {/* Главная */}
      <h1>Main page</h1>
      {/* Все бургеры */}
      <Link href={'/burgers'}>All burgers</Link>
      <Footer/>
    </div>
  );
}

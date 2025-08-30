import styles from "./page.module.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header/>
      {/* Главная */}
      <h1>Main page</h1>
      <Footer/>
    </div>
  );
}

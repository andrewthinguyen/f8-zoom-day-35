import styles from "./Home.module.css";

function Home() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.card}>
        <h1>F8 Zoom Day 35</h1>
        <p>Bên trái màn hình là thanh điều hướng - Mời bạn click!</p>
      </div>
    </section>
  );
}
export default Home;

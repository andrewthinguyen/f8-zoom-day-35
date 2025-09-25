import { useEffect, useState } from "react";
import styles from "./Products.module.css";

function Product() {
  const [products, setProducts] = useState([]);
  const [activePost, setActivePost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
        .then((res) => res.json())
        .then((data) => setProducts(data))
        .finally(() => setLoading(false));
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setActivePost(null);
    };
    if (activePost) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activePost]);

  return (
    <div className={styles.page}>
      <h1>Danh Sách Sản Phẩm</h1>
      {loading && <div className={styles.loading} aria-label="Đang tải..." />}

      <section className={styles.grid}>
        {products.map((product) => (
          <article className={styles.card} key={product.id}>
            <h2 className={styles.id}>#{product.id}</h2>
            <h3 className={styles.title}>{product.title}</h3>
            <p className={styles.body}>{product.body}</p>
            <button
              className={styles.detailBtn}
              type="button"
              onClick={() => setActivePost(product)}
            >
              Xem chi tiết
            </button>
          </article>
        ))}
      </section>

      {activePost && (
        <div
          className={styles.modal}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`post-title-${activePost.id}`}
        >
          <div className={styles.overlay} onClick={() => setActivePost(null)} />
          <div className={styles.modalContent} role="document">
            <button
              className={styles.modalClose}
              type="button"
              aria-label="Đóng"
              onClick={() => setActivePost(null)}
            >
              ✕
            </button>
            <h2
              id={`post-title-${activePost.id}`}
              className={styles.modalTitle}
            >
              {activePost.title}
            </h2>
            <div className={styles.modalBody}>
              <p className={styles.modalId}>ID: {activePost.id}</p>
              <p>{activePost.body}</p>
            </div>
            <div className={styles.modalFooter}>
              <button
                className={styles.btn}
                type="button"
                onClick={() => setActivePost(null)}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Product;

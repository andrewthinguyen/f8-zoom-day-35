import { useState, useEffect } from "react";
import styles from "./Comments.module.css";

function Comments() {
  const [comments, setComments] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name")?.toString() || "";
    const email = fd.get("email")?.toString() || "";
    const body = fd.get("body")?.toString() || "";
    setComments((prev) => [{ id: Date.now(), name, email, body }, ...prev]);
    e.currentTarget.reset();
  };

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments?postId=1")
      .then((res) => res.json())
      .then((comments) => setComments(comments));
  }, []);

  return (
    <>
      <div className={styles.title}>
        <h1>Comment Form</h1>
      </div>
      <form className={styles.commentForm} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <div>
            <label htmlFor="c-name">Tên</label>
            <input id="c-name" name="name" placeholder="Nhập tên…" />
          </div>
          <div>
            <label htmlFor="c-email">Email</label>
            <input id="c-email" name="email" placeholder="email@domain.com" />
          </div>
        </div>

        <div className={`${styles.row} ${styles.full}`}>
          <label htmlFor="c-body">Nội dung</label>
          <textarea id="c-body" name="body" placeholder="Viết bình luận…" />
        </div>

        <div className={styles.actions}>
          <button
            type="submit"
            className={`${styles.btn} ${styles.btnPrimary}`}
          >
            Thêm bình luận
          </button>
        </div>
      </form>

      {comments.map((c) => (
        <article className={styles.comment} key={c.id}>
          <div className={styles.avatar}>
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                c.name || ""
              )}&background=random`}
              alt={c.name || "avatar"}
            />
          </div>
          <p className={styles.name}>{c.name}</p>
          <p className={styles.email}>{c.email}</p>
          <p className={styles.content}>{c.body}</p>
          <span className={styles.time}>
            {Math.floor(Math.random() * 10) + 1} giờ trước
          </span>
        </article>
      ))}
    </>
  );
}

export default Comments;

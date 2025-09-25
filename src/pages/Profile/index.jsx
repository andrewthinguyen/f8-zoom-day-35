import { useEffect, useState } from "react";
import styles from "./Profile.module.css";
import avatar from "./avatar.jpg";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/users/1")
        .then((res) => res.json())
        .then((data) => setUser(data))
        .finally(() => setLoading(false));
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.page}>
      {loading && <div className={styles.loading} aria-label="Đang tải..." />}

      {user && (
        <article className={styles.card} aria-labelledby="user-name">
          <div className={styles.avatar}>
            <img src={avatar} alt="" />
          </div>

          <header className={styles.header}>
            <h1 id="user-name" className={styles.name}>
              {user.name}
            </h1>
            <p className={styles.username}>@{user.username}</p>
          </header>

          <div className={styles.content}>
            <p className={styles.email}>{user.email}</p>
            <p className={styles.phone}>{user.phone}</p>
            <p className={styles.website}>{user.website}</p>
            <p className={styles.address}>
              {user.address?.street}, {user.address?.city}
            </p>
          </div>
        </article>
      )}
    </div>
  );
}

export default Profile;

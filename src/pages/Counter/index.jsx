import { useState } from "react";
import styles from "./Counter.module.css";

function Counter() {
  const [value, setValue] = useState(0);
  const color = value > 0 ? "green" : value < 0 ? "red" : "gray";

  return (
    <div className={styles.container}>
      <h1>Counter App</h1>
      <div className={styles.counterSession}>
        <h1 style={{ color }}>{value}</h1>
        <span>
          {value > 0 ? "Số Dương" : value < 0 ? "Số Âm" : "Bằng không"}
        </span>
      </div>

      <div className={styles.controlButton}>
        <button
          className={styles.negative}
          onClick={() => setValue((v) => v - 1)}
        >
          Giảm đi 1
        </button>
        <button className={styles.zero} onClick={() => setValue(0)}>
          Về số 0
        </button>
        <button
          className={styles.positive}
          onClick={() => setValue((v) => v + 1)}
        >
          Tăng lên 1
        </button>
      </div>
    </div>
  );
}

export default Counter;

import { useState } from "react";
import styles from "./Weather.module.css";

const weatherData = {
  hanoi: { city: "Hà Nội", temp: 28, weather: "Nắng", humidity: 65 },
  hcm: { city: "TP.HCM", temp: 32, weather: "Có mây", humidity: 78 },
  danang: { city: "Đà Nẵng", temp: 30, weather: "Mưa nhẹ", humidity: 82 },
};

function getIcon(status) {
  if (status === "Nắng") return "☀️";
  if (status === "Có mây") return "🌤️";
  if (status === "Mưa nhẹ") return "🌧️";
  return "ℹ️";
}

function Weather() {
  const [weather, setWeather] = useState("hanoi");
  const [reading, setReading] = useState({
    temp: weatherData.hanoi.temp,
    humidity: weatherData.hanoi.humidity,
  });

  const handleChangeCity = (e) => {
    const city = e.target.value;
    setWeather(city);
    const base = weatherData[city];
    setReading({ temp: base.temp, humidity: base.humidity });
  };

  const rand = () => Math.floor(Math.random() * 11) - 5;

  const refresh = () => {
    setReading((prev) => ({
      temp: prev.temp + rand(),
      humidity: prev.humidity + rand(),
    }));
  };

  const current = weatherData[weather];

  return (
    <article className={styles.card}>
      <div className={styles.controls}>
        <select
          className={styles.select}
          value={weather}
          onChange={handleChangeCity}
          aria-label="Chọn thành phố"
        >
          <option value="hanoi">Hà Nội</option>
          <option value="hcm">TP.HCM</option>
          <option value="danang">Đà Nẵng</option>
        </select>
        <button type="button" className={styles.button} onClick={refresh}>
          Làm mới
        </button>
      </div>

      <div className={styles.city}>
        <span className={styles.icon}>{getIcon(current.weather)}</span>
        <span className={styles.name}>{current.city}</span>
      </div>

      <ul className={styles.stats}>
        <li>
          Nhiệt độ: <strong>{reading.temp}°C</strong>
        </li>
        <li>
          Độ ẩm: <strong>{reading.humidity}%</strong>
        </li>
        <li>
          Tình trạng: <strong>{current.weather}</strong>
        </li>
      </ul>
    </article>
  );
}

export default Weather;

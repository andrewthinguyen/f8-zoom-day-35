import { HashRouter as Router, Routes, Route } from "react-router";
import Home from "../../pages/Home";
import Counter from "../../pages/Counter";
import Todo from "../../pages/Todo";
import Products from "../../pages/Products";
import Profile from "../../pages/Profile";
import Comments from "../../pages/Comments";
import Weather from "../../pages/Weather";
import ButtonDemo from "../../pages/ButtonDemo";

//Chuyển hướng
import Navigation from "../Navigation";

//CSS
import styles from "./AppRoutes.module.css";

function AppRoutes() {
  return (
    <Router>
      <div className={styles.wrapper}>
        <Navigation />
        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/comments" element={<Comments />} />
            <Route path="/todo" element={<Todo />} />
            <Route path="/products" element={<Products />} />.
            <Route path="/profile" element={<Profile />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/buttondemo" element={<ButtonDemo />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default AppRoutes;

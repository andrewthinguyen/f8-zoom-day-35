import { NavLink } from "react-router";
import styles from "./Navigation.module.css";

const navItems = [
  {
    to: "/",
    title: "Home",
  },
  {
    to: "/counter",
    title: "Counter",
  },
  {
    to: "/todo",
    title: "Todo",
  },
  {
    to: "/products",
    title: "Products",
  },
  {
    to: "/profile",
    title: "Profile",
  },
  {
    to: "/comments",
    title: "Comments",
  },
  {
    to: "/weather",
    title: "Weather",
  },
  {
    to: "/buttondemo",
    title: "ButtonDemo",
  },
];

function Navigation() {
  return (
    <nav>
      <ul>
        {navItems.map((item, index) => {
          return (
            <li key={index}>
              <NavLink
                className={({ isActive }) => (isActive ? styles.active : "")}
                to={item.to}
              >
                {item.title}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Navigation;

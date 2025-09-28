import { NavLink } from "react-router";
import "./Header.css"; // Dùng CSS riêng cho Active

export default function Header() {
  return (
    <nav className="menu">
      <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
        Home
      </NavLink>
      <NavLink to="/product" className={({ isActive }) => (isActive ? "active" : "")}>
        Product
      </NavLink>
      <NavLink to="/detail" className={({ isActive }) => (isActive ? "active" : "")}>
        Detail
      </NavLink>
    </nav>
  );
}

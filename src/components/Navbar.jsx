import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end>Accueil</NavLink>
      <NavLink to="/movies">Films</NavLink>
      <NavLink to="/characters">Personnages</NavLink>
      <NavLink to="/locations">Lieux</NavLink>
    </nav>
  );
}

export default Navbar;
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-brand">
        <span className="navbar-mark">M</span>

        <div>
          <strong>Gestión Municipal</strong>
          <p>Trámites y priorización inteligente</p>
        </div>
      </div>

      <div className="navbar-links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active-link" : "nav-link"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/lista"
          className={({ isActive }) =>
            isActive ? "nav-link active-link" : "nav-link"
          }
        >
          Lista
        </NavLink>

        <NavLink
          to="/registro"
          className={({ isActive }) =>
            isActive ? "nav-link active-link" : "nav-link"
          }
        >
          Registro
        </NavLink>
      </div>
    </div>
  );
}

export default Navbar;
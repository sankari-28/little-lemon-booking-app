import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h1>Little Lemon</h1>

      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/booking">Book Table</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="hero">
      <h2>Little Lemon Restaurant</h2>

      <p>
        Enjoy authentic Mediterranean cuisine and reserve your table
        online in just a few clicks.
      </p>

      <Link to="/booking">
        <button>Reserve a Table</button>
      </Link>
    </section>
  );
}

export default HomePage;
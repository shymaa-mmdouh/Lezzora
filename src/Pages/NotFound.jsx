import { Link, useNavigate } from "react-router-dom";
import { LuArrowLeft, LuBookOpen, LuChefHat, LuHouse } from "react-icons/lu";
import logo from "../assets/logo.png";
import "../styles/NotFound.css";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="nf-page">
      <div className="nf-wrap">
        <Link to="/" className="nf-logo" aria-label="Go to home">
          <img src={logo} alt="Lezzora" />
        </Link>

        <main className="nf-card" aria-labelledby="nf-title">
          <span className="nf-pill">Error 404</span>

          <div className="nf-code" aria-hidden="true">
            <span>4</span>
            <span className="nf-plate">
              <LuChefHat />
            </span>
            <span>4</span>
          </div>

          <h1 id="nf-title" className="nf-title">
            This page isn’t on the menu.
          </h1>

          <p className="nf-text">
            We couldn’t find the page you were looking for. It may have been
            removed, renamed, or the link might be incorrect.
          </p>

          <div className="nf-actions">
            <Link to="/" className="nf-btn nf-btn--primary">
              <LuHouse aria-hidden="true" />
              Back to Home
            </Link>
            <Link to="/recipes" className="nf-btn nf-btn--outline">
              <LuBookOpen aria-hidden="true" />
              Browse Recipes
            </Link>
          </div>

          <button
            type="button"
            className="nf-back"
            onClick={() => navigate(-1)}
          >
            <LuArrowLeft aria-hidden="true" />
            Go back to previous page
          </button>
        </main>
      </div>
    </div>
  );
}

import "./Header.css";
import logo from "../../assets/images/logo.png";
import { Link, useLocation } from "react-router-dom";
import Cookies from "js-cookie";

const Header = ({
  handleToken,
  setIsConnected,
  title,
  setTitle,
  priceMax,
  priceMin,
  setPriceMax,
  setPriceMin,
  isConnected,
}) => {
  const location = useLocation();

  return (
    <header className="site-header">
      <div className="app-container site-header__inner">
        <Link to="/" className="site-header__brand">
          <img src={logo} alt="logo vinted" />
        </Link>

        <div className="site-header__search-area">
          <div className="site-header__search-row">
            <button className="site-header__category" type="button">
              Articles ▾
            </button>

            <div className="site-header__search-box">
              <span className="site-header__search-icon">⌕</span>
              <input
                className="site-header__search-input"
                type="text"
                placeholder="Recherche des articles"
                value={title}
                id="title"
                onChange={(event) => {
                  setTitle(event.target.value);
                }}
              />

              <button className="site-header__camera" type="button">
                📷
              </button>
            </div>
          </div>

          {location.pathname === "/" ? (
            <div className="site-header__price-filters">
              <input
                type="number"
                name="priceMin"
                id="priceMin"
                placeholder="Prix min"
                value={priceMin}
                onChange={(event) => {
                  setPriceMin(event.target.value);
                }}
              />
              <input
                type="number"
                name="priceMax"
                id="priceMax"
                placeholder="Prix max"
                value={priceMax}
                onChange={(event) => {
                  setPriceMax(event.target.value);
                }}
              />
            </div>
          ) : null}
        </div>

        <div className="site-header__actions">
          {isConnected ? (
            <button
              className="site-header__auth-btn site-header__auth-btn--logout"
              onClick={() => {
                Cookies.remove("userToken");
                setIsConnected(null);
              }}
            >
              Se déconnecter
            </button>
          ) : (
            <>
              <Link to="/signup">
                <button className="site-header__auth-btn">S'inscrire</button>
              </Link>
              <Link to="/login">
                <button className="site-header__auth-btn">Se connecter</button>
              </Link>
            </>
          )}

          <Link to="/publish">
            <button className="site-header__sell-btn">Vends tes articles</button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;

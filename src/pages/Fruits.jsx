import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Fruits.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faInstagram,
  faFacebookF,
} from "@fortawesome/free-brands-svg-icons";
import {
  faSearch,
  faStar,
  faLeaf,
  faMapMarkerAlt,
  faShoppingBasket,
  faChevronRight,
  faFire,
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";

import footerWomanImg from "../assets/footer_girl.png";
import fruitImg from "../assets/category_fruits.png";

// ─── Données vendeuses de fruits ───────────────────────────────────────
const sellers = [
  {
    id: 1,
    name: "TATA Fruits",
    owner: "Tata Koné",
    avatar: fruitImg,
    location: "Marché central, Abidjan",
    products: ["Mangues", "Ananas", "Papayes", "Bananes"],
    rating: 4.8,
    reviews: 124,
    badge: "Top Vendeuse",
    specialty: "Fruits tropicaux",
    isFeatured: true,
  },
  {
    id: 2,
    name: "Jardin des Fruits",
    owner: "Awa Diallo",
    avatar: fruitImg,
    location: "Marché Adjamé, Abidjan",
    products: ["Oranges", "Clémentines", "Citrons", "Pomelos"],
    rating: 4.5,
    reviews: 89,
    badge: "Bio & Local",
    specialty: "Agrumes frais",
    isFeatured: false,
  },
  {
    id: 3,
    name: "MATATA Fruits",
    owner: "Fatou Traoré",
    avatar: fruitImg,
    location: "Cocody, Abidjan",
    products: ["Fraises", "Pastèques", "Melons", "Goyaves"],
    rating: 4.6,
    reviews: 102,
    badge: "Nouveau",
    specialty: "Fruits de saison",
    isFeatured: true,
  },
  {
    id: 4,
    name: "Palace des Fruits Bio",
    owner: "Marie-Claire Bah",
    avatar: fruitImg,
    location: "Plateau, Abidjan",
    products: ["Avocats bio", "Fruits de la passion", "Corossols"],
    rating: 4.9,
    reviews: 211,
    badge: "Bio Certifié",
    specialty: "Agriculture biologique",
    isFeatured: false,
  },
  {
    id: 5,
    name: "Douceurs Tropicales",
    owner: "Aminata Coulibaly",
    avatar: fruitImg,
    location: "Yopougon, Abidjan",
    products: ["Ananas Victoria", "Bananes plantain", "Noix de coco"],
    rating: 4.3,
    reviews: 67,
    badge: "",
    specialty: "Spécialités locales",
    isFeatured: false,
  },
  {
    id: 6,
    name: "Green Harvest",
    owner: "Sali Camara",
    avatar: fruitImg,
    location: "Marcory, Abidjan",
    products: ["Raisins", "Figues", "Dattes", "Grenades"],
    rating: 4.7,
    reviews: 153,
    badge: "Coup de cœur",
    specialty: "Fruits exotiques",
    isFeatured: true,
  },
];

const fruitTypes = ["Tous", "Tropicaux", "Agrumes", "Bio", "Exotiques", "Saison"];

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((s) => (
        <FontAwesomeIcon
          key={s}
          icon={faStar}
          className={s <= Math.round(rating) ? "star filled" : "star"}
        />
      ))}
      <span className="rating-value">{rating.toFixed(1)}</span>
    </div>
  );
}

function Fruits() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeType, setActiveType] = useState("Tous");
  const [hoveredCard, setHoveredCard] = useState(null);

  const filtered = sellers.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSearch;
  });

  const featured = filtered.filter((s) => s.isFeatured);
  const regular = filtered.filter((s) => !s.isFeatured);

  return (
    <div className="fruits-container">
      {/* ── Header ── */}
      <header className="fruits-header">
        <div className="logo-container">
          <h1 className="logo-text">BI-MARKET</h1>
        </div>
        <nav className="main-nav">
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/marche" className="active">Marché</Link></li>
            <li><Link to="/apropos">A Propos de</Link></li>
            <li><Link to="/commandes">Commandes</Link></li>
            <li><Link to="/inscription">Contactez-Nous</Link></li>
          </ul>
        </nav>
        <div className="header-icons">
          <div className="icon">🛒</div>
          <div className="icon">👤</div>
        </div>
      </header>

      {/* ── Hero Banner ── */}
      <section className="fruits-hero">
        <div className="fruits-hero-bg-pattern" />
        <Link to="/marche" className="back-btn">
          <FontAwesomeIcon icon={faArrowLeft} />
        </Link>
        <div className="fruits-hero-content">
          <div className="fruits-hero-badge">
            <FontAwesomeIcon icon={faLeaf} /> Zone des Fruits
          </div>
          <h2 className="fruits-hero-title">
            Vos vendeuses<br />
            <span className="hero-highlight">de fruits frais</span>
          </h2>
          <p className="fruits-hero-sub">
            Découvrez nos meilleures marchandes, des produits locaux,<br />
            sélectionnés avec soin pour vous.
          </p>
          <div className="hero-cta-row">
            <button className="explorer-btn">
              <FontAwesomeIcon icon={faShoppingBasket} /> Explorer
            </button>
            <div className="hero-stat-pills">
              <span className="stat-pill">🍋 {sellers.length} Vendeuses</span>
              <span className="stat-pill">⭐ Meilleure note 4.9</span>
            </div>
          </div>
        </div>
        <div className="fruits-hero-emoji-float">🍍</div>
        <div className="fruits-hero-emoji-float two">🥭</div>
        <div className="fruits-hero-emoji-float three">🍊</div>
      </section>

      {/* ── Barre de recherche & filtres ── */}
      <section className="fruits-search-section">
        <div className="search-bar-wrapper">
          <FontAwesomeIcon icon={faSearch} className="search-icon" />
          <input
            type="text"
            placeholder="Rechercher une vendeuse, un fruit..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="type-tabs">
          {fruitTypes.map((t) => (
            <button
              key={t}
              className={`type-tab ${activeType === t ? "active-tab" : ""}`}
              onClick={() => setActiveType(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* ── Vendeuses en vedette ── */}
      {featured.length > 0 && (
        <section className="sellers-section">
          <div className="section-header-row">
            <h2 className="section-title">
              <FontAwesomeIcon icon={faFire} className="fire-icon" /> En Vedette
            </h2>
            <span className="section-count">{featured.length} vendeuse{featured.length > 1 ? "s" : ""}</span>
          </div>
          <div className="sellers-grid featured-grid">
            {featured.map((seller) => (
              <SellerCard
                key={seller.id}
                seller={seller}
                hovered={hoveredCard === seller.id}
                onHover={setHoveredCard}
                featured
              />
            ))}
          </div>
        </section>
      )}

      {/* ── Toutes les vendeuses ── */}
      <section className="sellers-section">
        <div className="section-header-row">
          <h2 className="section-title">Toutes nos Vendeuses</h2>
          <span className="section-count">{regular.length} vendeuse{regular.length > 1 ? "s" : ""}</span>
        </div>
        {regular.length === 0 && filtered.length === 0 ? (
          <p className="no-results">Aucune vendeuse trouvée.</p>
        ) : (
          <div className="sellers-grid">
            {regular.map((seller) => (
              <SellerCard
                key={seller.id}
                seller={seller}
                hovered={hoveredCard === seller.id}
                onHover={setHoveredCard}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Footer identique ── */}
      <footer className="home-footer fruits-footer">
        <div className="footer-top-image">
          <img src={footerWomanImg} alt="Smiling Woman" />
        </div>
        <div className="footer-content">
          <div className="footer-left">
            <h3 className="footer-logo">BI-Market</h3>
            <p>
              Faites vos courses sans vous<br />
              déplacer, facilement<br />
              ,rapidement ,tout en profitant<br />
              des meilleurs produits locaux
            </p>
          </div>
          <div className="footer-links">
            <div className="link-col">
              <Link to="/">Accueil</Link>
              <Link to="/marche">Marché</Link>
            </div>
            <div className="link-col">
              <Link to="/apropos">A propos de</Link>
              <Link to="/commandes">Commandes</Link>
            </div>
            <div className="link-col">
              <Link to="/inscription">Contactez-Nous</Link>
            </div>
          </div>
        </div>
        <div className="footer-social">
          <a href="#" className="social-icon twitter">
            <FontAwesomeIcon icon={faTwitter} />
          </a>
          <a href="#" className="social-icon instagram">
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a href="#" className="social-icon facebook">
            <FontAwesomeIcon icon={faFacebookF} />
          </a>
        </div>
        <div className="footer-bottom">
          <p>copyright 2024 Tous droits réservés SA</p>
          <p className="terms">Terms &amp; conditions</p>
        </div>
      </footer>
    </div>
  );
}

// ─── Composant carte vendeuse ────────────────────────────────────────────
function SellerCard({ seller, hovered, onHover, featured }) {
  return (
    <div
      className={`seller-card ${featured ? "seller-card--featured" : ""} ${hovered ? "seller-card--hovered" : ""}`}
      onMouseEnter={() => onHover(seller.id)}
      onMouseLeave={() => onHover(null)}
    >
      {seller.badge && (
        <div className="seller-badge">{seller.badge}</div>
      )}
      <div className="seller-avatar-wrap">
        <img src={seller.avatar} alt={seller.name} className="seller-avatar" />
        <div className="seller-avatar-ring" />
      </div>
      <div className="seller-info">
        <h3 className="seller-name">{seller.name}</h3>
        <p className="seller-owner">👩🏾 {seller.owner}</p>
        <StarRating rating={seller.rating} />
        <p className="seller-reviews">({seller.reviews} avis)</p>
        <p className="seller-specialty">
          <FontAwesomeIcon icon={faLeaf} className="leaf-icon" /> {seller.specialty}
        </p>
        <p className="seller-location">
          <FontAwesomeIcon icon={faMapMarkerAlt} className="map-icon" /> {seller.location}
        </p>
        <div className="seller-products">
          {seller.products.slice(0, 3).map((p) => (
            <span key={p} className="product-tag">{p}</span>
          ))}
          {seller.products.length > 3 && (
            <span className="product-tag more">+{seller.products.length - 3}</span>
          )}
        </div>
      </div>
      <Link to={`/marche/fruits/${seller.id}`} className="seller-cta">
        Voir boutique <FontAwesomeIcon icon={faChevronRight} />
      </Link>
    </div>
  );
}

export default Fruits;

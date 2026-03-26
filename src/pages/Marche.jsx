import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Marche.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faInstagram,
  faFacebookF,
} from "@fortawesome/free-brands-svg-icons";
import {
  faSearch,
  faFilter,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";

// Category images
import fruitImg from "../assets/category_fruits.png";
import vegImg from "../assets/category_vegetables.png";
import fishImg from "../assets/category_fish.png";
import meatImg from "../assets/category_meat.png";
import spiceImg from "../assets/category_spices.png";
import footerWomanImg from "../assets/footer_girl.png";

const products = [
  { id: 1, name: "Ananas Frais", category: "fruits", price: "1 500 FCFA", img: fruitImg, merchant: "Kofi Mensah", stars: 4 },
  { id: 2, name: "Tomates Cerises", category: "legumes", price: "800 FCFA", img: vegImg, merchant: "Awa Diallo", stars: 5 },
  { id: 3, name: "Capitaine Frais", category: "poissons", price: "3 500 FCFA", img: fishImg, merchant: "Carlos Diaz", stars: 4 },
  { id: 4, name: "Côte de Bœuf", category: "viandes", price: "5 000 FCFA", img: meatImg, merchant: "Yui Tanaka", stars: 5 },
  { id: 5, name: "Piment en Poudre", category: "epices", price: "600 FCFA", img: spiceImg, merchant: "Fatou Traoré", stars: 4 },
  { id: 6, name: "Mangues Juteuses", category: "fruits", price: "1 200 FCFA", img: fruitImg, merchant: "Kofi Mensah", stars: 5 },
  { id: 7, name: "Courgettes Bio", category: "legumes", price: "900 FCFA", img: vegImg, merchant: "Awa Diallo", stars: 3 },
  { id: 8, name: "Tilapia Grillé", category: "poissons", price: "2 800 FCFA", img: fishImg, merchant: "Carlos Diaz", stars: 4 },
];

const categories = [
  { key: "all", label: "Tous", icon: "🛒" },
  { key: "fruits", label: "Fruits", img: fruitImg },
  { key: "legumes", label: "Légumes", img: vegImg },
  { key: "poissons", label: "Poissons", img: fishImg },
  { key: "viandes", label: "Viandes", img: meatImg },
  { key: "epices", label: "Épices", img: spiceImg },
];

function Marche() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="marche-container">
      {/* Header */}
      <header className="home-header">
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

      {/* Hero Banner */}
      <section className="marche-hero-section">
        <div className="marche-hero-content">
          <h2 className="marche-hero-title">Le marché</h2>
          <button className="explorer-btn">Explorer</button>
        </div>
      </section>

      {/* Search Bar */}
      <section className="marche-search-section">
        <div className="search-bar-wrapper">
          <FontAwesomeIcon icon={faSearch} className="search-icon" />
          <input
            type="text"
            placeholder="Rechercher un produit..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="filter-btn">
          <FontAwesomeIcon icon={faFilter} /> Filtrer
        </button>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <h2 className="section-title">Nos Catégories</h2>
        <div className="categories-grid">
          {categories.slice(1).map((cat) => (
            cat.key === "fruits" ? (
              <Link
                to="/marche/fruits"
                key={cat.key}
                className={`category-card ${activeCategory === cat.key ? "active-cat" : ""}`}
                style={{ textDecoration: "none", color: "inherit" }}
                onClick={() => setActiveCategory(cat.key)}
              >
                <img src={cat.img} alt={cat.label} />
                <h3>{cat.label.toUpperCase()}</h3>
              </Link>
            ) : (
              <div
                key={cat.key}
                className={`category-card ${activeCategory === cat.key ? "active-cat" : ""}`}
                onClick={() => setActiveCategory(cat.key === activeCategory ? "all" : cat.key)}
              >
                <img src={cat.img} alt={cat.label} />
                <h3>{cat.label.toUpperCase()}</h3>
              </div>
            )
          ))}
        </div>
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`cat-tab ${activeCategory === cat.key ? "active-tab" : ""}`}
              onClick={() => setActiveCategory(cat.key)}
            >
              {cat.icon ? cat.icon + " " : ""}{cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <h2 className="section-title text-orange">
          {activeCategory === "all"
            ? "Tous nos Produits"
            : categories.find((c) => c.key === activeCategory)?.label}
        </h2>
        {filtered.length === 0 ? (
          <p className="no-results">Aucun produit trouvé.</p>
        ) : (
          <div className="products-grid">
            {filtered.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-img-wrapper">
                  <img src={product.img} alt={product.name} />
                  <div className="product-overlay">
                    <button className="add-cart-btn">
                      <FontAwesomeIcon icon={faShoppingCart} /> Ajouter
                    </button>
                  </div>
                </div>
                <div className="product-info">
                  <h4 className="product-name">{product.name}</h4>
                  <p className="product-merchant">Par {product.merchant}</p>
                  <div className="product-footer-row">
                    <span className="product-price">{product.price}</span>
                    <span className="product-stars">{"⭐".repeat(product.stars)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer — identique à Home */}
      <footer className="home-footer">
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
          <p>copyright 2023 Tous droits réservés SA</p>
          <p className="terms">Terms &amp; conditions</p>
        </div>
      </footer>
    </div>
  );
}

export default Marche;

import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faInstagram, faFacebookF } from '@fortawesome/free-brands-svg-icons';

// Import generated assets
import heroBasket from "../assets/hero_basket.png";
import fruitImg from "../assets/category_fruits.png";
import vegImg from "../assets/category_vegetables.png";
import fishImg from "../assets/category_fish.png";
import meatImg from "../assets/category_meat.png";
import spiceImg from "../assets/category_spices.png";
import footerWomanImg from "../assets/footer_girl.png";
import marchand1Img from "../assets/marchand1.jpg";
import marchand2Img from "../assets/marchand2.jpg";
import marchand3Img from "../assets/marchand3.jpg";

// Placeholder assets using random realistic unsplash links due to generation quota
const marketSceneImg = "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800";


function Home() {
  return (
    <div className="home-container">
      {/* Header */}
      <header className="home-header">
        <div className="logo-container">
          <h1 className="logo-text">BI-MARKET</h1>
        </div>
        <nav className="main-nav">
          <ul>
            <li><Link to="/" className="active">Accueil</Link></li>
            <li><Link to="/marche">Marché</Link></li>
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
      <section className="hero-section">
        <div className="hero-content">
          <h2 className="hero-title">Chez BI-Market</h2>
          <p className="hero-subtitle">
            Faites vos courses sans<br />
            vous déplacer, facilement<br />
            ,rapidement ,tout en<br />
            profitant des meilleurs<br />
            produits locaux
          </p>
          <button className="explorer-btn">Explorer</button>
        </div>
        <div className="hero-image-wrapper">
          <img src={heroBasket} alt="Panier" className="hero-basket-img" />
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <h2 className="section-title">Nos Catégories</h2>
        <div className="categories-grid">
          <div className="category-card">
            <img src={fruitImg} alt="Fruits" />
            <h3>FRUITS</h3>
          </div>
          <div className="category-card">
            <img src={vegImg} alt="Legumes" />
            <h3>LEGUMES</h3>
          </div>
          <div className="category-card">
            <img src={fishImg} alt="Poissons" />
            <h3>POISSONS</h3>
          </div>

          <div className="category-card">
            <img src={meatImg} alt="Viandes" />
            <h3>VIANDES</h3>
          </div>
          <div className="category-card">
            <img src={spiceImg} alt="Epices & Poudres" />
            <h3>EPICES & POUDRES</h3>
          </div>
        </div>
      </section>

      {/* Pourquoi Nous choisir ? */}
      <section className="why-us-section">
        <h2 className="section-title text-orange">Pourquoi Nous choisir ?</h2>
        <div className="why-us-container">
          <div className="why-us-text">
            <p className="why-us-intro">
              Nous sommes une plateforme de marché tant en ligne pour<br />
              rapprocher les consommateurs des commerçants et<br />
              producteurs de leur région. Notre objectif est de simplifier<br />
              vos achats au quotidien tout en valorisant les produits<br />
              locaux et le savoir-faire de nos partenaires.<br />
              Grâce à notre service, vous pouvez faire vos courses en<br />
              ligne parmi les stands virtuels de notre marché local et vous faire<br />
              livrer directement chez vous, sans stress et sans perte de temps.<br />
            </p>
            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon bg-orange-light">⏱️</div>
                <h4>Simplicité et gain de temps</h4>
                <p>Faites vos achats en quelques clics parmi les produits de vos commerçants locaux et laissez-nous vous faciliter la vie. Vous gagnez du temps et restez zen.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon bg-green-light">⭐</div>
                <h4>Produits locaux et de qualité</h4>
                <p>Nous travaillons en lien direct avec des producteurs locaux sélectionnés pour vous garantir la fraîcheur et la qualité de nos produits.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon bg-orange-light">🚚</div>
                <h4>Livraison à domicile</h4>
                <p>Plus besoin de vous déplacer ! Recevez vos achats directement et en un clin d'oeil avec notre livraison.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon bg-orange-light">💻</div>
                <h4>Une solution moderne à un clic de vous</h4>
                <p>Notre plateforme est pensée pour être intuitive, rapide et répondre à vos besoins au quotidien.</p>
              </div>
            </div>
          </div>
          <div className="why-us-image">
            <img src={marketSceneImg} alt="African Market" />
          </div>
        </div>
      </section>

      {/* Nos Meilleurs Marchands */}
      <section className="best-sellers-section">
        <h2 className="section-title text-orange">Nos Meilleurs Marchands</h2>
        <div className="best-sellers-grid">
          {[
            { img: marchand1Img, name: "KOFI MENSAH" },
            { img: marchand2Img, name: "CARLOS DIAZ" },
            { img: marchand3Img, name: "YUI TANAKA" },
          ].map((seller, index) => (
            <div className="seller-card" key={index}>
              <div className="seller-img-wrapper">
                <img src={seller.img} alt={seller.name} />
              </div>
              <h4>{seller.name}</h4>
              <div className="stars">
                <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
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
          <p className="terms">Terms & conditions</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;

import React from "react";
import { Link } from "react-router-dom";
import "./APropos.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faInstagram,
  faFacebookF,
} from "@fortawesome/free-brands-svg-icons";

import footerWomanImg from "../assets/footer_girl.png";

const marketSceneImg =
  "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800";

function APropos() {
  return (
    <div className="apropos-container">
      {/* Header */}
      <header className="home-header">
        <div className="logo-container">
          <h1 className="logo-text">BI-MARKET</h1>
        </div>
        <nav className="main-nav">
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/marche">Marché</Link></li>
            <li><Link to="/apropos" className="active">A Propos de</Link></li>
            <li><Link to="/commandes">Commandes</Link></li>
            <li><Link to="/inscription">Contactez-Nous</Link></li>
          </ul>
        </nav>
        <div className="header-icons">
          <div className="icon">🛒</div>
          <div className="icon">👤</div>
        </div>
      </header>

      {/* Hero */}
      <section className="apropos-hero">
        <div className="apropos-hero-content">
          <span className="apropos-badge">Notre Histoire</span>
          <h2 className="apropos-hero-title">À Propos de BI-Market</h2>
          <p className="apropos-hero-sub">
            Une plateforme locale, simple et moderne pour connecter<br />
            commerçants et consommateurs de votre région.
          </p>
          <Link to="/marche" className="explorer-btn">
            Explorer le Marché
          </Link>
        </div>
      </section>

      {/* Qui sommes-nous */}
      <section className="qui-section">
        <div className="qui-inner">
          <div className="qui-image">
            <img src={marketSceneImg} alt="Marché africain" />
          </div>
          <div className="qui-text">
            <h3 className="qui-title">Qui sommes-nous ?</h3>
            <p>
              Nous sommes une plateforme de marché en ligne conçue pour
              rapprocher les consommateurs des commerçants et producteurs
              de leur région. Notre objectif est de simplifier vos achats
              au quotidien tout en valorisant les produits locaux et le
              savoir-faire de nos partenaires.
            </p>
            <p>
              Grâce à notre service, vous pouvez faire vos courses en ligne
              parmi les stands virtuels de notre marché local et vous faire
              livrer directement chez vous, sans stress et sans perte de temps.
            </p>
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="why-section">
        <h2 className="section-title text-orange">Pourquoi Nous choisir ?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrap orange-bg">⏱️</div>
            <h4>Simplicité et gain de temps</h4>
            <p>
              Faites vos achats en quelques clics parmi les produits de vos
              commerçants locaux et laissez-nous vous faciliter la vie.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrap green-bg">⭐</div>
            <h4>Produits locaux et de qualité</h4>
            <p>
              Nous travaillons en lien direct avec des producteurs locaux
              sélectionnés pour vous garantir la fraîcheur et la qualité.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrap orange-bg">🚚</div>
            <h4>Livraison à domicile</h4>
            <p>
              Plus besoin de vous déplacer ! Recevez vos achats directement
              chez vous, en un clin d'œil avec notre service de livraison.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrap green-bg">💻</div>
            <h4>Une solution moderne</h4>
            <p>
              Notre plateforme est pensée pour être intuitive, rapide et
              répondre à vos besoins au quotidien, à tout moment.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Explorer */}
      <section className="cta-section">
        <div className="cta-box">
          <h3>Prêt à découvrir notre marché ?</h3>
          <p>Des centaines de produits frais et locaux vous attendent.</p>
          <Link to="/marche" className="cta-btn">
            🛒 Explorer le Marché
          </Link>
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
          <p className="terms">Terms &amp; conditions</p>
        </div>
      </footer>
    </div>
  );
}

export default APropos;

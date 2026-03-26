import React from "react";
import { Link } from "react-router-dom";
import "./Home.css"; // Reuse footer and global variables
import "./inscription.css"; // Specific inscription styles
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faInstagram, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import footerWomanImg from "../assets/footer_girl.png";

function Inscription() {
    return (
        <div className="inscription-page">
            {/* Main Content */}
            <main className="inscription-content">
                <div className="inscription-header">
                    <h1 className="inscription-title">BI-MARKET</h1>
                    <p className="inscription-subtitle">DEVENEZ PARTENAIRE OU CLIENT</p>
                </div>

                <div className="role-cards-container">
                    {/* Card 1: Client */}
                    <Link to="/inscription/client" className="role-card">
                        <div className="role-icon-wrapper">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="role-icon">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                        </div>
                        <div className="role-info">
                            <h2 className="role-name">CLIENT</h2>
                            <p className="role-desc">Faire mes courses</p>
                        </div>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="arrow-icon">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </Link>

                    {/* Card 2: Vendeur */}
                    <Link to="/inscription/vendeur" className="role-card">
                        <div className="role-icon-wrapper">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="role-icon">
                                <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
                                <path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9" />
                                <path d="M12 3v6" />
                            </svg>
                        </div>
                        <div className="role-info">
                            <h2 className="role-name">VENDEUR</h2>
                            <p className="role-desc">Ouvrir ma boutique</p>
                        </div>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="arrow-icon">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </Link>

                    {/* Card 3: Livreur */}
                    <Link to="/inscription/livreur" className="role-card">
                        <div className="role-icon-wrapper">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="role-icon">
                                <rect width="15" height="11" x="2" y="6" rx="2" ry="2" />
                                <path d="M17 11h4l2 3v3h-6" />
                                <circle cx="6.5" cy="18" r="1.5" />
                                <circle cx="18.5" cy="18" r="1.5" />
                            </svg>
                        </div>
                        <div className="role-info">
                            <h2 className="role-name">LIVREUR</h2>
                            <p className="role-desc">Livrer et gagner</p>
                        </div>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="arrow-icon">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </main>

            {/* Footer (Identical to Home.jsx) */}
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
                            <Link to="/contact">Contactez-Nous</Link>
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

export default Inscription;

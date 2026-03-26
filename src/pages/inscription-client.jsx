import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import "./inscription-client.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faInstagram, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import footerWomanImg from "../assets/footer_girl.png";

function InscriptionClient() {
    const [formData, setFormData] = useState({
        nom: "",
        prenom: "",
        telephone: "",
        email: "",
        adresse: "",
        dateNaissance: "",
        password: "",
        confirmPassword: "",
        terms: false
    });

    const [profilePhoto, setProfilePhoto] = useState(null);
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type.startsWith('image/')) {
                setProfilePhoto(file);
                if (errors.profilePhoto) setErrors(prev => ({ ...prev, profilePhoto: "" }));
            } else {
                setErrors(prev => ({ ...prev, profilePhoto: "Veuillez sélectionner une image valide." }));
            }
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.nom) newErrors.nom = "Le nom est obligatoire.";
        if (!formData.prenom) newErrors.prenom = "Le prénom est obligatoire.";

        const phoneRegex = /^[0-9]{10}$/;
        if (!formData.telephone) {
            newErrors.telephone = "Le téléphone est obligatoire.";
        } else if (!phoneRegex.test(formData.telephone)) {
            newErrors.telephone = "Le téléphone doit contenir exactement 10 chiffres.";
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = "L'email est obligatoire.";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Veuillez entrer une adresse email valide.";
        }

        if (!formData.adresse) newErrors.adresse = "L'adresse est obligatoire.";

        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
        if (!formData.password) {
            newErrors.password = "Le mot de passe est obligatoire.";
        } else if (!passwordRegex.test(formData.password)) {
            newErrors.password = "Au moins 8 caractères, incluant des lettres et des chiffres.";
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Les mots de passe ne correspondent pas.";
        }

        if (!formData.terms) newErrors.terms = "Vous devez accepter les conditions générales.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            console.log("Données soumises:", formData, profilePhoto);
            alert("Votre compte client a été créé avec succès ! Bienvenue sur BI-Market.");
        }
    };

    return (
        <div className="inscription-client-page">
            {/* Main Content */}
            <main className="client-content">
                {/* Back button */}
                <Link to="/inscription" className="back-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </Link>

                <div className="client-header">
                    <h1 className="client-title">CRÉER UN COMPTE CLIENT</h1>
                    <p className="client-subtitle">REMPLISSEZ VOTRE DOSSIER COMPLET</p>
                </div>

                <form className="client-form" onSubmit={handleSubmit}>

                    {/* Section 1: Informations Personnelles */}
                    <div className="form-section">
                        <div className="section-title-wrap">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="section-icon">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                            <h2 className="section-title">INFORMATIONS PERSONNELLES</h2>
                        </div>
                        <hr className="section-divider" />

                        {/* Nom & Prénom */}
                        <div className="form-row two-cols">
                            <div className="form-group">
                                <label>NOM <span style={{color: 'red'}}>*</span></label>
                                <div className="input-with-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                    <input type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Nom" />
                                </div>
                                {errors.nom && <span className="error-text">{errors.nom}</span>}
                            </div>
                            <div className="form-group">
                                <label>PRÉNOM <span style={{color: 'red'}}>*</span></label>
                                <div className="input-with-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                    <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} placeholder="Prénom" />
                                </div>
                                {errors.prenom && <span className="error-text">{errors.prenom}</span>}
                            </div>
                        </div>

                        {/* Téléphone */}
                        <div className="form-group">
                            <label>TÉLÉPHONE <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
                                <input type="tel" name="telephone" value={formData.telephone} onChange={handleChange} placeholder="07 00 00 00 00" />
                            </div>
                            {errors.telephone && <span className="error-text">{errors.telephone}</span>}
                        </div>

                        {/* Email */}
                        <div className="form-group">
                            <label>EMAIL <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="email@exemple.com" />
                            </div>
                            {errors.email && <span className="error-text">{errors.email}</span>}
                        </div>

                        {/* Adresse */}
                        <div className="form-group">
                            <label>ADRESSE COMPLÈTE <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 15.006 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>
                                <input type="text" name="adresse" value={formData.adresse} onChange={handleChange} placeholder="Quartier, Rue, Porte..." />
                            </div>
                            {errors.adresse && <span className="error-text">{errors.adresse}</span>}
                        </div>

                        {/* Date de naissance */}
                        <div className="form-group">
                            <label>
                                DATE DE NAISSANCE
                                <span className="optional-label">(Optionnel)</span>
                            </label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></svg>
                                <input type="date" name="dateNaissance" value={formData.dateNaissance} onChange={handleChange} />
                            </div>
                        </div>

                        {/* Photo de profil */}
                        <div className="form-group mt-4">
                            <label className="section-sub-label">PHOTO DE PROFIL</label>
                            <label className="file-upload-box">
                                <input type="file" style={{display: 'none'}} onChange={handlePhotoChange} accept="image/*" />
                                <div className="upload-icon-circle">
                                    {profilePhoto ? (
                                        <span style={{color: 'green', fontSize: '20px'}}>✓</span>
                                    ) : (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="upload-icon"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></svg>
                                    )}
                                </div>
                                <p className="upload-title">{profilePhoto ? profilePhoto.name : "AJOUTEZ VOTRE PLUS BEAU SOURIRE"}</p>
                                <p className="upload-action" style={{color: profilePhoto ? 'green' : ''}}>{profilePhoto ? "FICHIER AJOUTÉ" : "AJOUTER LE FICHIER"}</p>
                            </label>
                            {errors.profilePhoto && <span className="error-text">{errors.profilePhoto}</span>}
                        </div>
                    </div>

                    {/* Section 2: Sécurité & Conditions */}
                    <div className="form-section">
                        <div className="section-title-wrap">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="section-icon">
                                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            <h2 className="section-title">SÉCURITÉ &amp; CONDITIONS</h2>
                        </div>
                        <hr className="section-divider" />

                        {/* Mot de passe */}
                        <div className="form-group">
                            <label>MOT DE PASSE <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                />
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className="eye-icon"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <>
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                            <line x1="1" y1="1" x2="23" y2="23" />
                                        </>
                                    ) : (
                                        <>
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </>
                                    )}
                                </svg>
                            </div>
                            {errors.password && <span className="error-text">{errors.password}</span>}
                        </div>

                        {/* Confirmer mot de passe */}
                        <div className="form-group">
                            <label>CONFIRMER MOT DE PASSE <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                />
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className="eye-icon"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    {showConfirmPassword ? (
                                        <>
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                            <line x1="1" y1="1" x2="23" y2="23" />
                                        </>
                                    ) : (
                                        <>
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </>
                                    )}
                                </svg>
                            </div>
                            {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                        </div>

                        {/* Terms */}
                        <div className="form-group">
                            <div className="terms-checkbox-container">
                                <input
                                    type="checkbox"
                                    name="terms"
                                    checked={formData.terms}
                                    onChange={handleChange}
                                    id="terms-client"
                                    className="custom-checkbox square-checkbox terms-check"
                                />
                                <label htmlFor="terms-client" className="terms-text">
                                    J'accepte les conditions générales d'utilisation et la politique de
                                    confidentialité de <strong>BI-Market.</strong> <span style={{color: 'red'}}>*</span>
                                </label>
                            </div>
                            {errors.terms && <span className="error-text" style={{marginTop: '5px'}}>{errors.terms}</span>}
                        </div>
                    </div>

                    {/* Submit */}
                    <button type="submit" className="submit-btn-client">
                        <span className="submit-text">S'INSCRIRE</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-arrow"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </button>

                </form>
            </main>

            {/* Footer identique à Home.jsx */}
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

export default InscriptionClient;

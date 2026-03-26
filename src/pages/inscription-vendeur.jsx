import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import "./inscription-vendeur.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faInstagram, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import footerWomanImg from "../assets/footer_girl.png";

function InscriptionVendeur() {
    const [formData, setFormData] = useState({
        nom: "",
        prenom: "",
        telephone: "",
        email: "",
        adresse: "",
        nomBoutique: "",
        typeActivite: "",
        description: "",
        paiementNum: "",
        paiementNom: "",
        password: "",
        confirmPassword: "",
        terms: false
    });

    const [files, setFiles] = useState({
        photoIdentite: null,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const typesActivite = [
        "Alimentaire (Poisson, Viande...)",
        "Fruits & Légumes",
        "Épicerie & Produits secs",
        "Boissons & Jus",
        "Produits laitiers",
        "Boulangerie & Pâtisserie",
        "Cosmétiques & Beauté",
        "Électronique & Accessoires",
        "Vêtements & Mode",
        "Autre"
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
    };

    const handleFileChange = (e, field) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type.startsWith('image/') || file.type === 'application/pdf') {
                setFiles(prev => ({ ...prev, [field]: file }));
                if (errors[field]) setErrors(prev => ({ ...prev, [field]: "" }));
            } else {
                setErrors(prev => ({ ...prev, [field]: "Veuillez sélectionner une image ou un PDF valide." }));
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

        if (!files.photoIdentite) newErrors.photoIdentite = "La photo d'identité est requise.";

        if (!formData.nomBoutique) newErrors.nomBoutique = "Le nom de la boutique est obligatoire.";
        if (!formData.typeActivite) newErrors.typeActivite = "Le type d'activité est obligatoire.";
        if (!formData.description) newErrors.description = "La description est obligatoire.";

        if (!formData.paiementNum) {
            newErrors.paiementNum = "Le numéro de paiement est obligatoire.";
        } else if (formData.paiementNum.length < 8) {
            newErrors.paiementNum = "Le numéro de paiement est trop court.";
        }

        if (!formData.paiementNom) {
            newErrors.paiementNom = "Le nom du titulaire est obligatoire.";
        }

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
            console.log("Données soumises:", formData, files);
            alert("Votre dossier a été soumis avec succès ! Nous vous contacterons bientôt.");
        } else {
            console.log("Erreurs de validation:", errors);
        }
    };

    return (
        <div className="inscription-vendeur-page">
            <main className="vendeur-content">
                {/* Back button */}
                <Link to="/inscription" className="back-btn-vendeur">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </Link>

                <div className="vendeur-header">
                    <h1 className="vendeur-title">DEVENIR VENDEUR</h1>
                    <p className="vendeur-subtitle">REMPLISSEZ VOTRE DOSSIER COMPLET</p>
                </div>

                <form className="vendeur-form" onSubmit={handleSubmit}>

                    {/* Section 1: Informations Personnelles */}
                    <div className="vendeur-form-section">
                        <div className="vendeur-section-title-wrap">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="vendeur-section-icon">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                            <h2 className="vendeur-section-title">INFORMATIONS PERSONNELLES</h2>
                        </div>
                        <hr className="vendeur-section-divider" />

                        <div className="vendeur-form-row two-cols">
                            <div className="vendeur-form-group">
                                <label>NOM <span style={{color: 'red'}}>*</span></label>
                                <div className="vendeur-input-with-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-input-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                    <input type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Nom" />
                                </div>
                                {errors.nom && <span className="vendeur-error-text">{errors.nom}</span>}
                            </div>
                            <div className="vendeur-form-group">
                                <label>PRÉNOM <span style={{color: 'red'}}>*</span></label>
                                <div className="vendeur-input-with-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-input-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                    <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} placeholder="Prénom" />
                                </div>
                                {errors.prenom && <span className="vendeur-error-text">{errors.prenom}</span>}
                            </div>
                        </div>

                        <div className="vendeur-form-group">
                            <label>TÉLÉPHONE <span style={{color: 'red'}}>*</span></label>
                            <div className="vendeur-input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-input-icon"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
                                <input type="tel" name="telephone" value={formData.telephone} onChange={handleChange} placeholder="07 00 00 00 00" />
                            </div>
                            {errors.telephone && <span className="vendeur-error-text">{errors.telephone}</span>}
                        </div>

                        <div className="vendeur-form-group">
                            <label>EMAIL <span style={{color: 'red'}}>*</span></label>
                            <div className="vendeur-input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-input-icon"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="email@exemple.com" />
                            </div>
                            {errors.email && <span className="vendeur-error-text">{errors.email}</span>}
                        </div>

                        <div className="vendeur-form-group">
                            <label>ADRESSE COMPLÈTE <span style={{color: 'red'}}>*</span></label>
                            <div className="vendeur-input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-input-icon"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 15.006 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>
                                <input type="text" name="adresse" value={formData.adresse} onChange={handleChange} placeholder="Quartier, Rue, Porte..." />
                            </div>
                            {errors.adresse && <span className="vendeur-error-text">{errors.adresse}</span>}
                        </div>

                        {/* Photo d'identité */}
                        <div className="vendeur-form-group">
                            <label className="vendeur-sub-label">PHOTO D'IDENTITÉ <span style={{color: 'red'}}>*</span></label>
                            <label className="vendeur-file-upload-box">
                                <input type="file" style={{display: 'none'}} onChange={(e) => handleFileChange(e, 'photoIdentite')} accept="image/*,.pdf" />
                                <div className="vendeur-upload-icon-circle">
                                    {files.photoIdentite ? (
                                        <span style={{color: 'green', fontSize: '22px'}}>✓</span>
                                    ) : (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-upload-icon"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></svg>
                                    )}
                                </div>
                                <p className="vendeur-upload-title">{files.photoIdentite ? files.photoIdentite.name : "PRENDRE UNE PHOTO DE VOTRE VISAGE"}</p>
                                <p className="vendeur-upload-action" style={{color: files.photoIdentite ? 'green' : ''}}>{files.photoIdentite ? "FICHIER AJOUTÉ" : "AJOUTER LE FICHIER"}</p>
                            </label>
                            {errors.photoIdentite && <span className="vendeur-error-text">{errors.photoIdentite}</span>}
                        </div>
                    </div>

                    {/* Section 2: Ma Boutique */}
                    <div className="vendeur-form-section">
                        <div className="vendeur-section-title-wrap">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="vendeur-section-icon">
                                <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
                                <path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9" />
                                <path d="M12 3v6" />
                            </svg>
                            <h2 className="vendeur-section-title">MA BOUTIQUE</h2>
                        </div>
                        <hr className="vendeur-section-divider" />

                        <div className="vendeur-form-group">
                            <label>NOM DE LA BOUTIQUE <span style={{color: 'red'}}>*</span></label>
                            <div className="vendeur-input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-input-icon"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" /><path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9" /></svg>
                                <input type="text" name="nomBoutique" value={formData.nomBoutique} onChange={handleChange} placeholder="Ex: Ma Boutique Fraîche" />
                            </div>
                            {errors.nomBoutique && <span className="vendeur-error-text">{errors.nomBoutique}</span>}
                        </div>

                        <div className="vendeur-form-group">
                            <label>TYPE D'ACTIVITÉ <span style={{color: 'red'}}>*</span></label>
                            <div className="vendeur-input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-input-icon"><rect width="20" height="14" x="2" y="7" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                <select name="typeActivite" value={formData.typeActivite} onChange={handleChange} className="vendeur-select">
                                    <option value="">Sélectionner un type</option>
                                    {typesActivite.map((type, i) => (
                                        <option key={i} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>
                            {errors.typeActivite && <span className="vendeur-error-text">{errors.typeActivite}</span>}
                        </div>

                        <div className="vendeur-form-group">
                            <label>DESCRIPTION <span style={{color: 'red'}}>*</span></label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Décrivez votre boutique en quelques mots..."
                                className="vendeur-textarea"
                                rows={4}
                            />
                            {errors.description && <span className="vendeur-error-text">{errors.description}</span>}
                        </div>
                    </div>

                    {/* Section 3: Informations de Paiement */}
                    <div className="vendeur-form-section">
                        <div className="vendeur-section-title-wrap">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="vendeur-section-icon">
                                <rect width="20" height="14" x="2" y="5" rx="2" />
                                <line x1="2" x2="22" y1="10" y2="10" />
                            </svg>
                            <h2 className="vendeur-section-title">INFORMATIONS DE PAIEMENT</h2>
                        </div>
                        <hr className="vendeur-section-divider" />

                        <div className="vendeur-form-group">
                            <label>NUMÉRO MOBILE MONEY / RIB <span style={{color: 'red'}}>*</span></label>
                            <div className="vendeur-input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-input-icon"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
                                <input type="text" name="paiementNum" value={formData.paiementNum} onChange={handleChange} placeholder="07 00 00 00 00" />
                            </div>
                            {errors.paiementNum && <span className="vendeur-error-text">{errors.paiementNum}</span>}
                        </div>

                        <div className="vendeur-form-group">
                            <label>NOM DU TITULAIRE <span style={{color: 'red'}}>*</span></label>
                            <div className="vendeur-input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-input-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                <input type="text" name="paiementNom" value={formData.paiementNom} onChange={handleChange} placeholder="Nom complet sur le compte" />
                            </div>
                            {errors.paiementNom && <span className="vendeur-error-text">{errors.paiementNom}</span>}
                        </div>
                    </div>

                    {/* Section 4: Sécurité & Conditions */}
                    <div className="vendeur-form-section">
                        <div className="vendeur-section-title-wrap">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="vendeur-section-icon">
                                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            <h2 className="vendeur-section-title">SÉCURITÉ &amp; CONDITIONS</h2>
                        </div>
                        <hr className="vendeur-section-divider" />

                        <div className="vendeur-form-group">
                            <label>MOT DE PASSE <span style={{color: 'red'}}>*</span></label>
                            <div className="vendeur-input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-input-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" />
                                <svg
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                    className="vendeur-eye-icon"
                                    onClick={() => setShowPassword(p => !p)}
                                >
                                    {showPassword ? (
                                        <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" /></>
                                    ) : (
                                        <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
                                    )}
                                </svg>
                            </div>
                            {errors.password && <span className="vendeur-error-text">{errors.password}</span>}
                        </div>

                        <div className="vendeur-form-group">
                            <label>CONFIRMER MOT DE PASSE <span style={{color: 'red'}}>*</span></label>
                            <div className="vendeur-input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="vendeur-input-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" />
                                <svg
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                    className="vendeur-eye-icon"
                                    onClick={() => setShowConfirmPassword(p => !p)}
                                >
                                    {showConfirmPassword ? (
                                        <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" /></>
                                    ) : (
                                        <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
                                    )}
                                </svg>
                            </div>
                            {errors.confirmPassword && <span className="vendeur-error-text">{errors.confirmPassword}</span>}
                        </div>
                    </div>

                    {/* Terms */}
                    <div className="vendeur-form-group">
                        <div className="vendeur-terms-container">
                            <input
                                type="checkbox"
                                name="terms"
                                checked={formData.terms}
                                onChange={handleChange}
                                id="vendeur-terms"
                                className="vendeur-square-checkbox"
                            />
                            <label htmlFor="vendeur-terms" className="vendeur-terms-text">
                                J'accepte les conditions générales d'utilisation et la politique de
                                confidentialité de BI-Market. <span style={{color: 'red'}}>*</span>
                            </label>
                        </div>
                        {errors.terms && <span className="vendeur-error-text" style={{marginTop: '5px'}}>{errors.terms}</span>}
                    </div>

                    <button type="submit" className="vendeur-submit-btn">
                        <span className="vendeur-submit-text">SOUMETTRE MON DOSSIER</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="vendeur-btn-arrow"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </button>
                </form>
            </main>

            {/* Footer (identique à inscription-livreur) */}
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

export default InscriptionVendeur;

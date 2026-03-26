import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import "./inscription-livreur.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faInstagram, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import footerWomanImg from "../assets/footer_girl.png";

function InscriptionLivreur() {
    const [formData, setFormData] = useState({
        nom: "",
        prenom: "",
        telephone: "",
        email: "",
        adresse: "",
        immatriculation: "",
        permis: "",
        zone: "",
        disponibilite: "",
        experience: false,
        paiementNum: "",
        paiementNom: "",
        password: "",
        confirmPassword: "",
        terms: false
    });

    const [files, setFiles] = useState({
        photoIdentite: null,
        pieceIdentite: null,
        photoPermis: null,
        attestationAssurance: null
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        // Clear valid fields as user types
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
    };

    const handleFileChange = (e, field) => {
        const file = e.target.files[0];
        if (file) {
            // Basic check for image/pdf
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

        // Personal Info
        if (!formData.nom) newErrors.nom = "Le nom est obligatoire.";
        if (!formData.prenom) newErrors.prenom = "Le prénom est obligatoire.";
        
        // Phone (10 digits for CI)
        const phoneRegex = /^[0-9]{10}$/;
        if (!formData.telephone) {
            newErrors.telephone = "Le téléphone est obligatoire.";
        } else if (!phoneRegex.test(formData.telephone)) {
            newErrors.telephone = "Le téléphone doit contenir exactement 10 chiffres.";
        }

        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = "L'email est obligatoire.";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Veuillez entrer une adresse email valide.";
        }

        if (!formData.adresse) newErrors.adresse = "L'adresse est obligatoire.";

        // Files
        if (!files.photoIdentite) newErrors.photoIdentite = "La photo d'identité est requise.";
        if (!files.pieceIdentite) newErrors.pieceIdentite = "La pièce d'identité est requise.";
        if (!files.photoPermis) newErrors.photoPermis = "La photo du permis est requise.";
        if (!files.attestationAssurance) newErrors.attestationAssurance = "L'attestation d'assurance est requise.";

        // Vehicle
        const immatriculationRegex = /^[0-9A-Za-z\s]+$/; // Basic allowance, exact format might vary, example relies on presence & alpha/num
        if (!formData.immatriculation) {
            newErrors.immatriculation = "Le numéro d'immatriculation est obligatoire.";
        } else if (!immatriculationRegex.test(formData.immatriculation)) {
            newErrors.immatriculation = "Format invalide (Lettres, chiffres, et espaces seulement).";
        }
        
        if (!formData.permis) newErrors.permis = "Le numéro de permis est obligatoire.";

        // Work
        if (!formData.zone) newErrors.zone = "La zone de livraison est obligatoire.";
        if (!formData.disponibilite) newErrors.disponibilite = "Veuillez indiquer votre disponibilité.";

        // Payment
        if (!formData.paiementNum) {
            newErrors.paiementNum = "Le numéro de paiement est obligatoire.";
        } else if (formData.paiementNum.length < 8) {
            newErrors.paiementNum = "Le numéro de paiement est trop court.";
        }

        if (!formData.paiementNom) {
            newErrors.paiementNom = "Le nom du titulaire est obligatoire.";
        } else if (formData.paiementNom.toLowerCase() !== `${formData.nom} ${formData.prenom}`.toLowerCase() && 
                   formData.paiementNom.toLowerCase() !== `${formData.prenom} ${formData.nom}`.toLowerCase()) {
            // Suggestion logic: checking if name matches account holder roughly
            // In real app, user might have slightly different bank name, but per instructions, we verify coherency.
            newErrors.paiementNom = "Le nom du titulaire doit correspondre à votre nom et prénom.";
        }

        // Password
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
        if (!formData.password) {
            newErrors.password = "Le mot de passe est obligatoire.";
        } else if (!passwordRegex.test(formData.password)) {
            newErrors.password = "Au moins 8 caractères, incluant des lettres et des chiffres.";
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Les mots de passe ne correspondent pas.";
        }

        // Terms
        if (!formData.terms) newErrors.terms = "Vous devez accepter les conditions générales.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            console.log("Données soumises:", formData, files);
            alert("Votre dossier a été soumis avec succès ! Nous vous contacterons bientôt.");
            // Reset form here if needed
        } else {
            console.log("Erreurs de validation:", errors);
        }
    };

    return (
        <div className="inscription-livreur-page">
            {/* Main Content */}
            <main className="livreur-content">
                {/* Back button */}
                <Link to="/inscription" className="back-btn-livreur">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </Link>
                <div className="livreur-header">
                    <h1 className="livreur-title">DEVENIR LIVREUR</h1>
                    <p className="livreur-subtitle">REMPLISSEZ VOTRE DOSSIER COMPLET</p>
                </div>

                <form className="livreur-form" onSubmit={handleSubmit}>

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

                        <div className="form-row two-cols">
                            <div className="form-group">
                                <label>NOM <span style={{color: 'red'}}>*</span></label>
                                <div className="input-with-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                    <input type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Nom" />
                                </div>
                                {errors.nom && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.nom}</span>}
                            </div>
                            <div className="form-group">
                                <label>PRÉNOM <span style={{color: 'red'}}>*</span></label>
                                <div className="input-with-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                    <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} placeholder="Prénom" />
                                </div>
                                {errors.prenom && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.prenom}</span>}
                            </div>
                        </div>

                        <div className="form-group">
                            <label>TÉLÉPHONE <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
                                <input type="tel" name="telephone" value={formData.telephone} onChange={handleChange} placeholder="Ex: 0700000000 (10 chiffres)" />
                            </div>
                            {errors.telephone && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.telephone}</span>}
                        </div>

                        <div className="form-group">
                            <label>EMAIL <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="email@exemple.com" />
                            </div>
                            {errors.email && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.email}</span>}
                        </div>

                        <div className="form-group">
                            <label>ADRESSE COMPLÈTE <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 15.006 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>
                                <input type="text" name="adresse" value={formData.adresse} onChange={handleChange} placeholder="Quartier, Rue, Porte..." />
                            </div>
                            {errors.adresse && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.adresse}</span>}
                        </div>

                        <div className="form-group mt-4">
                            <label className="section-sub-label">PHOTO D'IDENTITÉ <span style={{color: 'red'}}>*</span></label>
                            <label className="file-upload-box">
                                <input type="file" style={{display: 'none'}} onChange={(e) => handleFileChange(e, 'photoIdentite')} accept="image/*,.pdf" />
                                <div className="upload-icon-circle">
                                    {files.photoIdentite ? (
                                        <span style={{color: 'green'}}>✓</span>
                                    ) : (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="upload-icon"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></svg>
                                    )}
                                </div>
                                <p className="upload-title">{files.photoIdentite ? files.photoIdentite.name : "PRENDRE UNE PHOTO DE VOTRE VISAGE"}</p>
                                <p className="upload-action" style={{color: files.photoIdentite ? 'green' : ''}}>{files.photoIdentite ? "FICHIER AJOUTÉ" : "AJOUTER LE FICHIER"}</p>
                            </label>
                            {errors.photoIdentite && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.photoIdentite}</span>}
                        </div>

                        <div className="form-group">
                            <label className="section-sub-label">PIÈCE D'IDENTITÉ <span style={{color: 'red'}}>*</span></label>
                            <label className="file-upload-box">
                                <input type="file" style={{display: 'none'}} onChange={(e) => handleFileChange(e, 'pieceIdentite')} accept="image/*,.pdf" />
                                <div className="upload-icon-circle">
                                     {files.pieceIdentite ? (
                                        <span style={{color: 'green'}}>✓</span>
                                    ) : (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="upload-icon"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></svg>
                                    )}
                                </div>
                                <p className="upload-title">{files.pieceIdentite ? files.pieceIdentite.name : "RECTO/VERSO CNI OU PASSEPORT"}</p>
                                <p className="upload-action" style={{color: files.pieceIdentite ? 'green' : ''}}>{files.pieceIdentite ? "FICHIER AJOUTÉ" : "AJOUTER LE FICHIER"}</p>
                            </label>
                            {errors.pieceIdentite && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.pieceIdentite}</span>}
                        </div>
                    </div>

                    {/* Section 2: Mon Véhicule */}
                    <div className="form-section">
                        <div className="section-title-wrap">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="section-icon"><circle cx="5.5" cy="17.5" r="2.5" /><circle cx="18.5" cy="17.5" r="2.5" /><path d="M15 6h4l2 4" /><path d="M2 17.5h1" /><path d="M11 17.5h2" /></svg>
                            <h2 className="section-title">MON VÉHICULE</h2>
                        </div>
                        <hr className="section-divider" />

                        <div className="form-group">
                            <label>TYPE DE VÉHICULE</label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="16" height="12" x="4" y="5" rx="2" ry="2" /><path d="M4 17h16" /></svg>
                                <input type="text" value="Moto" readOnly />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>NUMÉRO D'IMMATRICULATION <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
                                <input type="text" name="immatriculation" value={formData.immatriculation} onChange={handleChange} placeholder="Ex: 0000 AA 01" />
                            </div>
                            {errors.immatriculation && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.immatriculation}</span>}
                        </div>

                        <div className="form-group">
                            <label>PERMIS (NUMÉRO) <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="18" height="12" x="3" y="6" rx="2" ry="2" /><path d="M3 10h18" /></svg>
                                <input type="text" name="permis" value={formData.permis} onChange={handleChange} placeholder="N° de votre permis" />
                            </div>
                            {errors.permis && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.permis}</span>}
                        </div>

                        <div className="form-group mt-4">
                            <label className="section-sub-label">PHOTO DU PERMIS <span style={{color: 'red'}}>*</span></label>
                            <label className="file-upload-box">
                                <input type="file" style={{display: 'none'}} onChange={(e) => handleFileChange(e, 'photoPermis')} accept="image/*,.pdf" />
                                <div className="upload-icon-circle">
                                     {files.photoPermis ? (
                                        <span style={{color: 'green'}}>✓</span>
                                    ) : (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="upload-icon"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></svg>
                                    )}
                                </div>
                                <p className="upload-title">{files.photoPermis ? files.photoPermis.name : "RECTO DU PERMIS DE CONDUIRE"}</p>
                                <p className="upload-action" style={{color: files.photoPermis ? 'green' : ''}}>{files.photoPermis ? "FICHIER AJOUTÉ" : "AJOUTER LE FICHIER"}</p>
                            </label>
                            {errors.photoPermis && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.photoPermis}</span>}
                        </div>

                        <div className="form-group">
                            <label className="section-sub-label">ATTESTATION D'ASSURANCE <span style={{color: 'red'}}>*</span></label>
                            <label className="file-upload-box">
                                <input type="file" style={{display: 'none'}} onChange={(e) => handleFileChange(e, 'attestationAssurance')} accept="image/*,.pdf" />
                                <div className="upload-icon-circle">
                                    {files.attestationAssurance ? (
                                        <span style={{color: 'green'}}>✓</span>
                                    ) : (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="upload-icon"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
                                    )}
                                </div>
                                <p className="upload-title">{files.attestationAssurance ? files.attestationAssurance.name : "PHOTO DE LA VIGNETTE"}</p>
                                <p className="upload-action" style={{color: files.attestationAssurance ? 'green' : ''}}>{files.attestationAssurance ? "FICHIER AJOUTÉ" : "AJOUTER LE FICHIER"}</p>
                            </label>
                            {errors.attestationAssurance && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.attestationAssurance}</span>}
                        </div>

                    </div>

                    {/* Section 3: Travail & Zone */}
                    <div className="form-section">
                        <div className="section-title-wrap">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="section-icon"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 15.006 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>
                            <h2 className="section-title">TRAVAIL & ZONE</h2>
                        </div>
                        <hr className="section-divider" />

                        <div className="form-group">
                            <label>ZONE DE LIVRAISON <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><path d="M3 6h6l6-2 6 2v12l-6 2-6-2-6 2V6z" /><path d="M9 4v16" /><path d="M15 2v16" /></svg>
                                <input type="text" name="zone" value={formData.zone} onChange={handleChange} placeholder="Ex: Cocody, Angré, Riviera" />
                            </div>
                            {errors.zone && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.zone}</span>}
                        </div>

                        <div className="form-group">
                            <label>DISPONIBILITÉ <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                                <input type="text" name="disponibilite" value={formData.disponibilite} onChange={handleChange} placeholder="Matin, Soir, Weekend..." />
                            </div>
                            {errors.disponibilite && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.disponibilite}</span>}
                        </div>

                        <div className="form-group checkbox-row experience-row">
                            <label className="checkbox-label-left">Expérience en livraison ?</label>
                            <input type="checkbox" name="experience" checked={formData.experience} onChange={handleChange} className="custom-checkbox square-checkbox" />
                        </div>
                    </div>

                    {/* Section 4: Paiement */}
                    <div className="form-section">
                        <div className="section-title-wrap">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="section-icon"><rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" /></svg>
                            <h2 className="section-title">INFORMATIONS DE PAIEMENT</h2>
                        </div>
                        <hr className="section-divider" />

                        <div className="form-group">
                            <label>NUMÉRO MOBILE MONEY / RIB <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
                                <input type="text" name="paiementNum" value={formData.paiementNum} onChange={handleChange} placeholder="Numéro de compte" />
                            </div>
                            {errors.paiementNum && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.paiementNum}</span>}
                        </div>

                        <div className="form-group">
                            <label>NOM DU TITULAIRE <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                <input type="text" name="paiementNom" value={formData.paiementNom} onChange={handleChange} placeholder="Nom complet sur le compte" />
                            </div>
                            {errors.paiementNom && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.paiementNom}</span>}
                        </div>
                    </div>

                    {/* Section 5: Sécurité & Conditions */}
                    <div className="form-section">
                        <div className="section-title-wrap">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="section-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                            <h2 className="section-title">SÉCURITÉ & CONDITIONS</h2>
                        </div>
                        <hr className="section-divider" />

                        <div className="form-group">
                            <label>MOT DE PASSE <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" />
                            </div>
                            {errors.password && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.password}</span>}
                        </div>

                        <div className="form-group">
                            <label>CONFIRMER MOT DE PASSE <span style={{color: 'red'}}>*</span></label>
                            <div className="input-with-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="input-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" />
                            </div>
                            {errors.confirmPassword && <span className="error-text" style={{color: 'red', fontSize: '12px'}}>{errors.confirmPassword}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <div className="terms-checkbox-container">
                            <input type="checkbox" name="terms" checked={formData.terms} onChange={handleChange} id="terms" className="custom-checkbox square-checkbox terms-check" />
                            <label htmlFor="terms" className="terms-text">
                                J'accepte les conditions générales d'utilisation et la politique de
                                confidentialité de BI-Market. <span style={{color: 'red'}}>*</span>
                            </label>
                        </div>
                        {errors.terms && <span className="error-text" style={{color: 'red', fontSize: '12px', marginTop: '5px'}}>{errors.terms}</span>}
                    </div>

                    <button type="submit" className="submit-btn-livreur">
                        <span className="submit-text">SOUMETTRE MON DOSSIER</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-arrow"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </button>

                </form>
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

export default InscriptionLivreur;

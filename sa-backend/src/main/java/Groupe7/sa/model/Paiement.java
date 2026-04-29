package Groupe7.sa.model;

import jakarta.persistence.*;

@Entity
@Table(name = "paiement")
public class Paiement {

    public enum Statut {
        EN_ATTENTE,
        ACCEPTE,
        REFUSE
    }

    public enum Mode {
        MOBILE_MONEY,
        CARTE_BANCAIRE,
        PAIEMENT_LIVRAISON
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idPaiement;

    private Double montant;

    @Enumerated(EnumType.STRING)
    private Mode mode;

    @Enumerated(EnumType.STRING)
    private Statut statut = Statut.EN_ATTENTE;

    @OneToOne
    @JoinColumn(name = "commande_id")
    private Commande commande;

    public Paiement() {}

    public int getIdPaiement() { return idPaiement; }
    public void setIdPaiement(int idPaiement) { this.idPaiement = idPaiement; }

    public Double getMontant() { return montant; }
    public void setMontant(Double montant) { this.montant = montant; }

    public Mode getMode() { return mode; }
    public void setMode(Mode mode) { this.mode = mode; }

    public Statut getStatut() { return statut; }
    public void setStatut(Statut statut) { this.statut = statut; }

    public Commande getCommande() { return commande; }
    public void setCommande(Commande commande) { this.commande = commande; }
}
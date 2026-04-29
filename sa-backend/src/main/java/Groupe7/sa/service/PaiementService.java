package Groupe7.sa.service;

import Groupe7.sa.model.Commande;
import Groupe7.sa.model.Paiement;
import Groupe7.sa.repository.CommandeRepository;
import Groupe7.sa.repository.PaiementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaiementService {

    @Autowired
    private PaiementRepository paiementRepository;

    @Autowired
    private CommandeRepository commandeRepository;

    public List<Paiement> getAllPaiements() {
        return paiementRepository.findAll();
    }

    public Optional<Paiement> getPaiementById(int id) {
        return paiementRepository.findById(id);
    }

    public Paiement createPaiement(Paiement paiement) {
        Paiement saved = paiementRepository.save(paiement);

        // Mise à jour statut commande selon statut paiement
        if (paiement.getCommande() != null) {
            Commande commande = commandeRepository.findById(paiement.getCommande().getId())
                    .orElseThrow(() -> new RuntimeException("Commande non trouvée"));

            if (paiement.getStatut() == Paiement.Statut.ACCEPTE) {
                commande.setStatut(Commande.Statut.CONFIRMEE);
            } else if (paiement.getStatut() == Paiement.Statut.REFUSE) {
                commande.setStatut(Commande.Statut.REFUSEE);
            }

            commandeRepository.save(commande);
        }

        return saved;
    }

    public Paiement updatePaiement(int id, Paiement paiement) {
        paiement.setIdPaiement(id);
        Paiement saved = paiementRepository.save(paiement);

        // Mise à jour statut commande après modification du paiement
        if (paiement.getCommande() != null) {
            Commande commande = commandeRepository.findById(paiement.getCommande().getId())
                    .orElseThrow(() -> new RuntimeException("Commande non trouvée"));

            if (paiement.getStatut() == Paiement.Statut.ACCEPTE) {
                commande.setStatut(Commande.Statut.CONFIRMEE);
            } else if (paiement.getStatut() == Paiement.Statut.REFUSE) {
                commande.setStatut(Commande.Statut.REFUSEE);
            }

            commandeRepository.save(commande);
        }

        return saved;
    }

    public void deletePaiement(int id) {
        paiementRepository.deleteById(id);
    }
}
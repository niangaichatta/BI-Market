package Groupe7.sa.service;

import Groupe7.sa.model.Commande;
import Groupe7.sa.model.Produit;
import Groupe7.sa.repository.CommandeRepository;
import Groupe7.sa.repository.ProduitRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CommandeService {

    @Autowired
    private CommandeRepository commandeRepository;

    @Autowired
    private ProduitRepository produitRepository;

    public List<Commande> getAllCommandes() {
        return commandeRepository.findAll();
    }

    public Optional<Commande> getCommandeById(int id) {
        return commandeRepository.findById(id);
    }

    public Commande createCommande(Commande commande) {
        // Vérification du stock pour chaque produit
        for (Produit produit : commande.getProduits()) {
            Produit produitEnBase = produitRepository.findById(produit.getId())
                    .orElseThrow(() -> new RuntimeException("Produit avec l'id " + produit.getId() + " non trouvé"));

            if (produitEnBase.getQuantite() <= 0) {
                commande.setStatut(Commande.Statut.REFUSEE);
                throw new RuntimeException("Stock insuffisant pour le produit : " + produitEnBase.getNom());
            }

            // Décrémenter le stock
            produitEnBase.setQuantite(produitEnBase.getQuantite() - 1);
            produitRepository.save(produitEnBase);
        }

        // Stock suffisant → commande EN_ATTENTE
        commande.setStatut(Commande.Statut.EN_ATTENTE);
        return commandeRepository.save(commande);
    }

    public Commande updateCommande(int id, Commande commande) {
        commande.setId(id);
        return commandeRepository.save(commande);
    }

    public void deleteCommande(int id) {
        commandeRepository.deleteById(id);
    }
}
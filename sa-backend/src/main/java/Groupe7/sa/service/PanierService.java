package Groupe7.sa.service;

import Groupe7.sa.model.Client;
import Groupe7.sa.model.Panier;
import Groupe7.sa.model.Produit;
import Groupe7.sa.repository.ClientRepository;
import Groupe7.sa.repository.PanierRepository;
import Groupe7.sa.repository.ProduitRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PanierService {

    @Autowired
    private PanierRepository panierRepository;

    @Autowired
    private ProduitRepository produitRepository;

    @Autowired
    private ClientRepository clientRepository;

    public Panier getPanierByClient(int clientId) {
        return panierRepository.findByClientId(clientId)
                .orElseThrow(() -> new RuntimeException("Panier non trouvé pour ce client"));
    }

    public Panier ajouterProduit(int clientId, int produitId) {
        Panier panier = panierRepository.findByClientId(clientId)
                .orElse(new Panier());

        // Associer le client si le panier est nouveau
        if (panier.getClient() == null) {
            Client client = clientRepository.findById(clientId)
                    .orElseThrow(() -> new RuntimeException("Client non trouvé"));
            panier.setClient(client);
        }

        Produit produit = produitRepository.findById(produitId)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé"));

        panier.getProduits().add(produit);
        return panierRepository.save(panier);
    }

    public Panier supprimerProduit(int clientId, int produitId) {
        Panier panier = panierRepository.findByClientId(clientId)
                .orElseThrow(() -> new RuntimeException("Panier non trouvé"));

        panier.getProduits().removeIf(p -> p.getId() == produitId);
        return panierRepository.save(panier);
    }

    public void viderPanier(int clientId) {
        Panier panier = panierRepository.findByClientId(clientId)
                .orElseThrow(() -> new RuntimeException("Panier non trouvé"));

        panier.getProduits().clear();
        panierRepository.save(panier);
    }
}
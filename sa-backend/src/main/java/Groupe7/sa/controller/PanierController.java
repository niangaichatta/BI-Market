package Groupe7.sa.controller;
import Groupe7.sa.model.Panier;
import Groupe7.sa.service.PanierService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/panier")

public class PanierController {
    @Autowired
    private PanierService panierService;

    @GetMapping("/{clientId}")
    public Panier getPanier(@PathVariable int clientId) {
        return panierService.getPanierByClient(clientId);
    }

    @PostMapping("/{clientId}/ajouter/{produitId}")
    public Panier ajouterProduit(@PathVariable int clientId, @PathVariable int produitId) {
        return panierService.ajouterProduit(clientId, produitId);
    }

    @DeleteMapping("/{clientId}/supprimer/{produitId}")
    public Panier supprimerProduit(@PathVariable int clientId, @PathVariable int produitId) {
        return panierService.supprimerProduit(clientId, produitId);
    }

    @DeleteMapping("/{clientId}/vider")
    public void viderPanier(@PathVariable int clientId) {
        panierService.viderPanier(clientId);
    }
}

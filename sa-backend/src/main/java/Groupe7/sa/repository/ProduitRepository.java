package Groupe7.sa.repository;

import Groupe7.sa.model.Produit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProduitRepository extends JpaRepository<Produit, Integer> {
    List<Produit> findByNomContaining(String nom);

    }


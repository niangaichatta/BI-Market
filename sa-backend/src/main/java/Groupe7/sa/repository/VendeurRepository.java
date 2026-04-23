package Groupe7.sa.repository;
import Groupe7.sa.model.Vendeur;
import org.springframework.data.jpa.repository.JpaRepository;
import Groupe7.sa.model.Vendeur;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface VendeurRepository extends JpaRepository<Vendeur, Integer> {
    Optional<Vendeur> findByEmail(String email);

}

package Groupe7.sa.repository;
import Groupe7.sa.model.Panier;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PanierRepository extends JpaRepository<Panier, Integer> {
    Optional<Panier> findByClientId(int clientId);
}
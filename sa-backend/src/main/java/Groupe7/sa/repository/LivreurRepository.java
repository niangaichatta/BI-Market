package Groupe7.sa.repository;
import Groupe7.sa.model.Livreur;
import org.springframework.data.jpa.repository.JpaRepository;
import Groupe7.sa.model.Livreur;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface LivreurRepository extends JpaRepository<Livreur, Integer> {
    Optional<Livreur> findByEmail(String email);
}


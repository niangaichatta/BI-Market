package Groupe7.sa.repository;
import Groupe7.sa.model.Administrateur;
import org.springframework.data.jpa.repository.JpaRepository;
import Groupe7.sa.model.Administrateur;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface AdministrateurRepository extends JpaRepository<Administrateur, Integer> {
    Optional<Administrateur> findByEmail(String email);
}
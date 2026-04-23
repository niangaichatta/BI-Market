package Groupe7.sa.repository;
import Groupe7.sa.model.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import Groupe7.sa.model.Client;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ClientRepository extends JpaRepository<Client, Integer> {
    Optional<Client> findByEmail(String email);
}

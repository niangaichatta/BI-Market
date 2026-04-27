package Groupe7.sa.controller;

import Groupe7.sa.model.*;
import Groupe7.sa.repository.*;
import Groupe7.sa.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired private ClientRepository clientRepository;
    @Autowired private VendeurRepository vendeurRepository;
    @Autowired private LivreurRepository livreurRepository;
    @Autowired private AdministrateurRepository administrateurRepository;
    @Autowired private JwtUtil jwtUtil;
    @Autowired private PasswordEncoder passwordEncoder;

    // ✅ Register Client
    @PostMapping("/register/client")
    public Map<String, String> registerClient(@RequestBody Client client) {
        client.setMotDePasse(passwordEncoder.encode(client.getMotDePasse()));
        clientRepository.save(client);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Client enregistré avec succès");
        return response;
    }

    // ✅ Register Vendeur
    @PostMapping("/register/vendeur")
    public Map<String, String> registerVendeur(@RequestBody Vendeur vendeur) {
        vendeur.setMotDePasse(passwordEncoder.encode(vendeur.getMotDePasse()));
        vendeurRepository.save(vendeur);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Vendeur enregistré avec succès");
        return response;
    }

    // ✅ Register Livreur
    @PostMapping("/register/livreur")
    public Map<String, String> registerLivreur(@RequestBody Livreur livreur) {
        livreur.setMotDePasse(passwordEncoder.encode(livreur.getMotDePasse()));
        livreurRepository.save(livreur);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Livreur enregistré avec succès");
        return response;
    }

    // ✅ Register Administrateur
    @PostMapping("/register/administrateur")
    public Map<String, String> registerAdministrateur(@RequestBody Administrateur administrateur) {
        administrateur.setMotDePasse(passwordEncoder.encode(administrateur.getMotDePasse()));
        administrateurRepository.save(administrateur);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Administrateur enregistré avec succès");
        return response;
    }

    // ✅ Login universel
    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String motDePasse = credentials.get("motDePasse");
        Map<String, String> response = new HashMap<>();

        // Cherche dans Client
        Optional<Client> client = clientRepository.findByEmail(email);
        if (client.isPresent() && passwordEncoder.matches(motDePasse, client.get().getMotDePasse())) {
            response.put("token", jwtUtil.generateToken(email));
            response.put("role", "CLIENT");
            return response;
        }

        // Cherche dans Vendeur
        Optional<Vendeur> vendeur = vendeurRepository.findByEmail(email);
        if (vendeur.isPresent() && passwordEncoder.matches(motDePasse, vendeur.get().getMotDePasse())) {
            response.put("token", jwtUtil.generateToken(email));
            response.put("role", "VENDEUR");
            return response;
        }

        // Cherche dans Livreur
        Optional<Livreur> livreur = livreurRepository.findByEmail(email);
        if (livreur.isPresent() && passwordEncoder.matches(motDePasse, livreur.get().getMotDePasse())) {
            response.put("token", jwtUtil.generateToken(email));
            response.put("role", "LIVREUR");
            return response;
        }

        // Cherche dans Administrateur
        Optional<Administrateur> admin = administrateurRepository.findByEmail(email);
        if (admin.isPresent() && passwordEncoder.matches(motDePasse, admin.get().getMotDePasse())) {
            response.put("token", jwtUtil.generateToken(email));
            response.put("role", "ADMINISTRATEUR");
            return response;
        }

        response.put("erreur", "Email ou mot de passe incorrect");
        return response;
    }
}
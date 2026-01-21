package com.ega.bank.service;

import com.ega.bank.dto.CompteDTO;
import com.ega.bank.exception.ResourceNotFoundException;
import com.ega.bank.model.Client;
import com.ega.bank.model.Compte;
import com.ega.bank.model.enums.TypeCompte;
import com.ega.bank.repository.ClientRepository;
import com.ega.bank.repository.CompteRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CompteService {

    private final CompteRepository compteRepository;
    private final ClientRepository clientRepository;

    public CompteService(CompteRepository compteRepository, ClientRepository clientRepository) {
        this.compteRepository = compteRepository;
        this.clientRepository = clientRepository;
    }

    public CompteDTO ouvrirCompte(Long clientId, TypeCompte type) {
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new ResourceNotFoundException("Client non trouvé avec l'id : " + clientId));

        Compte compte = new Compte();
        compte.setProprietaire(client);
        compte.setType(type);
        compte.setSolde(BigDecimal.ZERO);
        compte.setDateCreation(LocalDate.now());
        
        // Génération IBAN unique
        // Format IBAN simplifie pour le projet: TG + 25 chiffres
        String iban = generateIban();
        compte.setNumero(iban);

        Compte savedCompte = compteRepository.save(compte);
        return mapToDTO(savedCompte);
    }

    private String generateIban() {
        StringBuilder sb = new StringBuilder("TG");
        for (int i = 0; i < 25; i++) {
            sb.append((int) (Math.random() * 10));
        }
        return sb.toString();
    }

    public List<CompteDTO> getAllComptes() {
        return compteRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public CompteDTO getCompteById(Long id) {
        Compte compte = compteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Compte non trouvé avec l'id : " + id));
        return mapToDTO(compte);
    }

    public CompteDTO getCompteByNumero(String numero) {
        Compte compte = compteRepository.findByNumero(numero)
                .orElseThrow(() -> new ResourceNotFoundException("Compte non trouvé avec le numéro : " + numero));
        return mapToDTO(compte);
    }

    private CompteDTO mapToDTO(Compte compte) {
        CompteDTO dto = new CompteDTO();
        BeanUtils.copyProperties(compte, dto);
        if (compte.getProprietaire() != null) {
            dto.setProprietaireId(compte.getProprietaire().getId());
            dto.setProprietaireNomComplet(compte.getProprietaire().getPrenom() + " " + compte.getProprietaire().getNom());
        }
        return dto;
    }
}

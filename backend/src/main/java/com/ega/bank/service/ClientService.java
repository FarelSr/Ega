package com.ega.bank.service;

import com.ega.bank.dto.ClientDTO;
import com.ega.bank.exception.ResourceNotFoundException;
import com.ega.bank.model.Client;
import com.ega.bank.repository.ClientRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ClientService {

    private final ClientRepository clientRepository;

    public ClientService(ClientRepository clientRepository) {
        this.clientRepository = clientRepository;
    }

    public ClientDTO createClient(ClientDTO clientDTO) {
        if (clientRepository.existsByCourriel(clientDTO.getCourriel())) {
            throw new RuntimeException("Email déjà utilisé !");
        }
        Client client = new Client();
        BeanUtils.copyProperties(clientDTO, client);
        Client savedClient = clientRepository.save(client);
        BeanUtils.copyProperties(savedClient, clientDTO);
        clientDTO.setId(savedClient.getId());
        return clientDTO;
    }

    public List<ClientDTO> getAllClients() {
        return clientRepository.findAll().stream().map(client -> {
            ClientDTO dto = new ClientDTO();
            BeanUtils.copyProperties(client, dto);
            return dto;
        }).collect(Collectors.toList());
    }

    public ClientDTO getClientById(Long id) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Client non trouvé avec l'id : " + id));
        ClientDTO dto = new ClientDTO();
        BeanUtils.copyProperties(client, dto);
        return dto;
    }

    public ClientDTO updateClient(Long id, ClientDTO clientDTO) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Client non trouvé avec l'id : " + id));

        client.setNom(clientDTO.getNom());
        client.setPrenom(clientDTO.getPrenom());
        client.setDateNaissance(clientDTO.getDateNaissance());
        client.setSexe(clientDTO.getSexe());
        client.setAdresse(clientDTO.getAdresse());
        client.setTelephone(clientDTO.getTelephone());
        client.setCourriel(clientDTO.getCourriel());
        client.setNationalite(clientDTO.getNationalite());

        Client updatedClient = clientRepository.save(client);
        BeanUtils.copyProperties(updatedClient, clientDTO);
        return clientDTO;
    }

    public void deleteClient(Long id) {
        if (!clientRepository.existsById(id)) {
            throw new ResourceNotFoundException("Client non trouvé avec l'id : " + id);
        }
        clientRepository.deleteById(id);
    }
}

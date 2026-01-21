package com.ega.bank.controller;

import com.ega.bank.dto.CompteDTO;
import com.ega.bank.model.enums.TypeCompte;
import com.ega.bank.service.CompteService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/comptes")
public class CompteController {

    private final CompteService compteService;

    public CompteController(CompteService compteService) {
        this.compteService = compteService;
    }

    @PostMapping
    public ResponseEntity<CompteDTO> ouvrirCompte(@RequestBody Map<String, Object> payload) {
        Long clientId = Long.valueOf(payload.get("clientId").toString());
        String typeStr = payload.get("type").toString();
        TypeCompte type = TypeCompte.valueOf(typeStr);

        CompteDTO newCompte = compteService.ouvrirCompte(clientId, type);
        return new ResponseEntity<>(newCompte, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<CompteDTO>> getAllComptes() {
        return ResponseEntity.ok(compteService.getAllComptes());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CompteDTO> getCompteById(@PathVariable Long id) {
        return ResponseEntity.ok(compteService.getCompteById(id));
    }
}

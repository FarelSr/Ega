package com.ega.bank.controller;

import com.ega.bank.dto.ReleveDTO;
import com.ega.bank.dto.OperationRequestDTO;
import com.ega.bank.dto.TransactionDTO;
import com.ega.bank.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @PostMapping("/versement")
    public ResponseEntity<TransactionDTO> versement(@Valid @RequestBody OperationRequestDTO request) {
        TransactionDTO transaction = transactionService.versement(request.getCompteDestinationId(), request.getMontant());
        return ResponseEntity.ok(transaction);
    }

    @PostMapping("/retrait")
    public ResponseEntity<TransactionDTO> retrait(@Valid @RequestBody OperationRequestDTO request) {
        TransactionDTO transaction = transactionService.retrait(request.getCompteSourceId(), request.getMontant());
        return ResponseEntity.ok(transaction);
    }

    @PostMapping("/virement")
    public ResponseEntity<TransactionDTO> virement(@Valid @RequestBody OperationRequestDTO request) {
        TransactionDTO transaction = transactionService.virement(request.getCompteSourceId(), request.getCompteDestinationId(), request.getMontant());
        return ResponseEntity.ok(transaction);
    }

    @GetMapping("/historique/{compteId}")
    public ResponseEntity<List<TransactionDTO>> getHistorique(
            @PathVariable Long compteId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate debut,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fin) {
        return ResponseEntity.ok(transactionService.getHistorique(compteId, debut, fin));
    }

    @GetMapping("/releve/{compteId}")
    public ResponseEntity<ReleveDTO> getReleve(
            @PathVariable Long compteId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate debut,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fin) {
        return ResponseEntity.ok(transactionService.getReleve(compteId, debut, fin));
    }
}

package com.ega.bank.service;

import com.ega.bank.dto.ReleveDTO;
import com.ega.bank.dto.TransactionDTO;
import com.ega.bank.exception.ResourceNotFoundException;
import com.ega.bank.exception.SoldeInsuffisantException;
import com.ega.bank.model.Compte;
import com.ega.bank.model.Transaction;
import com.ega.bank.model.enums.TypeTransaction;
import com.ega.bank.repository.CompteRepository;
import com.ega.bank.repository.TransactionRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final CompteRepository compteRepository;

    public TransactionService(TransactionRepository transactionRepository, CompteRepository compteRepository) {
        this.transactionRepository = transactionRepository;
        this.compteRepository = compteRepository;
    }

    @Transactional
    public TransactionDTO versement(Long compteId, BigDecimal montant) {
        Compte compte = compteRepository.findById(compteId)
                .orElseThrow(() -> new ResourceNotFoundException("Compte non trouvé avec l'id : " + compteId));

        compte.setSolde(compte.getSolde().add(montant));
        compteRepository.save(compte);

        Transaction transaction = new Transaction();
        transaction.setType(TypeTransaction.VERSEMENT);
        transaction.setMontant(montant);
        transaction.setDateTransaction(LocalDateTime.now());
        transaction.setCompteDestination(compte);
        // Pas de compte source pour un versement espèce

        Transaction savedTransaction = transactionRepository.save(transaction);
        return mapToDTO(savedTransaction);
    }

    @Transactional
    public TransactionDTO retrait(Long compteId, BigDecimal montant) {
        Compte compte = compteRepository.findById(compteId)
                .orElseThrow(() -> new ResourceNotFoundException("Compte non trouvé avec l'id : " + compteId));

        if (compte.getSolde().compareTo(montant) < 0) {
            throw new SoldeInsuffisantException("Solde insuffisant pour effectuer le retrait");
        }

        compte.setSolde(compte.getSolde().subtract(montant));
        compteRepository.save(compte);

        Transaction transaction = new Transaction();
        transaction.setType(TypeTransaction.RETRAIT);
        transaction.setMontant(montant);
        transaction.setDateTransaction(LocalDateTime.now());
        transaction.setCompteSource(compte);
        // Pas de compte destination pour un retrait espèce

        Transaction savedTransaction = transactionRepository.save(transaction);
        return mapToDTO(savedTransaction);
    }

    @Transactional
    public TransactionDTO virement(Long sourceId, Long destId, BigDecimal montant) {
        Compte source = compteRepository.findById(sourceId)
                .orElseThrow(() -> new ResourceNotFoundException("Compte source non trouvé avec l'id : " + sourceId));
        Compte dest = compteRepository.findById(destId)
                .orElseThrow(() -> new ResourceNotFoundException("Compte destination non trouvé avec l'id : " + destId));

        if (source.getSolde().compareTo(montant) < 0) {
            throw new SoldeInsuffisantException("Solde insuffisant pour effectuer le virement");
        }

        source.setSolde(source.getSolde().subtract(montant));
        dest.setSolde(dest.getSolde().add(montant));

        compteRepository.save(source);
        compteRepository.save(dest);

        Transaction transaction = new Transaction();
        transaction.setType(TypeTransaction.VIREMENT);
        transaction.setMontant(montant);
        transaction.setDateTransaction(LocalDateTime.now());
        transaction.setCompteSource(source);
        transaction.setCompteDestination(dest);

        Transaction savedTransaction = transactionRepository.save(transaction);
        return mapToDTO(savedTransaction);
    }

    public List<TransactionDTO> getHistorique(Long compteId, LocalDate debut, LocalDate fin) {
        Compte compte = compteRepository.findById(compteId)
                .orElseThrow(() -> new ResourceNotFoundException("Compte non trouvé avec l'id : " + compteId));

        LocalDateTime startDateTime = debut.atStartOfDay();
        LocalDateTime endDateTime = fin.atTime(LocalTime.MAX);

        List<Transaction> transactions = transactionRepository.findByCompteAndDateTransactionBetween(compte, startDateTime, endDateTime);

        return transactions.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public ReleveDTO getReleve(Long compteId, LocalDate debut, LocalDate fin) {
        Compte compte = compteRepository.findById(compteId)
                .orElseThrow(() -> new ResourceNotFoundException("Compte non trouvé avec l'id : " + compteId));

        LocalDateTime startDateTime = debut.atStartOfDay();
        LocalDateTime endDateTime = fin.atTime(LocalTime.MAX);

        // Récupérer les transactions avant la période pour calculer le solde initial
        List<Transaction> transactionsAvant = transactionRepository.findByCompteAndDateTransactionBefore(compte, startDateTime);
        BigDecimal soldeInitial = calculateSoldeAt(compte, transactionsAvant);

        // Récupérer les transactions de la période
        List<Transaction> transactionsPeriode = transactionRepository.findByCompteAndDateTransactionBetween(compte, startDateTime, endDateTime);
        
        // Calculer le solde final (Solde initial + impact des transactions de la période)
        BigDecimal soldeFinal = calculateSoldeImpact(soldeInitial, compte, transactionsPeriode);

        List<TransactionDTO> transactionDTOs = transactionsPeriode.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());

        ReleveDTO releve = new ReleveDTO();
        releve.setCompteId(compteId);
        releve.setNumeroCompte(compte.getNumero());
        releve.setDateDebut(debut);
        releve.setDateFin(fin);
        releve.setSoldeInitial(soldeInitial);
        releve.setSoldeFinal(soldeFinal);
        releve.setTransactions(transactionDTOs);

        return releve;
    }

    private BigDecimal calculateSoldeAt(Compte compte, List<Transaction> transactions) {
        // On suppose que le solde initial à la création est 0.
        // On parcourt toutes les transactions passées pour reconstruire le solde.
        BigDecimal solde = BigDecimal.ZERO;
        return calculateSoldeImpact(solde, compte, transactions);
    }

    private BigDecimal calculateSoldeImpact(BigDecimal startSolde, Compte compte, List<Transaction> transactions) {
        BigDecimal solde = startSolde;
        for (Transaction t : transactions) {
            // Si le compte est la source (débit)
            if (t.getCompteSource() != null && t.getCompteSource().getId().equals(compte.getId())) {
                solde = solde.subtract(t.getMontant());
            }
            // Si le compte est la destination (crédit)
            if (t.getCompteDestination() != null && t.getCompteDestination().getId().equals(compte.getId())) {
                solde = solde.add(t.getMontant());
            }
        }
        return solde;
    }

    private TransactionDTO mapToDTO(Transaction transaction) {
        TransactionDTO dto = new TransactionDTO();
        BeanUtils.copyProperties(transaction, dto);
        if (transaction.getCompteSource() != null) {
            dto.setCompteSourceNumero(transaction.getCompteSource().getNumero());
        }
        if (transaction.getCompteDestination() != null) {
            dto.setCompteDestinationNumero(transaction.getCompteDestination().getNumero());
        }
        return dto;
    }
}

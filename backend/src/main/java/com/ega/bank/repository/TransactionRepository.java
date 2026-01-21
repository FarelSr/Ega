package com.ega.bank.repository;

import com.ega.bank.model.Compte;
import com.ega.bank.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    
    @Query("SELECT t FROM Transaction t WHERE (t.compteSource = :compte OR t.compteDestination = :compte) AND t.dateTransaction BETWEEN :startDate AND :endDate")
    List<Transaction> findByCompteAndDateTransactionBetween(
            @Param("compte") Compte compte, 
            @Param("startDate") LocalDateTime startDate, 
            @Param("endDate") LocalDateTime endDate
    );

    @Query("SELECT t FROM Transaction t WHERE (t.compteSource = :compte OR t.compteDestination = :compte) AND t.dateTransaction < :date")
    List<Transaction> findByCompteAndDateTransactionBefore(@Param("compte") Compte compte, @Param("date") LocalDateTime date);
}

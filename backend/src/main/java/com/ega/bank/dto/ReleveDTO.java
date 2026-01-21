package com.ega.bank.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class ReleveDTO {
    private Long compteId;
    private String numeroCompte;
    private LocalDate dateDebut;
    private LocalDate dateFin;
    private BigDecimal soldeInitial;
    private BigDecimal soldeFinal;
    private List<TransactionDTO> transactions;
}

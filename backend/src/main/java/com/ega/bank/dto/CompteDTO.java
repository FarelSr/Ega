package com.ega.bank.dto;

import com.ega.bank.model.enums.TypeCompte;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class CompteDTO {
    private Long id;
    private String numero;
    private TypeCompte type;
    private LocalDate dateCreation;
    private BigDecimal solde;
    private Long proprietaireId;
    private String proprietaireNomComplet;
}

package com.ega.bank.dto;

import com.ega.bank.model.enums.TypeTransaction;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class TransactionDTO {
    private Long id;
    private TypeTransaction type;
    private BigDecimal montant;
    private LocalDateTime dateTransaction;
    private String compteSourceNumero;
    private String compteDestinationNumero;
}

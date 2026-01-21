package com.ega.bank.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class OperationRequestDTO {
    private Long compteSourceId;
    private Long compteDestinationId; 

    @NotNull
    @DecimalMin(value = "0.01", message = "Le montant doit être positif")
    private BigDecimal montant;
}

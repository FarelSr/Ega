package com.ega.bank.model;

import com.ega.bank.model.enums.TypeCompte;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "comptes")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Compte {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String numero;

    @Enumerated(EnumType.STRING)
    private TypeCompte type;

    private LocalDate dateCreation;

    private BigDecimal solde;

    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client proprietaire;
}

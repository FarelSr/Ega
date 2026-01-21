package com.ega.bank.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "clients")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Client {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String nom;

    @NotBlank
    private String prenom;

    private LocalDate dateNaissance;

    private String sexe;

    private String adresse;

    private String telephone;

    @Email
    @NotBlank
    private String courriel;

    private String nationalite;

    @OneToMany(mappedBy = "proprietaire", cascade = CascadeType.ALL)
    private List<Compte> comptes;
}

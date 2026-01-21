package com.ega.bank.config;

import com.ega.bank.model.Role;
import com.ega.bank.model.enums.ERole;
import com.ega.bank.repository.RoleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;

    public DataInitializer(RoleRepository roleRepository) {
        this.roleRepository = roleRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (roleRepository.count() == 0) {
            roleRepository.save(new Role(null, ERole.ROLE_USER));
            roleRepository.save(new Role(null, ERole.ROLE_GESTIONNAIRE));
            roleRepository.save(new Role(null, ERole.ROLE_ADMIN));
        }
    }
}

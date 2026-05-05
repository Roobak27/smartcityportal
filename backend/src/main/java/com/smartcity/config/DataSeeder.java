package com.smartcity.config;

import com.smartcity.model.*;
import com.smartcity.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CityServiceRepository cityServiceRepository;
    private final AnnouncementRepository announcementRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;

        User admin = userRepository.save(User.builder()
                .name("Admin User").email("admin@smartcity.com")
                .password(passwordEncoder.encode("admin123"))
                .role(User.Role.ROLE_ADMIN).active(true).build());

        User user = userRepository.save(User.builder()
                .name("John Doe").email("john@example.com")
                .password(passwordEncoder.encode("user123"))
                .role(User.Role.ROLE_USER).active(true).build());

        cityServiceRepository.save(CityService.builder().name("City General Hospital").category("HOSPITAL").phone("1800-111-222").address("12 Health Ave").description("24/7 emergency services").available(true).build());
        cityServiceRepository.save(CityService.builder().name("Central Police Station").category("POLICE").phone("100").address("5 Law Street").description("Emergency & non-emergency").available(true).build());
        cityServiceRepository.save(CityService.builder().name("Fire Station No. 1").category("FIRE").phone("101").address("8 Safety Road").description("Fire & rescue services").available(true).build());
        cityServiceRepository.save(CityService.builder().name("City Water Authority").category("WATER").phone("1800-333-444").address("20 Water Lane").description("Water supply & complaints").available(true).build());
        cityServiceRepository.save(CityService.builder().name("Power Grid Office").category("ELECTRICITY").phone("1800-555-666").address("15 Power Blvd").description("Electricity complaints").available(true).build());

        announcementRepository.save(Announcement.builder().title("Road Maintenance Notice").content("Road maintenance work will be carried out on Main Street from Monday to Wednesday. Please use alternate routes.").admin(admin).build());
        announcementRepository.save(Announcement.builder().title("Water Supply Interruption").content("Water supply will be interrupted in Zone 3 on Sunday from 10am to 2pm for pipeline maintenance.").admin(admin).build());
    }
}

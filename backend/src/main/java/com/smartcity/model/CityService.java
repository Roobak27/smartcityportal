package com.smartcity.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "city_services")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class CityService {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category;

    private String phone;
    private String address;
    private String description;
    private boolean available = true;
}

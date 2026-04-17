package com.showtime.backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "app_users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AppUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // A unique identifier used in frontend mock (like "user_2xl7eCS...")
    @Column(unique = true)
    private String userRefId;

    private String name;
    private String email;
}

package com.showtime.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "movies")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Movie {
    @Id
    private Long id; // We can use the TMDB ID as the primary key

    private String title;

    @Column(columnDefinition = "TEXT")
    private String overview;

    private String posterPath;
    private String backdropPath;

    @ElementCollection
    private List<String> genres; // Simplify genres, or we can use JSON

    private LocalDate releaseDate;
    private String originalLanguage;
    private String tagline;
    private Double voteAverage;
    private Long voteCount;
    private Integer runtime;
}

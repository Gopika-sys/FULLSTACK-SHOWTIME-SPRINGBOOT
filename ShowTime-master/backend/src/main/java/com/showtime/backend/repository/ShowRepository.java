package com.showtime.backend.repository;

import com.showtime.backend.entity.Show;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ShowRepository extends JpaRepository<Show, Long> {
    Optional<Show> findByShowRefId(String showRefId);
}

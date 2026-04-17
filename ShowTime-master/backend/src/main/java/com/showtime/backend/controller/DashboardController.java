package com.showtime.backend.controller;

import com.showtime.backend.entity.Show;
import com.showtime.backend.repository.AppUserRepository;
import com.showtime.backend.repository.BookingRepository;
import com.showtime.backend.repository.ShowRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final BookingRepository bookingRepository;
    private final ShowRepository showRepository;
    private final AppUserRepository appUserRepository;

    @GetMapping
    public Map<String, Object> getDashboardData() {
        long totalBookings = bookingRepository.count();
        double totalRevenue = bookingRepository.findAll().stream()
                .mapToDouble(b -> b.getAmount() != null ? b.getAmount() : 0.0)
                .sum();
        long totalUsers = appUserRepository.count();
        List<Show> activeShows = showRepository.findAll();

        Map<String, Object> response = new HashMap<>();
        response.put("totalBookings", totalBookings);
        response.put("totalRevenue", totalRevenue);
        response.put("totalUser", totalUsers); // Frontend expects "totalUser"
        response.put("activeShows", activeShows);

        return response;
    }
}
